import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resolveReviewColors } from "@/lib/product-reviews";
import { ROOT_STOREFRONT_ID } from "@/lib/storefront-urls";
import {
  REVIEW_SUCCESS,
  REVIEW_SUCCESS_DESCRIPTION,
  REVIEW_UNAVAILABLE,
} from "@/lib/review-submissions";
const mocks = vi.hoisted(() => ({ success: vi.fn(), optimize: vi.fn() }));
vi.mock("sonner", () => ({ toast: { success: mocks.success } }));
vi.mock("@/lib/review-image-upload", () => ({ optimizeReviewImage: mocks.optimize }));
import ProductReviewSubmission from "./ProductReviewSubmission";
const product = {
  id: "6bd51b60-cc82-4b61-a91a-81afc97ab835",
  name: "Produto de teste",
  title: "Produto de teste",
} as never;
const store = {
  id: ROOT_STOREFRONT_ID,
  whatsapp: "5511999999999",
  email: "loja@example.test",
} as never;
const fetcher = vi.fn();
function open(preview = false) {
  return render(
    <ProductReviewSubmission
      product={product}
      store={store}
      preview={preview}
      colors={resolveReviewColors()}
      onClose={vi.fn()}
    />,
  );
}
function fill() {
  fireEvent.change(screen.getByRole("textbox", { name: /Seu nome/ }), {
    target: { value: "Pessoa de teste" },
  });
  fireEvent.click(screen.getByRole("radio", { name: "4 estrelas" }));
  fireEvent.change(screen.getByRole("textbox", { name: /Seu comentário/ }), {
    target: { value: "Minha experiência com o produto." },
  });
}
function send() {
  fireEvent.click(screen.getByRole("button", { name: "Enviar avaliação" }));
}
beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal("fetch", fetcher);
  vi.stubGlobal(
    "URL",
    Object.assign(URL, {
      createObjectURL: vi.fn(() => "blob:review-test"),
      revokeObjectURL: vi.fn(),
    }),
  );
  mocks.optimize.mockImplementation(async (f) => f);
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
describe("Formulário de avaliação da Vivellar", () => {
  it("tem todos os campos em português e envia diretamente, sem botões de contato", () => {
    open();
    expect(screen.getByRole("textbox", { name: /Seu nome/ })).toBeRequired();
    expect(screen.getByRole("textbox", { name: /E-mail/ })).not.toBeRequired();
    expect(screen.getAllByRole("radio")).toHaveLength(5);
    expect(screen.getByText("0/5")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /Título da avaliação/ })).toBeInTheDocument();
    expect(screen.getByLabelText("Adicionar imagem à avaliação")).toHaveAttribute("type", "file");
    expect(screen.getByRole("button", { name: "Fechar" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /WhatsApp|e-mail/ })).not.toBeInTheDocument();
  });
  it("solicita os campos obrigatórios antes de enviar", () => {
    open();
    send();
    expect(screen.getByRole("alert")).toHaveTextContent("Informe seu nome");
    expect(fetcher).not.toHaveBeenCalled();
    fill();
    fireEvent.change(screen.getByRole("textbox", { name: /E-mail/ }), {
      target: { value: "invalido" },
    });
    send();
    expect(screen.getByRole("alert")).toHaveTextContent("e-mail válido");
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("aguarda a persistência antes de confirmar e bloqueia envio duplicado", async () => {
    let finish!: (v: unknown) => void;
    fetcher.mockImplementationOnce(
      () =>
        new Promise((r) => {
          finish = r;
        }),
    );
    open();
    fill();
    send();
    expect(screen.getByRole("button", { name: "Enviando…" })).toBeDisabled();
    fireEvent.submit(screen.getByRole("button", { name: "Enviando…" }).closest("form")!);
    expect(fetcher).toHaveBeenCalledOnce();
    expect(mocks.success).not.toHaveBeenCalled();
    const [, options] = fetcher.mock.calls[0]!;
    expect(options.body.get("rating")).toBe("4");
    expect(options.body.get("product_id")).toBe((product as { id: string }).id);
    expect(options.body.has("status")).toBe(false);
    await act(async () => finish({ ok: true, json: async () => ({ ok: true }) }));
    expect(screen.getByRole("status")).toHaveTextContent(REVIEW_SUCCESS);
    expect(screen.getByRole("status")).toHaveTextContent(REVIEW_SUCCESS_DESCRIPTION);
    expect(mocks.success).toHaveBeenCalledWith(REVIEW_SUCCESS, {
      description: REVIEW_SUCCESS_DESCRIPTION,
    });
  });
  it("preserva o texto e a chave para repetir uma tentativa com falha de conexão", async () => {
    fetcher
      .mockRejectedValueOnce(new TypeError("network"))
      .mockResolvedValueOnce({ ok: true, json: async () => ({ ok: true }) });
    open();
    fill();
    send();
    await screen.findByRole("alert");
    expect(screen.getByRole("alert")).toHaveTextContent(REVIEW_UNAVAILABLE);
    expect(screen.getByRole("textbox", { name: /Seu comentário/ })).toHaveValue(
      "Minha experiência com o produto.",
    );
    expect(mocks.success).not.toHaveBeenCalled();
    const first = fetcher.mock.calls[0]![1].body.get("request_id");
    send();
    await screen.findByText(REVIEW_SUCCESS);
    expect(fetcher.mock.calls[1]![1].body.get("request_id")).toBe(first);
  });
  it("uma rejeição HTTP não é apresentada como sucesso e uma edição inicia novo envio", async () => {
    fetcher
      .mockResolvedValueOnce({
        ok: false,
        json: async () => ({ ok: false, error: "Aguarde um pouco e tente novamente." }),
      })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ ok: true }) });
    open();
    fill();
    send();
    await screen.findByRole("alert");
    expect(screen.getByRole("alert")).toHaveTextContent("Aguarde");
    expect(mocks.success).not.toHaveBeenCalled();
    const first = fetcher.mock.calls[0]![1].body.get("request_id");
    fireEvent.change(screen.getByRole("textbox", { name: /Seu comentário/ }), {
      target: { value: "Minha avaliação foi revisada." },
    });
    send();
    await screen.findByText(REVIEW_SUCCESS);
    expect(fetcher.mock.calls[1]![1].body.get("request_id")).not.toBe(first);
  });
  it("otimiza a foto apenas depois de escolhida e envia o arquivo otimizado", async () => {
    fetcher.mockResolvedValueOnce({ ok: true, json: async () => ({ ok: true }) });
    const source = new File(["source"], "foto.jpg", { type: "image/jpeg" }),
      optimized = new File(["small"], "foto.webp", { type: "image/webp" });
    mocks.optimize.mockResolvedValueOnce(optimized);
    open();
    expect(mocks.optimize).not.toHaveBeenCalled();
    fill();
    fireEvent.change(screen.getByLabelText("Adicionar imagem à avaliação"), {
      target: { files: [source] },
    });
    await screen.findByRole("img", { name: "Prévia da imagem da sua avaliação" });
    expect(mocks.optimize).toHaveBeenCalledWith(source, 800);
    send();
    await waitFor(() => expect(fetcher).toHaveBeenCalledOnce());
    expect(fetcher.mock.calls[0]![1].body.get("image").name).toBe("foto.webp");
  });
  it("permanece sem envio na prévia do editor", () => {
    open(true);
    fill();
    expect(screen.getByRole("button", { name: "Enviar avaliação" })).toBeDisabled();
    fireEvent.submit(screen.getByRole("button", { name: "Enviar avaliação" }).closest("form")!);
    expect(fetcher).not.toHaveBeenCalled();
  });
});
