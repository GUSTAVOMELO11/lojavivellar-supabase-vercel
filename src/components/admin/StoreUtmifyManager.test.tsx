import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';

const mocks = vi.hoisted(() => {
  const fixture = () => ({
    enabled: true, token_configured: true, utm_script_enabled: true,
    utm_script_src: 'https://cdn.utmify.com.br/scripts/utms/latest.js',
    pixels: [
      { label: 'Catálogo', pixel_id: 'main-pixel', enabled: true, product_ids: [] as string[] },
      { label: 'Cozinha', pixel_id: 'extra-pixel', enabled: true, product_ids: ['llp'] },
    ],
    products: [{ id: 'petit', name: 'Mini Máquina Petit — interno: produto-01' }, { id: 'llp', name: 'Lava Louças LLP 2.0 — interno: produto-02' }, { id: 'camera', name: 'Câmera de Segurança — interno: camera-03' }],
  });
  return { fixture, settings: fixture(), settingsB: { ...fixture(), pixels: [], products: [{ id: 'only-b', name: 'Produto da loja B' }] }, history: Array.from({ length: 12 }, (_, i) => ({ id: String(i), destination_label: i % 2 ? 'Dashboard B' : 'Principal', order_number: `#${1042 - i}`, status: i % 2 ? 'waiting_payment' : 'paid', ok: i !== 3, http_status: i === 3 ? 500 : 200, error: i === 3 ? 'Erro simulado' : null, test_mode: false, created_at: '2026-11-24T11:00:00Z' })), settingsError: false,
    load: vi.fn(), save: vi.fn(), test: vi.fn(), logs: vi.fn(), resync: vi.fn(), refetch: vi.fn(), logsRefetch: vi.fn(), copy: vi.fn() };
});
vi.mock('@/lib/utmify.functions', () => ({ getStoreUtmify: mocks.load, saveStoreUtmify: mocks.save, testStoreUtmify: mocks.test, listUtmifyLogs: mocks.logs, resyncStoreUtmify: mocks.resync }));
vi.mock('@tanstack/react-start', () => ({ useServerFn: (fn: unknown) => fn }));
vi.mock('@tanstack/react-query', () => ({ useQuery: (options: { queryKey: string[] }) => options.queryKey[0] === 'admin-utmify' ? { data: options.queryKey[1] === 'store-b' ? mocks.settingsB : mocks.settings, isLoading: false, isError: mocks.settingsError, refetch: mocks.refetch } : { data: mocks.history, isLoading: false, isError: false, refetch: mocks.logsRefetch } }));
import { StoreUtmifyManager } from './StoreUtmifyManager';

beforeEach(() => {
  vi.clearAllMocks(); mocks.settings = mocks.fixture(); mocks.settingsError = false;
  mocks.save.mockResolvedValue({ ok: true }); mocks.test.mockResolvedValue({ ok: true, message: 'Teste simulado' }); mocks.resync.mockResolvedValue({ count: 2 });
  mocks.refetch.mockImplementation(async () => ({ data: mocks.settings, isError: false })); mocks.logsRefetch.mockResolvedValue({ data: mocks.history }); mocks.copy.mockResolvedValue(undefined);
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: mocks.copy } });
});
const save = () => fireEvent.click(screen.getByRole('button', { name: 'Salvar' }));
const change = (field:string,value:string) => fireEvent.change(screen.getByLabelText(field),{target:{value}});
describe('UTMify com credencial única',()=>{
  it('keeps one private credential, global script and independent product choices',async()=>{
    render(<StoreUtmifyManager storeId="store-fixture"/>);
    expect(screen.queryByText(/suas dashboards/i)).toBeNull();
    expect(screen.getByLabelText(/Credencial de API/)).toHaveAttribute('type','password');
    expect(screen.getByLabelText(/Credencial de API/)).toHaveValue('');
    change('Script de UTMs global','script');
    fireEvent.click(screen.getByLabelText('Produtos específicos'));
    fireEvent.click(screen.getByLabelText('Câmera de Segurança'));
    fireEvent.click(screen.getByRole('button',{name:/Cozinha/}));
    expect(screen.getByLabelText('Lava Louças LLP 2.0')).toBeChecked();
    fireEvent.click(screen.getByLabelText('Todos os produtos'));
    fireEvent.click(screen.getByLabelText('Ativar pixel'));
    expect(mocks.save).not.toHaveBeenCalled();
    save();
    await waitFor(()=>expect(mocks.refetch).toHaveBeenCalled());
    expect(mocks.save.mock.calls[0]?.[0]?.data).toMatchObject({api_token:'',utm_script_code:'script',pixels:[
      {pixel_id:'main-pixel',scope:'selected',product_ids:['camera']},
      {pixel_id:'extra-pixel',scope:'all',enabled:false,product_ids:[]}
    ]});
  });
  it('requires a selection in specific mode and preserves a named draft',async()=>{
    render(<StoreUtmifyManager storeId="store-fixture"/>);
    fireEvent.click(screen.getByText('Adicionar pixel'));
    change('Nome do pixel','Ofertas');
    change('Código do pixel','pixel-script');
    fireEvent.click(screen.getByLabelText('Produtos específicos'));
    save();
    await waitFor(()=>expect(screen.getByRole('alert')).toBeInTheDocument());
    expect(mocks.save).not.toHaveBeenCalled();
    fireEvent.click(screen.getByLabelText('Mini Máquina Petit'));
    fireEvent.click(screen.getByRole('button',{name:/Cozinha/}));
    fireEvent.click(screen.getByRole('button',{name:/Ofertas/}));
    expect(screen.getByLabelText('Código do pixel')).toHaveValue('pixel-script');
    save();
    await waitFor(()=>expect(mocks.refetch).toHaveBeenCalled());
    expect(mocks.save.mock.calls[0]?.[0]?.data.pixels[2]).toEqual({label:'Ofertas',pixel_id:'',code:'pixel-script',scope:'selected',enabled:true,product_ids:['petit']});
  });
  it('removes the first pixel without losing another draft',async()=>{
    const confirm=vi.spyOn(window,'confirm').mockReturnValue(true);
    render(<StoreUtmifyManager storeId="store-fixture"/>);
    fireEvent.click(screen.getByRole('button',{name:/Cozinha/}));
    change('Nome do pixel','Lançamento');
    fireEvent.click(screen.getByRole('button',{name:/Catálogo/}));
    fireEvent.click(screen.getByLabelText('Excluir pixel'));
    expect(screen.getByLabelText('Nome do pixel')).toHaveValue('Lançamento');
    expect(mocks.save).not.toHaveBeenCalled();
    confirm.mockRestore();
  });
  it('tests only the saved store token',async()=>{
    render(<StoreUtmifyManager storeId="store-fixture"/>);
    fireEvent.click(screen.getByRole('button',{name:/Cozinha/}));
    change('Credencial de API (x-api-token)','draft');
    expect(screen.getByText('Testar sem venda real')).toBeDisabled();
    change('Credencial de API (x-api-token)','');
    fireEvent.click(screen.getByText('Testar sem venda real'));
    await waitFor(()=>expect(mocks.test).toHaveBeenCalledExactlyOnceWith({data:{store_id:'store-fixture'}}));
  });
  it('paginates five logs at a time and retains dashboard, order and failed-event details', () => {
    render(<StoreUtmifyManager storeId="store-fixture" />);
    const history = screen.getByRole('list', { name: 'Histórico de envios' });
    expect(within(history).getAllByRole('listitem')).toHaveLength(5);
    expect(within(history).getByText('Falhou')).toBeInTheDocument();
    expect(within(history).getByText('#1039')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver mais (+5)' }));
    expect(within(history).getAllByRole('listitem')).toHaveLength(10);
    fireEvent.click(screen.getByRole('button', { name: 'Ver mais (+5)' }));
    expect(within(history).getAllByRole('listitem')).toHaveLength(12);
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar menos' }));
    expect(within(history).getAllByRole('listitem')).toHaveLength(5);
  });

  it('does not overwrite unsaved edits after background data refresh or send another store’s credentials', async () => {
    const page = render(<StoreUtmifyManager storeId="store-fixture" />);
    fireEvent.change(screen.getByLabelText('Credencial de API (x-api-token)'), { target: { value: 'local-draft' } });
    mocks.settings = { ...mocks.settings, enabled: false };
    page.rerender(<StoreUtmifyManager storeId="store-fixture" />);
    expect(screen.getByLabelText('Credencial de API (x-api-token)')).toHaveValue('local-draft');
    page.rerender(<StoreUtmifyManager storeId="store-b" />);
    expect(screen.getByLabelText('Credencial de API (x-api-token)')).toHaveValue('');
    expect(screen.queryByRole('button', { name: /Cozinha/ })).toBeNull();
    mocks.refetch.mockResolvedValue({ data: mocks.settingsB, isError: false }); save();
    await waitFor(() => expect(mocks.save).toHaveBeenCalledTimes(1));
    expect(mocks.save.mock.calls[0]?.[0]?.data).toMatchObject({ store_id: 'store-b', api_token: '', pixels: [] });
  });

  it('resync keeps its explicit store scope and prevents parallel saves while pending', async () => {
    let finish: (value: { count: number }) => void = () => {};
    mocks.resync.mockReturnValue(new Promise(resolve => { finish = resolve; }));
    render(<StoreUtmifyManager storeId="store-fixture" />);
    fireEvent.click(screen.getByRole('button', { name: 'Reenviar pendentes (7 dias)' }));
    expect(mocks.resync).toHaveBeenCalledExactlyOnceWith({ data: { store_id: 'store-fixture' } });
    expect(screen.getByRole('button', { name: 'Salvar' })).toBeDisabled();
    expect(screen.getByLabelText('Credencial de API (x-api-token)')).toBeDisabled();
    finish({ count: 2 });
    await waitFor(() => expect(screen.getByRole('button', { name: 'Salvar' })).toBeEnabled());
    expect(mocks.save).not.toHaveBeenCalled(); expect(mocks.test).not.toHaveBeenCalled();
  });

  it('preserves the draft after a save error and exposes retry rather than saving unloaded settings', async () => {
    mocks.save.mockResolvedValue({ ok: false, error: 'Erro simulado' });
    const page = render(<StoreUtmifyManager storeId="store-fixture" />);
    fireEvent.change(screen.getByLabelText('Credencial de API (x-api-token)'), { target: { value: 'draft-after-error' } }); save();
    await waitFor(() => expect(mocks.save).toHaveBeenCalledTimes(1));
    expect(mocks.refetch).not.toHaveBeenCalled(); expect(screen.getByLabelText('Credencial de API (x-api-token)')).toHaveValue('draft-after-error');
    mocks.settingsError = true; page.rerender(<StoreUtmifyManager storeId="store-fixture" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Não foi possível carregar a integração UTMify.');
    expect(screen.queryByRole('button', { name: 'Salvar' })).toBeNull();
  });
});
