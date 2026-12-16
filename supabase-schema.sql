create extension if not exists pgcrypto;
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  report jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists reports_created_at_idx on public.reports(created_at desc);
create table if not exists public.leads (
  id bigint generated always as identity primary key,
  email text not null,
  company text,
  role text,
  "spendBand" text,
  "priceAlert" boolean not null default false,
  "reportId" uuid not null references public.reports(id) on delete cascade,
  created_at timestamptz not null default now()
);
create index if not exists leads_report_id_idx on public.leads("reportId");
create table if not exists public.request_limits (
  key text primary key,
  window_started_at timestamptz not null,
  hits integer not null default 0
);
create table if not exists public.ai_daily_budget (
  day date primary key default current_date,
  reserved_usd numeric(12,4) not null default 0
);
create or replace function public.meterline_rate_limit(p_key text,p_limit integer,p_window_seconds integer)
returns boolean language plpgsql security definer set search_path=public as $$
declare allowed boolean;
begin
 insert into request_limits(key,window_started_at,hits) values(p_key,now(),1)
 on conflict(key) do update set
  hits=case when request_limits.window_started_at + make_interval(secs=>p_window_seconds) <= now() then 1 else request_limits.hits+1 end,
  window_started_at=case when request_limits.window_started_at + make_interval(secs=>p_window_seconds) <= now() then now() else request_limits.window_started_at end;
 select hits <= p_limit into allowed from request_limits where key=p_key;
 return allowed;
end; $$;
create or replace function public.meterline_reserve_ai_budget(p_amount numeric,p_daily_cap numeric)
returns boolean language plpgsql security definer set search_path=public as $$
declare affected integer;
begin
 insert into ai_daily_budget(day,reserved_usd) values(current_date,0) on conflict(day) do nothing;
 update ai_daily_budget set reserved_usd=reserved_usd+p_amount where day=current_date and reserved_usd+p_amount<=p_daily_cap;
 get diagnostics affected = row_count;
 return affected=1;
end; $$;
revoke all on function public.meterline_rate_limit(text,integer,integer) from public, anon, authenticated;
revoke all on function public.meterline_reserve_ai_budget(numeric,numeric) from public, anon, authenticated;
grant execute on function public.meterline_rate_limit(text,integer,integer) to service_role;
grant execute on function public.meterline_reserve_ai_budget(numeric,numeric) to service_role;
alter table public.reports enable row level security;
alter table public.leads enable row level security;
alter table public.request_limits enable row level security;
alter table public.ai_daily_budget enable row level security;
