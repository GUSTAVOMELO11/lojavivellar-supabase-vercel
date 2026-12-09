import { describe, expect, it } from "vitest";
import { buildMagnusBody, postMagnus, verifyMagnusConnection } from "./magnus.server";

const order = { id: "1", order_number: "N1", store_id: "s", status: "pago", quantity: 2, unit_price: 49.9, total: 99.8,
  customer: { name: "Ana", email: "a@b.com", phone: "(11) 99999-0000", document: "123.456.789-00" },
  address: { cep: "01001-000", city: "São Paulo", state: "sp", number: "1", street: "Rua X", district: "Centro", complement: "" },
  product_snapshot: { title: "Produto" } };
const fake = (status: number, body: string) => (async () => new Response(body, { status })) as unknown as typeof fetch;

describe("Magnus Frete", () => {
  it("monta payload com obrigatórios, endereço e valores em reais", () => {
    const b = buildMagnusBody(order) as any;
    expect(b.customer).toEqual({ name: "Ana", email: "a@b.com", document: "12345678900", phone: "11999990000" });
    expect(b.items).toEqual([{ name: "Produto", quantity: 2, price: 49.9 }]);
    expect(b.total).toBe(99.8);
    expect(b.address.zipcode).toBe("01001000");
    expect(b.address.state).toBe("SP");
  });
  it("201 com código = sucesso", async () => {
    const r = await postMagnus("t", {}, fake(201, '{"success":true,"codigo_rastreio":"BR1A","pedido_id":"p","envio_id":"e"}'));
    expect(r).toMatchObject({ kind: "ok", tracking: "BR1A" });
  });
  it("401/422 = recusado (seguro tentar de novo), 500 = incerto (não reenvia sozinho)", async () => {
    expect((await postMagnus("t", {}, fake(401, "{}"))).kind).toBe("rejected");
    expect((await postMagnus("t", {}, fake(422, '{"details":["x"]}'))).kind).toBe("rejected");
    expect((await postMagnus("t", {}, fake(500, ""))).kind).toBe("uncertain");
    expect((await postMagnus("t", {}, (async () => { throw new Error("x"); }) as never)).kind).toBe("uncertain");
  });
});

it('keeps the private credential on the intended HTTPS destination without redirects or old query parameters', async () => {
  let seen: RequestInit | undefined, target = '';
  const fetcher = (async (url: unknown, init: RequestInit) => { target = String(url); seen = init; return new Response('{"success":true,"codigo_rastreio":"br123"}', { status: 201 }); }) as typeof fetch;
  const result = await postMagnus('fixture&token', {}, fetcher, 'https://magnus.example.test/api-external?token=old&extra=discard#discard');
  expect(new URL(target).searchParams.get('token')).toBe('fixture&token');
  expect([...new URL(target).searchParams.keys()]).toEqual(['token']);
  expect(new URL(target).hash).toBe('');
  expect(seen).toMatchObject({ method: 'POST', redirect: 'manual' });
  expect(result).toMatchObject({ kind: 'ok', tracking: 'BR123' });
});

it.each([408, 409, 429, 500, 503, 307])('does not treat an undocumented %s outcome as safe to repeat', async status => {
  expect((await postMagnus('fixture', {}, fake(status, '{}'))).kind).toBe('uncertain');
});

it.each([null, 123, '', 'A'.repeat(61), '<script>', 'BR 123'])('does not save a malformed tracking response (%s)', async codigo_rastreio => {
  expect((await postMagnus('fixture', {}, fake(201, JSON.stringify({ success: true, codigo_rastreio })))).kind).toBe('uncertain');
});

it('does not expose vendor details containing credentials or customer information', async () => {
  const result = await postMagnus('private-fixture', {}, fake(422, '{"details":["private-fixture","customer@example.test"]}'));
  expect(JSON.stringify(result)).not.toMatch(/private-fixture|customer@example/);
});

it('checks API reachability without a credential, order payload or token-validation claim', async () => {
  let target='',request:RequestInit|undefined;
  const fetcher=(async (url:unknown,init:RequestInit)=>{target=String(url);request=init;return new Response('{}',{status:405})}) as typeof fetch;
  const result=await verifyMagnusConnection(fetcher);
  expect(result.ok).toBe(true);expect(result.message).toContain('nem valida o token');
  expect(new URL(target).search).toBe('');expect(request).toMatchObject({method:'GET',redirect:'manual'});expect(request?.body).toBeUndefined();
  expect((await verifyMagnusConnection(fake(201,'{}'))).ok).toBe(false);
  expect((await verifyMagnusConnection(fake(500,'{}'))).ok).toBe(false);
});


it('includes every purchased item and its chosen variant in the shipment payload', () => {
  const body = buildMagnusBody({ ...order, product_snapshot: { cart_items: [{ product_id: 'a', title: 'Lavadora', unit_price: 137.9, quantity: 2, variant_labels: { Voltagem: '127V' } }, { product_id: 'b', title: 'Lava-louças', unit_price: 157, quantity: 1, variant_labels: { Voltagem: '220V' } }] } }) as any;
  expect(body.items).toEqual([{ name: 'Lavadora (127V)', quantity: 2, price: 137.9 }, { name: 'Lava-louças (220V)', quantity: 1, price: 157 }]);
});
