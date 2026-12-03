-- Clasă de probă pentru a filma sau încerca tabla live, fără registru.
-- O rulezi în SQL Editor (Supabase). Face o clasă „Demo tablă” pentru contul
-- de profesor bivoldragos7@gmail.com și îl pune pe bivoldragos8@gmail.com ca elev.
-- Nu ține de niciun registru, deci sincronizarea nu o atinge.
--
-- Când ai terminat, o ștergi cu a doua parte (la fel dispar și tablele din ea).

-- ---------- 1. CREEAZĂ CLASA ----------
with prof as (
  select p.user_id, coalesce(p.official_name, p.real_name, 'Profesor') as nume
  from user_profiles p join auth.users u on u.id = p.user_id
  where u.email = 'bivoldragos7@gmail.com'
), c as (
  insert into classes (name, teacher_id, teacher_name, invite_code, school_grade, math_level, lesson_type)
  select 'Demo tablă', user_id, nume, 'DEMO' || upper(substr(md5(random()::text), 1, 2)), 'XII', null, 'online'
  from prof
  returning id
)
insert into class_members (class_id, student_id, student_name)
select c.id, p.user_id, coalesce(p.real_name, 'Elev de probă')
from c, user_profiles p join auth.users u on u.id = p.user_id
where u.email = 'bivoldragos8@gmail.com';

-- verificare: trebuie să arate o clasă cu un membru
select c.name, c.invite_code, (select count(*) from class_members m where m.class_id = c.id) as membri
from classes c where c.name = 'Demo tablă';

-- ---------- 2. ȘTERGE-O (când ai terminat; rulezi doar această linie) ----------
-- delete from classes where name = 'Demo tablă' and reg_group_id is null;
