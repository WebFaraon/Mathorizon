-- ============================================================
-- Curăță registrul de TEST și testele de nivel, înainte de sincronizarea
-- registrelor reale.
--
-- CITEȘTE ÎNTÂI, apoi rulează în SQL Editor (Supabase), TOT fișierul odată.
-- Are trei părți: 1 = ce se va șterge, 2 = ștergerea (într-o tranzacție,
-- dacă ceva nu iese cum trebuie nu se schimbă nimic), 3 = verificarea.
--
-- Ce șterge:
--   * registrul „Copie a fișierului ...” (cel de test), cu cele 6 grupe, 7 elevi,
--     lecțiile, comenzile, istoricul de sincronizare și cererile de start;
--   * cele 6 clase create automat din grupele lui (cu tot ce atârnă de ele);
--   * TOATE testele de nivel: linkurile și rezultatele.
--
-- Ce NU atinge: registrul „ORIGINAL – NU ATINGE” (cel real, oprit), conturile,
-- exercițiile, progresul, legătura cu Telegram, cabinetele, setările.
--
-- Fișierul Google Sheets al copiei nu se șterge de aici: dacă mai vrei grupele
-- de test și acolo, ștergi filele de mână sau pui fișierul la gunoi (vezi
-- mesajul din conversație). Ordinea: întâi baza de date (acest script), apoi
-- fișierul, altfel sincronizarea ar mai da erori pe el.
--
-- Nu se poate anula.
-- ============================================================

-- ---------- 1. CE SE VA ȘTERGE (doar citire) ----------
select 'registre de șters (Copie...)' as ce, count(*) as nr from reg_workbooks where title ilike 'Copie a fi%'
union all select 'registre care rămân', count(*) from reg_workbooks where title not ilike 'Copie a fi%'
union all select 'grupe de șters', count(*) from reg_groups g join reg_workbooks w on w.id = g.workbook_id where w.title ilike 'Copie a fi%'
union all select 'elevi din registru de șters', count(*) from reg_students s join reg_groups g on g.id = s.group_id join reg_workbooks w on w.id = g.workbook_id where w.title ilike 'Copie a fi%'
union all select 'clase de șters', count(*) from classes c join reg_groups g on g.id = c.reg_group_id join reg_workbooks w on w.id = g.workbook_id where w.title ilike 'Copie a fi%'
union all select 'clase fără registru (rămân)', count(*) from classes where reg_group_id is null
union all select 'linkuri teste de nivel', count(*) from level_test_links
union all select 'rezultate teste de nivel', count(*) from level_tests;

-- ---------- 2. ȘTERGEREA ----------
begin;

-- Clasele întâi: legătura lor cu grupa (reg_group_id) s-ar pierde odată cu registrul.
delete from classes
where reg_group_id in (
  select g.id
  from reg_groups g
  join reg_workbooks w on w.id = g.workbook_id
  where w.title ilike 'Copie a fi%'
);

-- Registrul de test: grupele, elevii, lecțiile, comenzile, istoricul de
-- sincronizare, înlocuirile și cererile de start dispar în cascadă.
delete from reg_workbooks where title ilike 'Copie a fi%';

-- Testele de nivel: rezultatele întâi, apoi linkurile.
delete from level_tests;
delete from level_test_links;

-- Plasă de siguranță: dacă ceva nu e cum trebuie, anulează tot.
do $$
begin
  if exists (select 1 from reg_workbooks where title ilike 'Copie a fi%') then
    raise exception 'Registrul de test nu s-a șters, anulez.';
  end if;
  if (select count(*) from reg_workbooks) <> 1 then
    raise exception 'Trebuie să rămână exact un registru (cel real), anulez.';
  end if;
  if exists (select 1 from reg_groups g where not exists (select 1 from reg_workbooks w where w.id = g.workbook_id)) then
    raise exception 'Grupe fără registru, anulez.';
  end if;
  if exists (select 1 from classes where reg_group_id is not null and not exists (select 1 from reg_groups g where g.id = classes.reg_group_id)) then
    raise exception 'Clase rămase fără grupă, anulez.';
  end if;
end $$;

commit;

-- ---------- 3. VERIFICARE (registre = 1, restul 0) ----------
select 'registre (rămâne cel real)' as tabel, count(*) as ramase from reg_workbooks
union all select 'grupe',               count(*) from reg_groups
union all select 'elevi din registre',  count(*) from reg_students
union all select 'lecții din registre', count(*) from reg_lessons
union all select 'comenzi',             count(*) from reg_commands
union all select 'înlocuiri',           count(*) from reg_replacements
union all select 'cereri de start',     count(*) from group_start_requests
union all select 'clase',               count(*) from classes
union all select 'linkuri teste de nivel', count(*) from level_test_links
union all select 'rezultate teste de nivel', count(*) from level_tests;
