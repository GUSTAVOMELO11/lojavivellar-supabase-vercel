import { beforeEach, describe, expect, it, vi } from 'vitest';
const state=vi.hoisted(()=>({admin:true,row:null as any,readError:false,writeError:false,upserts:[] as any[],filters:[] as any[],tables:[] as string[],verify:vi.fn()}));
vi.mock('./admin-auth-middleware',()=>({requireAdminAuth:{guard:'verified-admin-mfa'}}));
vi.mock('./magnus.server',()=>({verifyMagnusConnection:state.verify}));
vi.mock('@tanstack/react-start',()=>({createServerFn:()=>{
 let parse:(v:unknown)=>unknown=v=>v,guarded=false;
 const builder={middleware:(guards:any[])=>{guarded=guards.some(g=>g.guard==='verified-admin-mfa');return builder},inputValidator:(fn:any)=>{parse=fn;return builder},handler:(handler:any)=>Object.assign(async(args:any)=>handler({data:parse(args.data),context:{userId:'admin',supabase:{rpc:async()=>({data:state.admin,error:null}),from:(table:string)=>{
 state.tables.push(table);const q={select:()=>q,eq:(field:string,value:string)=>{state.filters.push([field,value]);return q},maybeSingle:async()=>({data:state.row,error:state.readError?{}:null}),upsert:async(values:any)=>{state.upserts.push(values);return{error:state.writeError?{}:null}}};return q;
 }}}}),{guarded})};return builder;
}}));
import {getStoreMagnus,saveStoreMagnus,testStoreMagnus} from './magnus.functions';
import {MAGNUS_API_ENDPOINT} from './magnus-config';
const id='55c8c869-b2dd-4320-b9c7-89640f5ff8e1';
beforeEach(()=>{state.admin=true;state.row=null;state.readError=false;state.writeError=false;state.upserts=[];state.filters=[];state.tables=[];vi.clearAllMocks();state.verify.mockResolvedValue({ok:true,message:'API acessível; token não verificado.'})});
describe('store-scoped Magnus administration',()=>{
 it('keeps all operations behind the existing MFA/admin middleware and rejects invalid stores',async()=>{
  for(const fn of [getStoreMagnus,saveStoreMagnus,testStoreMagnus])expect((fn as any).guarded).toBe(true);
  await expect(getStoreMagnus({data:{store_id:'invalid'}})).rejects.toThrow();expect(state.tables).toEqual([]);
  state.admin=false;await expect(getStoreMagnus({data:{store_id:id}})).rejects.toThrow();expect(state.tables).toEqual([]);
 });
 it('returns credential presence without returning the private token',async()=>{
  state.row={enabled:true,api_token:'private-fixture',api_endpoint:MAGNUS_API_ENDPOINT,activated_at:'2026-12-09T00:00:00Z'};
  const result=await getStoreMagnus({data:{store_id:id}});expect(result).toMatchObject({enabled:true,token_configured:true});expect(JSON.stringify(result)).not.toContain('private-fixture');expect(state.filters).toContainEqual(['store_id',id]);
 });
 it('preserves a saved token on blank input and does not reset the activation cutoff on save',async()=>{
  state.row={enabled:true,api_token:'private-fixture',activated_at:'2026-12-01T00:00:00Z'};
  expect((await saveStoreMagnus({data:{store_id:id,enabled:true,api_token:''}})).ok).toBe(true);
  expect(state.upserts[0]).toMatchObject({store_id:id,api_token:'private-fixture',api_endpoint:MAGNUS_API_ENDPOINT,activated_at:'2026-12-01T00:00:00Z'});
 });
 it('sets a cutoff for a new connection and cannot activate without a credential',async()=>{
  expect((await saveStoreMagnus({data:{store_id:id,enabled:true,api_token:''}})).ok).toBe(false);expect(state.upserts).toEqual([]);
  expect((await saveStoreMagnus({data:{store_id:id,enabled:true,api_token:'new-fixture'}})).ok).toBe(true);expect(state.upserts[0].activated_at).toBeTruthy();expect(state.upserts[0].store_id).toBe(id);
 });
 it('does not overwrite credentials when reading the current configuration fails',async()=>{
  state.readError=true;expect((await saveStoreMagnus({data:{store_id:id,enabled:false,api_token:''}})).ok).toBe(false);expect(state.upserts).toEqual([]);
 });
 it('checks only API availability without reading orders, credentials, or creating a shipment',async()=>{
  expect((await testStoreMagnus({data:{store_id:id}})).ok).toBe(true);expect(state.verify).toHaveBeenCalledWith();expect(state.tables).toEqual([]);expect(state.upserts).toEqual([]);
 });
});
