import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { useQuery } from '@tanstack/react-query';
import { BarChart3, Check, CheckCircle2, ChevronDown, ChevronUp, CircleDot, Code2, Search, KeyRound, Layers, Loader2, Plus, RefreshCw, Save, Send, ShoppingCart, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { getStoreUtmify, listUtmifyLogs, resyncStoreUtmify, saveStoreUtmify, testStoreUtmify } from '@/lib/utmify.functions';
import { UtmifyProductPicker } from './UtmifyProductPicker';
import './store-utmify.css';

const STATUS_LABEL: Record<string, string> = { waiting_payment: 'PIX gerado', paid: 'Pago', refunded: 'Reembolsado' };
const LOGS_STEP = 5;
type Settings = Awaited<ReturnType<typeof getStoreUtmify>>;
type Pixel = Settings['pixels'][number] & { code: string; scope: 'all' | 'selected' };

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (value: boolean) => void; label: string }) {
  return <label className="utmify-toggle"><input type="checkbox" role="switch" checked={checked} onChange={event => onChange(event.target.checked)} /><span className="utmify-toggle-track" aria-hidden="true"><span /></span><span>{label}</span></label>;
}

function Pill({ tone = 'neutral', children }: { tone?: 'success' | 'neutral' | 'warning' | 'error'; children: ReactNode }) {
  return <span className="utmify-pill" data-tone={tone}>{tone === 'success' && <Check size={13} aria-hidden="true" />}{children}</span>;
}

/** Store changes unmount credentials and draft selections before loading another store. */
type ManagerProps = { storeId: string; productImages?: Record<string, string> | undefined };
export function StoreUtmifyManager({ storeId, productImages }: ManagerProps) {
  return <UtmifyManager key={storeId} storeId={storeId} productImages={productImages} />;
}

function UtmifyManager({ storeId, productImages }: ManagerProps) {
  const tokenId = useId();
  const editor = useRef<HTMLElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  function showEditor(focusName = false) {
    requestAnimationFrame(() => {
      editor.current?.scrollIntoView?.({block: 'nearest'});
      if (focusName) nameInput.current?.focus();
    });
  }
  const load = useServerFn(getStoreUtmify);
  const save = useServerFn(saveStoreUtmify);
  const test = useServerFn(testStoreUtmify);
  const resync = useServerFn(resyncStoreUtmify);
  const logsFn = useServerFn(listUtmifyLogs);
  const settings = useQuery({ queryKey: ['admin-utmify', storeId], queryFn: () => load({ data: { store_id: storeId } }), refetchOnWindowFocus: false });
  const logs = useQuery({ queryKey: ['admin-utmify-logs', storeId], queryFn: () => logsFn({ data: { store_id: storeId } }) });
  const data = settings.data;
  const [enabled, setEnabled] = useState(false);
  const [token, setToken] = useState('');
  const [utmOn, setUtmOn] = useState(false);
  const [utmCode, setUtmCode] = useState('');
  const [pixels, setPixels] = useState<Pixel[]>([]);
  const [selected, setSelected] = useState(0);
  const [search, setSearch] = useState('');
  const [validation, setValidation] = useState('');
  const [busy, setBusy] = useState('');
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [shown, setShown] = useState(LOGS_STEP);
  const dirty = useRef(false);

  function hydrate(value: Settings) {
    dirty.current = false;
    setEnabled(value.enabled); setToken('');
    setUtmOn(value.utm_script_enabled); setUtmCode('');
    setPixels(value.pixels.map(pixel => ({ ...pixel, code: '', scope: pixel.product_ids.length ? 'selected' : 'all' })));
    setSelected(index => Math.min(index, Math.max(value.pixels.length - 1, 0)));
    setValidation('');
  }

  useEffect(() => { if (data && !dirty.current) hydrate(data); }, [data]);

  function edit(change: () => void) { dirty.current = true; setResult(null); setValidation(''); change(); }
  const patch = (values: Partial<Pixel>) => edit(() => setPixels(current => current.map((pixel, i) => i === selected ? { ...pixel, ...values } : pixel)));
  async function run(kind: string, action: () => Promise<void>) {
    if (busy) return;
    setBusy(kind); setResult(null);
    try { await action(); } catch (error) { toast.error(error instanceof Error ? error.message : 'Erro inesperado.'); } finally { setBusy(''); }
  }
  function addPixel() {
    showEditor(true);
    edit(() => {
      setSearch('');
      setSelected(pixels.length);
      setPixels([...pixels, { label: '', pixel_id: '', code: '', enabled: true, scope: 'all', product_ids: [] }]);
    });
  }
  function removePixel() {
    if (!pixel || !window.confirm(`Remover “${pixel.label || 'Novo pixel'}”? A remoção só será aplicada ao salvar.`)) return;
    edit(() => {
      setPixels(pixels.filter((_, i) => i !== selected));
      setSelected(Math.max(0, selected - 1));
      setSearch('');
    });
  }
  const pixel = pixels[selected];
  const active = !!(data?.enabled && data.token_configured);
  const canTest = !!data?.token_configured && !token.trim();
  const pixelCount = data?.pixels.length ?? 0;
  const products = (data?.products ?? []).map(product => ({ ...product, image: productImages?.[product.id] }));
  const allLogs = logs.data ?? [];
  const matches = pixels.map((item, index) => ({ item, index })).filter(({item}) =>
    [item.label || 'Novo pixel', item.pixel_id].some(text => text.toLowerCase().includes(search.toLowerCase().trim())));

  return <section className="utmify-panel" aria-label="Integração UTMify" aria-busy={!!busy}>
    <header className="utmify-header">
      <div className="utmify-title"><span className="utmify-icon"><BarChart3 size={23} aria-hidden="true" /></span><div><div className="utmify-title-line"><h2>Integração UTMify</h2><Pill tone={active ? 'success' : 'neutral'}>{active ? 'Integração ativa' : 'Integração inativa'}</Pill></div><p>Use uma credencial para as vendas e escolha os produtos de cada pixel.</p></div></div>
      {data && !settings.isError && <button type="button" className="utmify-btn" disabled={!!busy} onClick={addPixel}><Plus size={17} aria-hidden="true" />Adicionar pixel</button>}
    </header>
    {settings.isLoading ? <div className="utmify-loading" role="status"><Loader2 className="animate-spin" aria-hidden="true" />Carregando integração...</div> : settings.isError || !data ? <div className="utmify-feedback" role="alert"><p>Não foi possível carregar a integração UTMify.</p><button type="button" className="utmify-btn utmify-btn-outline" onClick={() => void settings.refetch()}>Tentar novamente</button></div> : <>
      <div className="utmify-metrics">
        {[{ title: 'Vendas', value: active ? 'Ativo' : 'Inativo', on: active, Icon: ShoppingCart }, { title: 'Credencial', value: data.token_configured ? 'Cadastrada' : 'Não configurada', on: data.token_configured, Icon: KeyRound }, { title: 'Script de UTMs', value: data.utm_script_enabled && data.utm_script_src ? 'Instalado' : 'Desligado', on: data.utm_script_enabled && !!data.utm_script_src, Icon: Code2 }, { title: 'Pixels instalados', value: String(pixelCount), on: pixelCount > 0, Icon: Layers }].map(metric => <div key={metric.title} className="utmify-metric"><span className="utmify-icon"><metric.Icon size={20} aria-hidden="true" /></span><div><span>{metric.title}</span><strong data-active={metric.on}>{metric.value}</strong></div></div>)}
      </div>

      <fieldset className="utmify-form" disabled={!!busy}>
        <legend className="utmify-sr-only">Configurações da UTMify</legend>
        <div className="utmify-global">
          <div className="utmify-global-heading"><span className="utmify-icon"><Code2 size={22} aria-hidden="true" /></span><div><h3>Script de UTMs global</h3><p>Um único script para Home, Produtos, Carrinho e Checkout.</p></div><Pill tone={data.utm_script_src ? 'success' : 'neutral'}>{data.utm_script_src ? 'Instalado' : 'Não configurado'}</Pill></div>
          <Toggle label="Ativar script de UTMs global" checked={utmOn} onChange={value => edit(() => setUtmOn(value))} />
          <textarea aria-label="Script de UTMs global" value={utmCode} onChange={event => edit(() => setUtmCode(event.target.value))} rows={2} maxLength={5000} placeholder={data.utm_script_src ? 'Instalado — cole novamente para substituir' : 'Cole o script de UTMs da UTMify'} className="utmify-code" />
        </div>
        <div className="utmify-global utmify-sales">
          <div className="utmify-global-heading"><span className="utmify-icon"><KeyRound size={21}/></span><div>
            <h3>Credencial de vendas</h3><p>Uma única API para todos os pedidos da loja.</p>
          </div><Pill tone={data.token_configured ? 'success' : 'neutral'}>{data.token_configured ? 'Salva' : 'Não configurada'}</Pill></div>
          <Toggle checked={enabled} onChange={value => edit(() => setEnabled(value))} label="Enviar vendas da loja" />
          <label className="utmify-field" htmlFor={tokenId}>Credencial de API (x-api-token)
            <input id={tokenId} type="password" className="utmify-input" autoComplete="new-password" value={token} maxLength={300}
              placeholder={data.token_configured ? 'Preencha só para substituir' : 'Cole a credencial da UTMify'}
              onChange={event => edit(() => setToken(event.target.value))} />
          </label>
        </div>
        {data.legacy_destinations && <p className="utmify-scope-note">Ao salvar, todas as vendas passarão a usar apenas a credencial principal. A seleção de produtos valerá só para os pixels.</p>}
        <div className="utmify-workspace">
          <nav className="utmify-pixels" aria-label="Pixels da loja">
            <div className="utmify-section-heading"><h3>Meus pixels</h3><span>{pixels.length}</span></div>
            <label className="utmify-search"><Search size={16}/><input type="search" aria-label="Buscar pixel" placeholder="Buscar por nome ou ID" value={search} onChange={e => setSearch(e.target.value)} /></label>
            <div className="utmify-pixel-list">
              {matches.map(({ item, index }) => <button key={index} type="button" className="utmify-pixel" aria-pressed={index === selected} onClick={() => {setSelected(index); showEditor();}}>
                <span className="utmify-pixel-heading"><strong>{item.label || 'Novo pixel'}</strong><Pill tone={!item.enabled ? 'neutral' : item.pixel_id ? 'success' : 'warning'}>{!item.enabled ? 'Pausado' : item.pixel_id ? 'Ativo' : 'Novo'}</Pill></span>
                <span className="utmify-pixel-summary"><span>{item.scope === 'all' ? 'Todos os produtos' : `${item.product_ids.length} produto${item.product_ids.length === 1 ? '' : 's'}`}</span>{item.pixel_id && <small>{item.pixel_id}</small>}</span>
              </button>)}
              {search && !matches.length && <p className="utmify-empty">Nenhum pixel encontrado.</p>}
            </div>
          </nav>
          <section ref={editor} className="utmify-editor" aria-label="Configuração do pixel">
            {!pixel ? <div className="utmify-empty"><CircleDot size={28}/><h3>Adicione seu primeiro pixel</h3><p>Use o botão “Adicionar pixel” para começar.</p></div> : <>
              <header className="utmify-editor-heading">
                <h3>{pixel.label || 'Novo pixel'}</h3>
                <div className="utmify-extra-actions">
                  <Toggle checked={pixel.enabled} onChange={enabled => patch({enabled})} label="Ativar pixel" />
                  <button type="button" className="utmify-btn utmify-btn-outline utmify-btn-icon utmify-btn-danger" aria-label="Excluir pixel" onClick={removePixel}><Trash2 size={17}/></button>
                </div>
              </header>
              <div className="utmify-fields">
                <div className="utmify-credentials">
                  <label className="utmify-field">Nome do pixel<input ref={nameInput} className="utmify-input" maxLength={80} placeholder="Ex.: Campanha de cozinha" value={pixel.label} onChange={e => patch({label:e.target.value})}/></label>
                  <label className="utmify-field">Código do pixel<textarea className="utmify-code" spellCheck={false} rows={5} maxLength={5000} value={pixel.code} onChange={e => patch({code:e.target.value})}
                    placeholder={pixel.pixel_id ? 'Cole outro código apenas para substituir este pixel' : 'Cole o código oficial do pixel da UTMify'}/></label>
                  {pixel.pixel_id && <span className="utmify-pixel-id">ID salvo: {pixel.pixel_id}</span>}
                </div>
                <div className="utmify-products">
                  <h4>Onde ativar este pixel?</h4>
                  <div className="utmify-scope">
                    <label><input type="radio" name={tokenId} checked={pixel.scope === 'all'} onChange={() => patch({scope:'all'})}/>Todos os produtos</label>
                    <label><input type="radio" name={tokenId} checked={pixel.scope === 'selected'} onChange={() => patch({scope:'selected'})}/>Produtos específicos</label>
                  </div>
                  {pixel.scope === 'all' ? <p className="utmify-note">Inclui o catálogo atual e os novos produtos.</p> :
                    <UtmifyProductPicker key={selected} products={products} value={pixel.product_ids} onChange={ids => patch({product_ids:ids})}/>}
                </div>
              </div>
            </>}
          </section>
        </div>
      </fieldset>

      {result && <div className="utmify-feedback" data-tone={result.ok ? 'success' : 'error'} role={result.ok ? 'status' : 'alert'}>{result.ok && <CheckCircle2 size={18} aria-hidden="true" />}<p>{result.message}</p></div>}
      <section className="utmify-history" aria-labelledby="utmify-history-title"><header className="utmify-section-heading"><h3 id="utmify-history-title">Últimos envios</h3><span>{Math.min(shown, allLogs.length)} de {allLogs.length}</span></header>
        {logs.isLoading ? <p className="utmify-empty" role="status">Carregando envios...</p> : logs.isError ? <div className="utmify-empty" role="alert">Não foi possível carregar os envios. <button type="button" className="utmify-text-button" onClick={() => void logs.refetch()}>Tentar novamente</button></div> : !allLogs.length ? <p className="utmify-empty">Nenhum envio ainda.</p> : <>
          <div className="utmify-log-table"><div className="utmify-log-head" aria-hidden="true"><span>Destino</span><span>Pedido</span><span>Status</span><span>Data e hora</span></div><ul aria-label="Histórico de envios">
            {allLogs.slice(0, shown).map(log => <li key={log.id} className="utmify-log-row"><strong>{log.destination_label || 'Loja'}</strong><span className="utmify-log-order">{log.order_number || 'Sem pedido'}{log.test_mode && <Pill>Teste</Pill>}</span><span><Pill tone={!log.ok ? 'error' : log.status === 'waiting_payment' ? 'warning' : 'success'}>{log.ok ? STATUS_LABEL[log.status] ?? log.status : 'Falhou'}</Pill>{!log.ok && <small className="utmify-log-event">Evento: {STATUS_LABEL[log.status] ?? log.status}</small>}</span><time dateTime={log.created_at}>{new Date(log.created_at).toLocaleString('pt-BR')}</time>{log.error && <details className="utmify-log-error"><summary>Ver erro{log.http_status ? ` (HTTP ${log.http_status})` : ''}</summary><p>{log.error}</p></details>}</li>)}
          </ul></div>
          <div className="utmify-history-actions">{shown > LOGS_STEP && <button type="button" className="utmify-btn utmify-btn-outline utmify-btn-sm" onClick={() => setShown(LOGS_STEP)}>Mostrar menos<ChevronUp size={15} aria-hidden="true" /></button>}{shown < allLogs.length && <button type="button" className="utmify-btn utmify-btn-outline utmify-btn-sm" onClick={() => setShown(count => count + LOGS_STEP)}>Ver mais (+5)<ChevronDown size={15} aria-hidden="true" /></button>}</div>
        </>}
      </section>

      <footer className="utmify-actions">
        {validation && <p className="utmify-feedback" style={{gridColumn:"1 / -1"}} role="alert">{validation}</p>}
        <button type="button" className="utmify-btn" disabled={!!busy} onClick={() => void run('save', async () => {
          const invalid = pixels.findIndex(p => !p.label.trim() || (!p.pixel_id && !p.code.trim()) || (p.scope === 'selected' && !p.product_ids.length));
          if (invalid >= 0) {
            setSelected(invalid); setSearch('');
            const item = pixels[invalid]!;
            const message = !item.label.trim() ? 'Informe um nome para o pixel.' : !item.pixel_id && !item.code.trim()
              ? `Cole o código de “${item.label}”.` : `Escolha pelo menos um produto para “${item.label}”.`;
            setValidation(message);
            showEditor(!item.label.trim());
            return;
          }
          const response = await save({ data: { store_id: storeId, enabled, api_token: token.trim(), utm_script_enabled: utmOn, utm_script_code: utmCode,
            pixels: pixels.map(p => ({ ...p, product_ids: p.scope === 'all' ? [] : p.product_ids })) } });
          if (!response.ok) { setValidation(response.error); toast.error(response.error); return; }
          toast.success('Integração UTMify salva.');
          const fresh = await settings.refetch();
          if (fresh?.data && !fresh.isError) hydrate(fresh.data);
          else setValidation('Configuração salva. Recarregue a página para conferir os dados.');
        })}>{busy === 'save' ? <Loader2 size={17} className="animate-spin" aria-hidden="true" /> : <Save size={17} aria-hidden="true" />}Salvar</button>
        <button type="button" className="utmify-btn utmify-btn-outline" disabled={!!busy || !canTest} title={!canTest ? 'Salve a credencial antes de testar.' : undefined} onClick={() => void run('test', async () => { setResult(await test({ data: { store_id: storeId } })); await logs.refetch(); })}>{busy === 'test' ? <Loader2 size={17} className="animate-spin" aria-hidden="true" /> : <Send size={17} aria-hidden="true" />}Testar sem venda real</button>
        <button type="button" className="utmify-btn utmify-btn-outline" disabled={!!busy} onClick={() => void run('resync', async () => { const response = await resync({ data: { store_id: storeId } }); toast.success(`${response.count} pedido(s) reenviado(s).`); await logs.refetch(); })}>{busy === 'resync' ? <Loader2 size={17} className="animate-spin" aria-hidden="true" /> : <RefreshCw size={17} aria-hidden="true" />}Reenviar pendentes (7 dias)</button>
      </footer>
    </>}
  </section>;
}
