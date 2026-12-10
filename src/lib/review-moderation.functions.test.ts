import { beforeEach, describe, expect, it, vi } from "vitest";
const state = vi.hoisted(() => ({
  admin: true,
  store: true,
  middleware: [] as unknown[],
  list: vi.fn(),
  read: vi.fn(),
  image: vi.fn(),
  moderate: vi.fn(),
  rpc: vi.fn(),
  eq: vi.fn(),
}));
vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => {
    const b = {
      middleware: (m: unknown[]) => {
        state.middleware.push(m);
        return b;
      },
      inputValidator: () => b,
      handler: (h: unknown) => h,
    };
    return b;
  },
}));
vi.mock("./admin-auth-middleware", () => ({ requireAdminAuth: { verifiedMfa: true } }));
vi.mock("./review-submissions.server", () => ({
  listReviewSubmissions: state.list,
  readReviewSubmission: state.read,
  reviewSubmissionImageUrl: state.image,
  moderateReviewSubmission: state.moderate,
}));
import {
  getReviewSubmission,
  getReviewSubmissionImage,
  getReviewSubmissions,
  moderateReview,
} from "./review-moderation.functions";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";
type Handler = (args: { data: Record<string, unknown>; context: unknown }) => Promise<unknown>;
function context() {
  const q = {
    select: () => q,
    eq: (...args: unknown[]) => {
      state.eq(...args);
      return q;
    },
    maybeSingle: async () => ({
      data: state.store ? { id: ROOT_STOREFRONT_ID } : null,
      error: null,
    }),
  };
  return {
    userId: "verified-admin",
    supabase: {
      rpc: (...args: unknown[]) => {
        state.rpc(...args);
        return Promise.resolve({ data: state.admin, error: null });
      },
      from: () => q,
    },
  };
}
const fields = {
  store_id: ROOT_STOREFRONT_ID,
  id: "review",
  status: "pending",
  page: 0,
  decision: "approved",
  note: "Conferida",
  product_id: "product",
};
beforeEach(() => {
  vi.clearAllMocks();
  state.admin = true;
  state.store = true;
});
describe("Aprovação de avaliações com autenticação e loja explícitas", () => {
  it("mantém o middleware JWT e MFA em todas as operações privadas", () => {
    expect(state.middleware).toHaveLength(4);
    expect(state.middleware.every((m) => JSON.stringify(m).includes("verifiedMfa"))).toBe(true);
  });
  it("revalida o administrador antes de consultar, analisar, assinar imagem ou aprovar", async () => {
    state.admin = false;
    for (const fn of [
      getReviewSubmissions,
      getReviewSubmission,
      getReviewSubmissionImage,
      moderateReview,
    ])
      await expect(
        (fn as unknown as Handler)({ data: fields, context: context() }),
      ).rejects.toThrow(/administrador/);
    expect(state.list).not.toHaveBeenCalled();
    expect(state.read).not.toHaveBeenCalled();
    expect(state.image).not.toHaveBeenCalled();
    expect(state.moderate).not.toHaveBeenCalled();
  });
  it("não aceita outra loja e não lê arquivos antes da autorização", async () => {
    await expect(
      (getReviewSubmissionImage as unknown as Handler)({
        data: { ...fields, store_id: "other" },
        context: context(),
      }),
    ).rejects.toThrow(/nesta loja/);
    expect(state.rpc).not.toHaveBeenCalled();
    expect(state.image).not.toHaveBeenCalled();
  });
  it("não aceita loja inacessível ao administrador atual", async () => {
    state.store = false;
    await expect(
      (getReviewSubmissions as unknown as Handler)({ data: fields, context: context() }),
    ).rejects.toThrow(/Loja/);
    expect(state.list).not.toHaveBeenCalled();
  });
  it("restringe a lista à loja, produto, status e página informados", async () => {
    await (getReviewSubmissions as unknown as Handler)({ data: fields, context: context() });
    expect(state.list).toHaveBeenCalledWith(ROOT_STOREFRONT_ID, "pending", 0, "product");
    expect(state.eq).toHaveBeenCalledWith("id", ROOT_STOREFRONT_ID);
    expect(state.rpc).toHaveBeenCalledWith("has_role", {
      _user_id: "verified-admin",
      _role: "admin",
    });
  });
  it("usa o moderador verificado em vez de aceitar uma identidade do navegador", async () => {
    await (moderateReview as unknown as Handler)({
      data: { ...fields, moderator: "forged", userId: "forged" },
      context: context(),
    });
    expect(state.moderate).toHaveBeenCalledWith(
      ROOT_STOREFRONT_ID,
      "review",
      "approved",
      "verified-admin",
      "Conferida",
    );
  });
  it("assina somente a imagem da avaliação na loja selecionada após autorização", async () => {
    await (getReviewSubmissionImage as unknown as Handler)({ data: fields, context: context() });
    expect(state.image).toHaveBeenCalledWith(ROOT_STOREFRONT_ID, "review");
  });
});
