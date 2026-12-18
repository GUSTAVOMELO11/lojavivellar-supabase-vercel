import { beforeEach, expect, it, vi } from "vitest";

const db = vi.hoisted(() => ({ load: vi.fn(), write: vi.fn() }));
const store = "55c8c869-b2dd-4320-b9c7-89640f5ff8e1";
const product = "55c8c869-b2dd-4320-b9c7-89640f5ff8e2";
const src = "https://cdn.utmify.com.br/scripts/pixel/pixel.js";
vi.mock("./public-tracking.functions", () => ({getStoreUtmifyScripts:vi.fn()}));
vi.mock("./admin-auth-middleware", () => ({ requireAdminAuth: vi.fn() }));
vi.mock("./utmify.server", () => ({ loadUtmifySettings: db.load }));
vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: { from(name: string) {
    if (name === "store_utmify_settings") return { upsert: db.write };
    if (name !== "products") throw new Error("Unexpected table");
    return { select: () => ({ eq: () => ({ order: () => ({ range: async () => ({ data: [{ id: product, name: "Teste" }] }) }) }) }) };
  } },
}));
vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({ middleware: () => ({
    inputValidator: (parse: (input: unknown) => unknown) => ({
      handler: (fn: (args: unknown) => unknown) => ({ data }: { data: unknown }) =>
        fn({ data: parse(data), context: { supabase: { rpc: async () => ({ data: true }) } } }),
    }),
  }) }),
}));
import { getStoreUtmify, saveStoreUtmify } from "./utmify.functions";

const data = {store_id: store, enabled: true, api_token: "", utm_script_enabled: false, utm_script_code: ""};
const pixel = (i: number) => ({ pixel_id: "", label: "Campanha " + i, enabled: true, scope: "all" as const,
  code: 'window.pixelId="demo' + i + '"; script.src="' + src + '"', product_ids: [] as string[] });
beforeEach(() => {
  vi.clearAllMocks();
  db.load.mockResolvedValue({ api_token: "private", pixel_enabled: true, pixel_id: "main", pixel_script_src: src,
    primary_product_ids: [product], dashboard_tokens: { other: "secondary" },
    extra_pixels: [{ label: "Outro", enabled: false, pixel_id: "other", script_src: src }] });
  db.write.mockResolvedValue({ error: null });
});
it("loads legacy pixels without exposing keys and saves one independent list", async () => {
  const settings = await getStoreUtmify({ data: {store_id:store} });
  expect(JSON.stringify(settings)).not.toMatch(/private|secondary/);
  expect(settings.pixels.map(p => p.pixel_id)).toEqual(["main","other"]);
  const pixels = settings.pixels.map(p => ({ ...p, scope: p.product_ids.length ? "selected" as const : "all" as const, code:"" }));
  expect(await saveStoreUtmify({data:{...data,pixels}})).toEqual({ok:true});
  expect(db.write.mock.calls[0]?.[0]).toMatchObject({api_token:"private",primary_product_ids:[],pixel_id:null,extra_pixels:[
    {pixel_id:"main",product_ids:[product],scope:"selected"},{pixel_id:"other",enabled:false,scope:"all"}
  ]});
});
it("accepts more than 20 named pixels without individual tokens", async () => {
  const pixels=Array.from({length:55},(_,i)=>pixel(i));
  expect(await saveStoreUtmify({data:{...data,pixels}})).toEqual({ok:true});
  expect(db.write.mock.calls[0]?.[0].extra_pixels).toHaveLength(55);
  expect(JSON.stringify(db.write.mock.calls[0]?.[0].extra_pixels)).not.toContain("api_token");
});
it("rejects duplicates, foreign products, empty selections and untrusted scripts before saving", async () => {
  for(const pixels of [[pixel(1),pixel(1)],[{...pixel(2),scope:"selected" as const,product_ids:[store]}],
    [{...pixel(3),scope:"selected" as const}],[{...pixel(4),code:'window.pixelId="test"; https://invalid.example/script.js'}]]){
    expect(await saveStoreUtmify({data:{...data,pixels}})).toMatchObject({ok:false});
  }
  expect(db.write).not.toHaveBeenCalled();
});
