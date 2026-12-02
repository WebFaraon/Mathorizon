-- Realizările: un nivel luat nu se mai pierde.
-- Cifra din care se calculează nivelul (serie, lecții, teme, mesaje ...) poate scădea (seria se întrerupe, o temă se șterge,
-- browserul se golește). Aici se ține cea mai mare cifră avută vreodată, pe cont, ca nivelul să se calculeze din ea.
-- Citirea e doar a contului propriu; scrierea trece prin funcție (nu crește decât, niciodată nu scade).

create table if not exists public.user_achievement_best (
  user_id uuid not null references auth.users (id) on delete cascade,
  stat text not null,
  best numeric not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, stat)
);

alter table public.user_achievement_best enable row level security;
revoke all on public.user_achievement_best from anon, authenticated;
grant select on public.user_achievement_best to authenticated;

drop policy if exists "uab_select_own" on public.user_achievement_best;
create policy "uab_select_own" on public.user_achievement_best
  for select to authenticated using (user_id = auth.uid());

create or replace function public.report_achievement_best(p jsonb)
returns void
language plpgsql security definer set search_path = public, pg_temp
as $$
declare
  k text; v numeric;
  allowed constant text[] := array['streak','solved','lessons','perfect','night','early','sims','grade','homework','hw','boards','students','msgs','ex'];
begin
  if auth.uid() is null then raise exception 'not allowed'; end if;
  if p is null or jsonb_typeof(p) <> 'object' then return; end if;
  for k in select jsonb_object_keys(p) loop
    continue when not (k = any (allowed));
    continue when (p ->> k) !~ '^[0-9]+(\.[0-9]+)?$';
    v := (p ->> k)::numeric;
    v := least(v, case when k = 'grade' then 10 else 100000 end);
    continue when v <= 0;
    insert into public.user_achievement_best (user_id, stat, best) values (auth.uid(), k, v)
    on conflict (user_id, stat) do update
      set best = excluded.best, updated_at = now()
      where excluded.best > public.user_achievement_best.best;
  end loop;
end $$;

revoke all on function public.report_achievement_best(jsonb) from public, anon;
grant execute on function public.report_achievement_best(jsonb) to authenticated;

-- verificare (anon nu trebuie să apară nicăieri, nici pe tabel, nici pe funcție; ambele interogări trebuie să dea zero rânduri):
--   select grantee, privilege_type from information_schema.role_table_grants
--    where table_schema = 'public' and table_name = 'user_achievement_best' and grantee in ('anon', 'public');
--   select grantee from information_schema.routine_privileges
--    where routine_schema = 'public' and routine_name = 'report_achievement_best' and grantee in ('anon', 'public');
