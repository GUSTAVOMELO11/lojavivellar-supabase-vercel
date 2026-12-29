create table public.dialog_settings (
 store_id uuid primary key references public.store_settings(id) on delete cascade,
 enabled boolean not null default false,
 webhook text not null,
 signing_key text,
 activated_at timestamptz not null default now()
);
create table public.dialog_jobs (
 order_id uuid primary key references public.orders(id) on delete cascade,
 store_id uuid not null references public.dialog_settings(store_id) on delete cascade,
 order_number text not null,
 state text not null default 'queued',
 attempts integer not null default 0,
 ticket uuid unique,
 due_at timestamptz not null default now(),
 created_at timestamptz not null default now(),
 http_status int
);
alter table public.dialog_settings enable row level security;
alter table public.dialog_jobs enable row level security;
revoke all on public.dialog_jobs, public.dialog_settings from public,anon,authenticated;
grant select,insert,update on public.dialog_settings, public.dialog_jobs to service_role;
create index dialog_history on public.dialog_jobs(store_id,created_at desc);

create function public.dispatch_dialog_jobs() returns void
language plpgsql set search_path = '' as $$
declare job record;
begin
 insert into public.dialog_jobs(order_id,store_id,order_number)
 select o.id,o.store_id,o.order_number from public.orders o
 join public.dialog_settings s on s.store_id=o.store_id
 where s.enabled and o.status='pago' and o.paid_at>=s.activated_at
 and not exists(select from public.dialog_jobs j where j.order_id=o.id)
 order by o.paid_at limit 100 on conflict do nothing;

 update public.dialog_jobs set state='uncertain'
 where state='sending' and due_at<now();
 for job in
   with due as (
    select j.order_id from public.dialog_jobs j
    join public.dialog_settings s using(store_id)
    join public.orders o on o.id=j.order_id and o.store_id=j.store_id
    where j.state in ('queued','retry') and j.due_at<=now()
      and s.enabled and o.status='pago' and o.paid_at>=s.activated_at
    order by j.due_at limit 10 for update of j skip locked
   )
   update public.dialog_jobs j set ticket=gen_random_uuid(),due_at=now()+interval '2 minutes'
   from due where j.order_id=due.order_id returning j.ticket
 loop
   perform net.http_post(url:='https://vivellar.vercel.app/api/public/dialog-dispatch',
    headers:=jsonb_build_object('Authorization','Bearer '||job.ticket::text),timeout_milliseconds:=25000);
 end loop;
end $$;
revoke all on function public.dispatch_dialog_jobs() from public,anon,authenticated;
select cron.schedule('vivellar-dialog-paid','* * * * *','select public.dispatch_dialog_jobs()');
