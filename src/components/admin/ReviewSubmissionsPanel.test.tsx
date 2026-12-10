import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
const f = vi.hoisted(() => ({
  list: vi.fn(),
  read: vi.fn(),
  image: vi.fn(),
  moderate: vi.fn(),
  success: vi.fn(),
}));
vi.mock("@tanstack/react-start", () => ({ useServerFn: (fn: unknown) => fn }));
vi.mock("@/lib/review-moderation.functions", () => ({
  getReviewSubmissions: f.list,
  getReviewSubmission: f.read,
  getReviewSubmissionImage: f.image,
  moderateReview: f.moderate,
}));
vi.mock("sonner", () => ({ toast: { success: f.success } }));
import { ReviewSubmissionsPanel } from "./ReviewSubmissionsPanel";
import { ROOT_STOREFRONT_ID } from "@/lib/storefront-urls";
const row = {
  id: "received-review",
  product_id: "product",
  product_name: "Produto de teste",
  name: "Pessoa de teste",
  rating: 4,
  title: "Título de teste",
  excerpt: "Comentário de teste",
  status: "pending",
  created_at: "2026-12-10T00:00:00Z",
  moderated_at: null,
};
function open() {
  return render(
    <QueryClientProvider
      client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}
    >
      <ReviewSubmissionsPanel storeId={ROOT_STOREFRONT_ID} />
    </QueryClientProvider>,
  );
}
beforeEach(() => {
  vi.clearAllMocks();
  f.list.mockResolvedValue({ items: [row], total: 1, page: 0, page_size: 20 });
  f.read.mockResolvedValue({
    ...row,
    text: "Comentário completo privado.",
    email: "privado@example.test",
    has_image: true,
    moderation_note: "",
  });
  f.image.mockResolvedValue({ url: "https://example.test/signed-private-image" });
  f.moderate.mockResolvedValue({ ok: true });
});
afterEach(cleanup);
describe("Fila de aprovação do proprietário", () => {
  it("carrega só a lista e consulta os dados privados e a imagem apenas quando solicitados", async () => {
    open();
    await screen.findByText(row.name);
    expect(f.list).toHaveBeenCalledWith({
      data: { store_id: ROOT_STOREFRONT_ID, status: "pending", page: 0 },
    });
    expect(f.read).not.toHaveBeenCalled();
    expect(f.image).not.toHaveBeenCalled();
    expect(screen.queryByText("privado@example.test")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Analisar avaliação" }));
    await screen.findByText("privado@example.test");
    expect(f.image).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Ver imagem privada" }));
    await screen.findByRole("img", { name: "Imagem enviada com a avaliação" });
    expect(f.image).toHaveBeenCalledWith({ data: { store_id: ROOT_STOREFRONT_ID, id: row.id } });
  });
  it("aprova explicitamente na loja selecionada sem editar outros comentários", async () => {
    open();
    await screen.findByText(row.name);
    fireEvent.click(screen.getByRole("button", { name: "Analisar avaliação" }));
    await screen.findByText("privado@example.test");
    fireEvent.change(screen.getByRole("textbox", { name: "Observação interna (opcional)" }), {
      target: { value: "Conferida" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Aprovar e publicar" }));
    await waitFor(() => expect(f.success).toHaveBeenCalledWith("Avaliação aprovada e publicada."));
    expect(f.moderate).toHaveBeenCalledWith({
      data: { store_id: ROOT_STOREFRONT_ID, id: row.id, decision: "approved", note: "Conferida" },
    });
  });
  it("um erro de decisão mantém a análise aberta e não confirma publicação", async () => {
    f.moderate.mockRejectedValueOnce(new Error("Não foi possível salvar a decisão."));
    open();
    await screen.findByText(row.name);
    fireEvent.click(screen.getByRole("button", { name: "Analisar avaliação" }));
    await screen.findByText("privado@example.test");
    fireEvent.click(screen.getByRole("button", { name: "Rejeitar avaliação" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Não foi possível salvar");
    expect(f.success).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
