import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
const mocks = vi.hoisted(() => ({ load: vi.fn(), save: vi.fn(), test: vi.fn(), activate: vi.fn(), toggle: vi.fn(), refetch: vi.fn() }));
vi.mock("@/lib/store-payments.functions", () => ({ getStorePaymentSettings: mocks.load, saveStorePaymentSettings: mocks.save, testStoreGateway: mocks.test, activateStoreGateway: mocks.activate, setStorePaymentsEnabled: mocks.toggle }));
vi.mock("./AdminPixTestDialog", () => ({ AdminPixTestDialog: () => null }));
vi.mock("@tanstack/react-start", () => ({ useServerFn: (fn: unknown) => fn }));
vi.mock("@tanstack/react-query", () => ({ useQuery: () => ({ data: { provider: "freepay", enabled: true, card_provider: "wappi", card_enabled: true, history: [], gateways: [] }, isLoading: false, error: null, refetch: mocks.refetch }) }));
import { StorePaymentsManager } from "./StorePaymentsManager";
beforeEach(() => { vi.clearAllMocks(); mocks.save.mockResolvedValue({ ok: true }); });
describe("CrazyPay no gerenciador central (configurações simuladas)", () => {
  it("LunarPay conecta somente por ação manual e não salva ao abrir", () => {
    render(<StorePaymentsManager storeId="store-fixture" central />);
    fireEvent.click(within(screen.getByRole("article", { name: "LunarPay pix" })).getByRole("button", { name: "Conectar" }));
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(mocks.save).not.toHaveBeenCalled(); expect(mocks.test).not.toHaveBeenCalled(); expect(mocks.activate).not.toHaveBeenCalled(); expect(mocks.toggle).not.toHaveBeenCalled();
  });
  it("Salvar LunarPay envia só api_key à loja indicada sem ativar", async () => {
    render(<StorePaymentsManager storeId="store-fixture" central />);
    fireEvent.click(within(screen.getByRole("article", { name: "LunarPay pix" })).getByRole("button", { name: "Conectar" }));
    fireEvent.change(screen.getByLabelText("Chave de API *"), { target: { value: "private-fixture" } });
    fireEvent.click(screen.getByRole("button", { name: "Salvar credenciais" }));
    await waitFor(() => expect(mocks.save).toHaveBeenCalledExactlyOnceWith({ data: { store_id: "store-fixture", provider: "lunarpay", environment: "sandbox", public_data: {}, secret_data: { api_key: "private-fixture" } } }));
    expect(mocks.activate).not.toHaveBeenCalled(); expect(mocks.test).not.toHaveBeenCalled(); expect(mocks.toggle).not.toHaveBeenCalled();
  });
  it("Celestefy abre sem salvar, testar ou ativar, separada de VenusPay", () => {
    render(<StorePaymentsManager storeId="store-fixture" central />);
    fireEvent.click(within(screen.getByRole("article", { name: "Celestefy pix" })).getByRole("button", { name: "Conectar" }));
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(mocks.save).not.toHaveBeenCalled(); expect(mocks.test).not.toHaveBeenCalled(); expect(mocks.activate).not.toHaveBeenCalled(); expect(mocks.toggle).not.toHaveBeenCalled();
  });
  it("Salvar Celestefy envia apenas sua chave para a loja sem ativação automática", async () => {
    render(<StorePaymentsManager storeId="store-fixture" central />);
    fireEvent.click(within(screen.getByRole("article", { name: "Celestefy pix" })).getByRole("button", { name: "Conectar" }));
    fireEvent.change(screen.getByLabelText(/Chave secreta da API/), { target: { value: "sk_live_fixture" } });
    fireEvent.click(screen.getByRole("button", { name: "Salvar credenciais" }));
    await waitFor(() => expect(mocks.save).toHaveBeenCalledExactlyOnceWith({ data: { store_id: "store-fixture", provider: "celestefy", environment: "sandbox", public_data: {}, secret_data: { api_key: "sk_live_fixture" } } }));
    expect(mocks.activate).not.toHaveBeenCalled(); expect(mocks.test).not.toHaveBeenCalled(); expect(mocks.toggle).not.toHaveBeenCalled();
  });
  it("abrir e fechar Conectar não salva, testa, seleciona ou ativa", () => {
    render(<StorePaymentsManager storeId="store-fixture" central />);
    const card = screen.getByRole("article", { name: "CrazyPay pix" });
    fireEvent.click(within(card).getByRole("button", { name: "Conectar" }));
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(mocks.save).not.toHaveBeenCalled(); expect(mocks.test).not.toHaveBeenCalled(); expect(mocks.activate).not.toHaveBeenCalled(); expect(mocks.toggle).not.toHaveBeenCalled();
  });
  it("somente Salvar envia duas chaves privadas para a loja indicada sem ativação automática", async () => {
    render(<StorePaymentsManager storeId="store-fixture" central />);
    fireEvent.click(within(screen.getByRole("article", { name: "CrazyPay pix" })).getByRole("button", { name: "Conectar" }));
    fireEvent.change(screen.getByLabelText("public_key *"), { target: { value: "fixture-public" } });
    fireEvent.change(screen.getByLabelText("secret_key *"), { target: { value: "fixture-secret" } });
    fireEvent.click(screen.getByRole("button", { name: "Salvar credenciais" }));
    await waitFor(() => expect(mocks.save).toHaveBeenCalledExactlyOnceWith({ data: { store_id: "store-fixture", provider: "crazypay", environment: "sandbox", public_data: {}, secret_data: { public_key: "fixture-public", secret_key: "fixture-secret" } } }));
    expect(mocks.activate).not.toHaveBeenCalled(); expect(mocks.test).not.toHaveBeenCalled(); expect(mocks.toggle).not.toHaveBeenCalled();
  });
});


describe("Woovi direta na configuração da loja", () => {
 it("abre sem salvar e apresenta ambiente e webhook da loja correta", () => {
  render(<StorePaymentsManager storeId="store-fixture" central />);
  fireEvent.click(within(screen.getByRole("article", {name:"Woovi pix"})).getByRole("button",{name:"Conectar"}));
  expect(screen.getByLabelText(/AppID da Woovi/)).toHaveAttribute("type","password");
  expect(screen.getByText(/CHARGE_POST, CHARGE_GET e CHARGE_GET_LIST/)).toBeInTheDocument();
  expect(screen.getByText(/api\/public\/webhooks\/woovi\?store_id=store-fixture/)).toBeInTheDocument();
  expect(mocks.save).not.toHaveBeenCalled();expect(mocks.test).not.toHaveBeenCalled();expect(mocks.activate).not.toHaveBeenCalled();
 });
 it("salva somente o AppID e ambiente escolhidos sem trocar o processador ativo", async () => {
  render(<StorePaymentsManager storeId="store-fixture" central />);
  fireEvent.click(within(screen.getByRole("article", {name:"Woovi pix"})).getByRole("button",{name:"Conectar"}));
  fireEvent.change(screen.getByLabelText(/AppID da Woovi/),{target:{value:"fixture-app-id"}});
  fireEvent.change(screen.getByRole("combobox",{name:"Ambiente"}),{target:{value:"production"}});
  fireEvent.click(screen.getByRole("button",{name:"Salvar credenciais"}));
  await waitFor(()=>expect(mocks.save).toHaveBeenCalledWith({data:{store_id:"store-fixture",provider:"woovi",environment:"production",public_data:{},secret_data:{app_id:"fixture-app-id"}}}));
  expect(mocks.activate).not.toHaveBeenCalled();expect(mocks.test).not.toHaveBeenCalled();expect(mocks.toggle).not.toHaveBeenCalled();
 });
});

it("IronPay salva campos privados da loja sem ativar ou cobrar", async () => {
  render(<StorePaymentsManager storeId="store-fixture" central />);
  fireEvent.click(within(screen.getByRole("article", {name:"IronPay pix"})).getByRole("button",{name:"Conectar"}));
  expect(screen.queryByRole("combobox",{name:"Ambiente"})).not.toBeInTheDocument();
  expect(screen.getByText(/api\/public\/webhooks\/ironpay\?store_id=store-fixture/)).toBeInTheDocument();
  for (const [label, value] of [["Token da API", "token"], ["Hash do produto", "prod"], ["Hash da oferta", "oferta"]]) {
    const field = screen.getByLabelText(label + " *");
    expect(field).toHaveAttribute("type","password");
    fireEvent.change(field, {target:{value}});
  }
  fireEvent.click(screen.getByRole("button",{name:"Salvar credenciais"}));
  await waitFor(()=>expect(mocks.save).toHaveBeenCalledWith({data:expect.objectContaining({store_id:"store-fixture",provider:"ironpay",public_data:{},secret_data:{api_token:"token",product_hash:"prod",offer_hash:"oferta"}})}));
  expect(mocks.activate).not.toHaveBeenCalled();
  expect(mocks.test).not.toHaveBeenCalled();
  expect(mocks.toggle).not.toHaveBeenCalled();
});

it("Getnet SEP oferece somente Pix e exibe o callback correto da loja", () => {
  render(<StorePaymentsManager storeId="store-fixture" central />);
  fireEvent.click(within(screen.getByRole("article", {name:"Getnet pix"})).getByRole("button",{name:"Conectar"}));
  expect(screen.getByRole("combobox",{name:"Ambiente"})).toHaveValue("sandbox");
  expect(screen.getByText(/api\/public\/webhooks\/getnet\?store_id=store-fixture/)).toBeInTheDocument();
  for (const label of ["Client ID", "Client Secret", "Seller ID"]) {
    expect(screen.getByLabelText(label + " *")).toHaveAttribute("type","password");
  }
  expect(mocks.save).not.toHaveBeenCalled();
  expect(mocks.activate).not.toHaveBeenCalled();
  expect(mocks.test).not.toHaveBeenCalled();
});
