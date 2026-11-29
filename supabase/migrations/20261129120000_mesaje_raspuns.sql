-- Mesaje in clasa: raspuns la un mesaj (Reply din meniul mesajului).
-- Un raspuns tine minte mesajul la care raspunde (reply_to) si o copie scurta a lui (autor si fragment), ca sa se citeasca
-- bine si dupa ce originalul este sters (reply_to devine null, copia ramane).
-- Fara aceasta migrare mesajele merg ca pana acum, doar ca un raspuns nu se leaga de original.
-- Nu schimba nicio politica: cine putea scrie un mesaj poate scrie si un raspuns, doar pentru clasa lui.

alter table public.class_posts add column if not exists reply_to      uuid references public.class_posts(id) on delete set null;
alter table public.class_posts add column if not exists reply_author  text;
alter table public.class_posts add column if not exists reply_snippet text;

create index if not exists class_posts_reply_to_idx on public.class_posts(reply_to) where reply_to is not null;
