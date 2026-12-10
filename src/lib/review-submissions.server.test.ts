// @vitest-environment node
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
const mock = vi.hoisted(() => ({ rpc: vi.fn(), upload: vi.fn(), download: vi.fn() }));
vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: {
    rpc: mock.rpc,
    storage: { from: () => ({ upload: mock.upload, download: mock.download }) },
  },
}));
import {
  approvedReviewImageResponse,
  reviewImageMetadata,
  submitProductReviewRequest,
} from "./review-submissions.server";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";
import { REVIEW_UNAVAILABLE } from "./review-submissions";
const id = "19d37109-6e50-47bd-8280-48b1c91d929b",
  product = "6bd51b60-cc82-4b61-a91a-81afc97ab835";
const old = process.env["SUPABASE_SERVICE_ROLE_KEY"];
process.env["SUPABASE_SERVICE_ROLE_KEY"] = "server-test-secret";
afterAll(() => {
  if (old === undefined) delete process.env["SUPABASE_SERVICE_ROLE_KEY"];
  else process.env["SUPABASE_SERVICE_ROLE_KEY"] = old;
});
const png = () =>
  new File(
    [
      Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
        "base64",
      ),
    ],
    "teste.png",
    { type: "image/png" },
  );
function request(
  values: Record<string, string> = {},
  image?: File,
  origin = "https://vivellar.example",
) {
  const form = new FormData();
  Object.entries({
    request_id: id,
    product_id: product,
    name: "Cliente de teste",
    email: "teste@example.test",
    rating: "5",
    title: "Título de teste",
    text: "Comentário de teste",
    ...values,
  }).forEach(([k, v]) => form.append(k, v));
  if (image) form.append("image", image);
  return new Request("https://vivellar.example/api/public/reviews/submit", {
    method: "POST",
    headers: { origin, "x-forwarded-for": "198.51.100.10" },
    body: form,
  });
}
beforeEach(() => {
  vi.clearAllMocks();
  mock.rpc.mockImplementation(async (name, args) =>
    name === "reserve_product_review_submission"
      ? {
          data: {
            status: "uploading",
            image_path: args.p_image_mime ? `${ROOT_STOREFRONT_ID}/${product}/${id}.png` : null,
          },
          error: null,
        }
      : name === "complete_product_review_submission"
        ? { data: true, error: null }
        : { data: [], error: null },
  );
  mock.upload.mockResolvedValue({ data: {}, error: null });
  mock.download.mockResolvedValue({ data: png(), error: null });
});
describe("Envio privado de avaliações", () => {
  it("confirma somente após o banco concluir e não aceita flags de aprovação do cliente", async () => {
    const response = await submitProductReviewRequest(
      request({ status: "approved", confirmed: "true", store_id: "foreign" }),
    );
    expect(response.status).toBe(201);
    const body = await response.json();
    expect(body.ok).toBe(true);
    expect(body).not.toHaveProperty("email");
    expect(mock.rpc.mock.calls.map(([name]) => name)).toEqual([
      "reserve_product_review_submission",
      "complete_product_review_submission",
    ]);
    const args = mock.rpc.mock.calls[0]![1];
    expect(args).toMatchObject({
      p_id: id,
      p_store_id: ROOT_STOREFRONT_ID,
      p_product_id: product,
      p_rating: 5,
    });
    expect(args).not.toHaveProperty("status");
    expect(args.p_fingerprint).toMatch(/^[a-f0-9]{64}$/);
    expect(args.p_fingerprint).not.toContain("198.51");
    expect(response.headers.get("cache-control")).toContain("no-store");
  });
  it("uma repetição já recebida retorna sucesso sem novo upload ou conclusão", async () => {
    mock.rpc.mockResolvedValueOnce({ data: { status: "pending", image_path: null }, error: null });
    const response = await submitProductReviewRequest(request());
    expect(response.status).toBe(201);
    expect(mock.rpc).toHaveBeenCalledTimes(1);
    expect(mock.upload).not.toHaveBeenCalled();
  });
  it("mantém a mesma chave e hash ao repetir o mesmo envio após falha", async () => {
    mock.rpc.mockImplementationOnce(async () => ({
      data: null,
      error: { message: "temporarily unavailable" },
    }));
    expect((await submitProductReviewRequest(request())).status).toBe(503);
    await submitProductReviewRequest(request());
    expect(mock.rpc.mock.calls[0]![1].p_id).toBe(mock.rpc.mock.calls[1]![1].p_id);
    expect(mock.rpc.mock.calls[0]![1].p_payload_hash).toBe(
      mock.rpc.mock.calls[1]![1].p_payload_hash,
    );
  });
  it("salva a imagem privada antes de concluir o recebimento", async () => {
    const order: string[] = [];
    mock.upload.mockImplementation(async () => {
      order.push("upload");
      return { error: null };
    });
    const prior = mock.rpc.getMockImplementation()!;
    mock.rpc.mockImplementation(async (n, a) => {
      order.push(n);
      return prior(n, a);
    });
    expect((await submitProductReviewRequest(request({}, png()))).status).toBe(201);
    expect(order).toEqual([
      "reserve_product_review_submission",
      "upload",
      "complete_product_review_submission",
    ]);
    expect(mock.upload).toHaveBeenCalledWith(
      `${ROOT_STOREFRONT_ID}/${product}/${id}.png`,
      expect.any(File),
      expect.objectContaining({ upsert: true, contentType: "image/png" }),
    );
  });
  it("falha de upload não gera recibo de sucesso nem conclusão no banco", async () => {
    mock.upload.mockResolvedValueOnce({ error: { message: "unavailable" } });
    const response = await submitProductReviewRequest(request({}, png()));
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ ok: false, error: REVIEW_UNAVAILABLE });
    expect(mock.rpc).toHaveBeenCalledTimes(1);
  });
  it("falha na conclusão nunca retorna sucesso", async () => {
    mock.rpc.mockImplementation(async (name) =>
      name === "reserve_product_review_submission"
        ? { data: { status: "uploading" }, error: null }
        : { data: null, error: { message: "failed" } },
    );
    expect((await submitProductReviewRequest(request())).status).toBe(503);
  });
  it("rejeita outra origem antes de acessar dados", async () => {
    expect(
      (await submitProductReviewRequest(request({}, undefined, "https://attack.example"))).status,
    ).toBe(403);
    expect(mock.rpc).not.toHaveBeenCalled();
  });
  it.each([{ name: "" }, { rating: "0" }, { rating: "6" }, { email: "invalido" }, { text: "x" }])(
    "valida os campos antes de reservar %j",
    async (values) => {
      const response = await submitProductReviewRequest(request(values));
      expect(response.status).toBe(400);
      expect(mock.rpc).not.toHaveBeenCalled();
    },
  );
  it("rejeita SVG e arquivos que fingem ser imagens", async () => {
    const file = new File(["<svg></svg>"], "imagem.jpg", { type: "image/jpeg" });
    expect((await submitProductReviewRequest(request({}, file))).status).toBe(400);
    expect(mock.rpc).not.toHaveBeenCalled();
  });
  it("limita a frequência sem devolver detalhes internos", async () => {
    mock.rpc.mockResolvedValueOnce({ data: null, error: { message: "review_rate_limited" } });
    const r = await submitProductReviewRequest(request());
    expect(r.status).toBe(429);
    expect((await r.json()).error).toContain("Aguarde");
  });
  it("rejeita imagens com dimensões excessivas sem decodificá-las", async () => {
    const bytes = new Uint8Array(await png().arrayBuffer());
    new DataView(bytes.buffer).setUint32(16, 50000);
    expect(reviewImageMetadata(bytes)).toBeNull();
  });
});
describe("Somente imagens aprovadas e vinculadas ao produto são públicas", () => {
  it("pendentes não expõem arquivos", async () => {
    expect((await approvedReviewImageResponse(id + ".png")).status).toBe(404);
    expect(mock.download).not.toHaveBeenCalled();
  });
  it("retorna somente os bytes da imagem aprovada e o tipo seguro", async () => {
    mock.rpc.mockResolvedValueOnce({
      data: [{ image_path: `${ROOT_STOREFRONT_ID}/${product}/${id}.png`, image_mime: "image/png" }],
      error: null,
    });
    const r = await approvedReviewImageResponse(id + ".png");
    expect(r.status).toBe(200);
    expect(r.headers.get("content-type")).toBe("image/png");
    expect(r.headers.get("x-content-type-options")).toBe("nosniff");
  });
  it("nega caminhos de outra loja e extensões diferentes", async () => {
    mock.rpc.mockResolvedValueOnce({
      data: [{ image_path: `other/${id}.png`, image_mime: "image/png" }],
      error: null,
    });
    expect((await approvedReviewImageResponse(id + ".png")).status).toBe(404);
    expect(mock.download).not.toHaveBeenCalled();
  });
});
