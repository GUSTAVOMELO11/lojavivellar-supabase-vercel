// @vitest-environment node
import { beforeEach, expect, it, vi } from 'vitest';
import { requestHandler } from '@tanstack/react-start/server';
const mocks=vi.hoisted(()=>({sync:vi.fn()}));
vi.mock('./magnus.server',()=>({syncMagnusOrder:mocks.sync}));
import { finishMagnusDelivery } from './magnus-delivery.server';
const gate=()=>{let release!:()=>void;const promise=new Promise<void>(resolve=>{release=resolve});return{promise,release}};
const handle=(request:Request)=>Promise.resolve(requestHandler(async()=>new Response(await finishMagnusDelivery('fixture-order')))(request,undefined));
beforeEach(()=>{mocks.sync.mockReset().mockResolvedValue({ok:true,message:'Sent'});});
it('can respond while a slow Magnus request remains retained by the actual request lifetime',async()=>{
 const hold=gate(),tasks:Promise<unknown>[]=[];mocks.sync.mockImplementation(()=>hold.promise);
 const request=Object.assign(new Request('https://store.test/status'),{waitUntil:(p:Promise<unknown>)=>tasks.push(p)});
 expect(await(await handle(request)).text()).toBe('background');expect(tasks).toHaveLength(1);expect(mocks.sync).toHaveBeenCalledWith('fixture-order');hold.release();await tasks[0];expect(mocks.sync).toHaveBeenCalledTimes(1);
});
it('waits for delivery if the runtime has no lifetime extension',async()=>{
 const hold=gate(),returned=vi.fn();mocks.sync.mockImplementation(()=>hold.promise);
 const result=handle(new Request('https://store.test/status')).then(returned);await vi.waitFor(()=>expect(mocks.sync).toHaveBeenCalled());expect(returned).not.toHaveBeenCalled();hold.release();await result;expect(await returned.mock.calls[0]![0].text()).toBe('inline');
});
it('does not start a second task if registering the first task fails',async()=>{
 const request=Object.assign(new Request('https://store.test/status'),{waitUntil:()=>{throw Error('fixture-runtime-unavailable')}});
 expect(await(await handle(request)).text()).toBe('inline');expect(mocks.sync).toHaveBeenCalledTimes(1);
});
it('a delivery failure cannot invalidate an already confirmed payment response',async()=>{
 mocks.sync.mockRejectedValue(new Error('fixture-failure'));const tasks:Promise<unknown>[]=[];const request=Object.assign(new Request('https://store.test/status'),{waitUntil:(p:Promise<unknown>)=>tasks.push(p)});
 expect(await(await handle(request)).text()).toBe('background');await expect(tasks[0]).resolves.toBeUndefined();
});
