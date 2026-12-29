import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
const mocks=vi.hoisted(()=>({get:vi.fn(),save:vi.fn(),test:vi.fn(),list:vi.fn()}));
vi.mock("@/lib/dialog.functions",()=>({dialogSettings:async()=>({enabled:false,signed:false,configured:false,history:[]})}));
vi.mock('@tanstack/react-start',()=>({useServerFn:(fn:unknown)=>fn}));
vi.mock('@/lib/magnus.functions',()=>({getStoreMagnus:mocks.get,saveStoreMagnus:mocks.save,testStoreMagnus:mocks.test}));
vi.mock('@/lib/tracking.functions',()=>({listTrackingIntegrations:mocks.list}));
import { TrackingIntegrationsPanel } from './TrackingIntegrationsPanel';
let saved={enabled:false,token_configured:true,api_endpoint:'',activated_at:null as string|null};
beforeEach(()=>{vi.clearAllMocks();saved={enabled:false,token_configured:true,api_endpoint:'',activated_at:null};mocks.get.mockImplementation(async()=>({...saved}));mocks.save.mockImplementation(async({data})=>{saved={...saved,enabled:data.enabled};return{ok:true}});mocks.test.mockResolvedValue({ok:true,message:'API acessível. Este teste não valida o token.'});mocks.list.mockResolvedValue({ok:true,providers:[]})});
function mount(storeId='store-a'){const client=new QueryClient({defaultOptions:{queries:{retry:false}}});return{client,...render(<QueryClientProvider client={client}><TrackingIntegrationsPanel storeId={storeId}/></QueryClientProvider>)}}
describe('tracking integrations panel',()=>{
 it('shows Magnus before the first shipment without automatically saving, sending, or revealing a token',async()=>{
  mount();expect(await screen.findByText('Magnus Frete')).toBeInTheDocument();const input=screen.getByLabelText('Token da Magnus') as HTMLInputElement;expect(input.type).toBe('password');expect(input.value).toBe('');expect(screen.getByText('Nenhum envio registrado ainda.')).toBeInTheDocument();expect(mocks.save).not.toHaveBeenCalled();expect(mocks.test).not.toHaveBeenCalled();
 });
 it('saves only the current store after an explicit click and preserves an existing credential on blank input',async()=>{
  mount();await screen.findByText('Magnus Frete');fireEvent.click(screen.getByRole('checkbox'));fireEvent.click(screen.getByRole('button',{name:'Salvar integração'}));await screen.findByText('Integração salva.');expect(mocks.save).toHaveBeenCalledWith({data:{store_id:'store-a',enabled:true,api_token:''}});
 });
 it('never forwards the token when checking API reachability',async()=>{
  mount();await screen.findByText('Magnus Frete');fireEvent.change(screen.getByLabelText('Token da Magnus'),{target:{value:'private-draft-fixture'}});fireEvent.click(screen.getByRole('button',{name:'Verificar API'}));await screen.findByText('API acessível. Este teste não valida o token.');expect(mocks.test).toHaveBeenCalledWith({data:{store_id:'store-a'}});expect(mocks.save).not.toHaveBeenCalled();
 });
 it('does not discard a draft during a background refresh and clears it on store changes',async()=>{
  const view=mount();await screen.findByText('Magnus Frete');fireEvent.change(screen.getByLabelText('Token da Magnus'),{target:{value:'private-draft-fixture'}});await view.client.invalidateQueries({queryKey:['magnus-settings','store-a']});expect(screen.getByLabelText('Token da Magnus')).toHaveValue('private-draft-fixture');view.rerender(<QueryClientProvider client={view.client}><TrackingIntegrationsPanel storeId="store-b"/></QueryClientProvider>);await waitFor(()=>expect(screen.getByLabelText('Token da Magnus')).toHaveValue(''));expect(mocks.save).not.toHaveBeenCalled();
 });
});
