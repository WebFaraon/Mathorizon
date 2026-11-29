-- Cererea de start ("Confirmi startul grupei?") se creeaza doar cand o grupa EXISTENTA trece in Startează.
-- Inainte se crea si la prima citire a unui registru (INSERT) pentru fiecare grupa care era deja Startează: la un registru real cu zeci de grupe pornite,
-- profesorul ar fi primit la prima citire cate o intrebare pentru fiecare grupa, iar pagina Starturi s-ar fi umplut cu grupe vechi.
-- Cererile deja create nu se ating.

create or replace function public.reg_start_request_trg() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  begin
    if lower(coalesce(new.state, '')) in ('startează', 'starteaza')
       and lower(coalesce(old.state, '')) not in ('startează', 'starteaza') then
      insert into public.group_start_requests (group_id, workbook_id, sheet_id, tab, subject, grade, schedule, format_size)
      values (new.id, new.workbook_id, new.sheet_id, new.tab, new.subject, new.grade, coalesce(new.schedule, '[]'::jsonb), new.format_size)
      on conflict do nothing;
    end if;
  exception when others then
    raise warning 'reg_start_request_trg %: %', new.id, sqlerrm;       -- niciodata nu opreste sincronizarea
  end;
  return new;
end $$;

drop trigger if exists reg_groups_start_request on public.reg_groups;
create trigger reg_groups_start_request after update of state on public.reg_groups
  for each row execute function public.reg_start_request_trg();

-- Verificare (trebuie sa dea zero randuri): functia de trigger nu are drepturi pentru anon sau authenticated.
-- select grantee, routine_name from information_schema.routine_privileges
--  where routine_schema = 'public' and routine_name = 'reg_start_request_trg' and grantee in ('anon', 'authenticated');
