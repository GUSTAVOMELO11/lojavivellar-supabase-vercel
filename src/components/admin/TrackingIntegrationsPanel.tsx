import { DialogTracking } from "./DialogTracking";
import { useEffect, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { useQuery } from '@tanstack/react-query';
import { ExternalLink, Loader2, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getStoreMagnus, saveStoreMagnus, testStoreMagnus } from '@/lib/magnus.functions';
import { listTrackingIntegrations } from '@/lib/tracking.functions';
import { MAGNUS_API_ENDPOINT, MAGNUS_DOCUMENTATION_URL } from '@/lib/magnus-config';

/** Remount drafts on store changes, including callers outside the theme editor. */
export function TrackingIntegrationsPanel({ storeId }: { storeId: string }) {
  return <TrackingSettings key={storeId} storeId={storeId} />;
}

function TrackingSettings({ storeId }: { storeId: string }) {
  const get = useServerFn(getStoreMagnus), save = useServerFn(saveStoreMagnus), test = useServerFn(testStoreMagnus), list = useServerFn(listTrackingIntegrations);
  const settings = useQuery({ queryKey: ['magnus-settings', storeId], queryFn: () => get({ data: { store_id: storeId } }) });
  const history = useQuery({ queryKey: ['tracking-integrations', storeId], queryFn: () => list({ data: { store_id: storeId } }) });
  const [enabled, setEnabled] = useState(false), [token, setToken] = useState(''), [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState<'save' | 'test' | null>(null), [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  useEffect(() => { if (settings.data && !dirty) setEnabled(settings.data.enabled); }, [settings.data, dirty]);
  if (settings.isPending) return <div className="grid h-full place-items-center"><Loader2 className="animate-spin" aria-label="Carregando integrações" /></div>;
  if (settings.isError) return <div role="alert" className="mx-auto max-w-2xl p-6"><p>Não foi possível carregar a integração.</p><Button className="mt-3" onClick={() => void settings.refetch()}>Tentar novamente</Button></div>;
  const saved = settings.data, providers = history.data?.ok ? history.data.providers : [], magnus = providers.find(p => p.provider === 'magnus');
  const edit = (fn: () => void) => { fn(); setDirty(true); setNotice(null); };
  const run = async (action: 'save' | 'test') => {
    if (busy) return;
    setBusy(action); setNotice(null);
    try {
      if (action === 'test') {
        const result = await test({ data: { store_id: storeId } });
        setNotice({ ok: result.ok, text: result.message });
      } else {
        const result = await save({ data: { store_id: storeId, enabled, api_token: token } });
        if (!result.ok) setNotice({ ok: false, text: result.error });
        else { await settings.refetch(); setToken(''); setDirty(false); setNotice({ ok: true, text: 'Integração salva.' }); }
      }
    } catch { setNotice({ ok: false, text: 'Não foi possível concluir. Confira seu acesso e tente novamente.' }); }
    finally { setBusy(null); }
  };
  return <div className="mx-auto w-full max-w-2xl p-4 lg:p-8">
    <h2 className="flex items-center gap-2 text-base font-semibold text-foreground"><Truck size={18} /> Integrações de rastreamento</h2>
    <p className="mt-1 text-xs text-muted-foreground">Envio de pedidos e geração de códigos de rastreio para esta loja.</p>
    <DialogTracking storeId={storeId} />
    <section aria-label="Magnus Frete" className="mt-4 space-y-4 rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-3"><h3 className="font-semibold">Magnus Frete</h3><span className="rounded-full bg-muted px-2.5 py-1 text-xs">{saved?.enabled && saved.token_configured ? 'Ativa' : 'Desativada'}</span></div>
      <p className="text-xs leading-relaxed text-muted-foreground">Após a confirmação do pagamento, os dados de cliente, entrega e produtos são enviados à Magnus. O código gerado fica salvo no pedido. Os avisos aos clientes seguem as automações configuradas no painel Magnus.</p>
      <div><label htmlFor="magnus-endpoint" className="text-xs font-medium">Endereço da API</label><input id="magnus-endpoint" readOnly value={MAGNUS_API_ENDPOINT} className="mt-1 w-full rounded-md border border-input bg-muted px-3 py-2 text-xs" /></div>
      <div><label htmlFor="magnus-token" className="text-xs font-medium">Token da Magnus</label><input id="magnus-token" type="password" autoComplete="new-password" spellCheck={false} disabled={!!busy} maxLength={300} value={token} onChange={e => edit(() => setToken(e.target.value))} placeholder={saved?.token_configured ? 'Token salvo — deixe vazio para manter' : 'Cole o token de Integrações → API Externa'} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" /><p className="mt-1 text-xs text-muted-foreground">{saved?.token_configured ? 'Token protegido no servidor. O campo vazio mantém a credencial atual.' : 'O token será protegido no servidor e não aparecerá nas páginas da loja.'}</p></div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" disabled={!!busy} checked={enabled} onChange={e => edit(() => setEnabled(e.target.checked))} /> Enviar novos pedidos pagos automaticamente</label>
      <p className="text-xs text-muted-foreground">O histórico anterior à ativação não é enviado automaticamente.</p>
      <div className="flex flex-wrap items-center gap-2"><Button disabled={!!busy} onClick={() => void run('save')}>{busy === 'save' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Salvar integração</Button><Button variant="outline" disabled={!!busy} onClick={() => void run('test')}>{busy === 'test' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Verificar API</Button>{dirty && <span className="text-xs text-muted-foreground">Alteração não salva</span>}</div>
      {notice && <p role={notice.ok ? 'status' : 'alert'} className={`text-xs ${notice.ok ? 'text-emerald-700' : 'text-red-600'}`}>{notice.text}</p>}
      <div className="border-t border-border pt-3 text-xs text-muted-foreground">{history.isError ? 'Não foi possível carregar os registros de envio.' : magnus ? `${magnus.shipments} envio(s) registrado(s) nesta loja.` : 'Nenhum envio registrado ainda.'}</div>
      {magnus && <p className="text-xs text-muted-foreground">{magnus.sent} confirmado(s) · {magnus.failed} com falha · {magnus.uncertain} pendente(s) de confirmação. {magnus.failed || magnus.uncertain ? 'Confira os pedidos na Magnus antes de reenviar.' : ''}</p>}
      <Button variant="outline" size="sm" disabled={history.isFetching} onClick={() => void history.refetch()}>Atualizar registros</Button>
      <a href={MAGNUS_DOCUMENTATION_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs underline">Documentação Magnus <ExternalLink size={12} /></a>
    </section>
    {providers.filter(p => p.provider !== 'magnus').map(p => <div key={p.provider} className="mt-3 rounded-xl border border-border p-4 text-xs"><span className="font-semibold capitalize">{p.provider}</span> · {p.shipments} envio(s) registrado(s)</div>)}
  </div>;
}
