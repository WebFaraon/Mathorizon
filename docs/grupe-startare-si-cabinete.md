# Startarea grupelor, cabinetul opțional și programul lecțiilor (cerut de fondator, 2026-10-15)

Regulile de mai jos sunt implementate în consolă (`js/admin/views/inscriere.js`, `repartizare.js`) și în sincronizare (`supabase/functions/_shared/registru/start-rule.mjs`).

## 1. Statutul „Startează”
Fluxul unei grupe: **Se completează → Startează → Activ**.
- **Se completează:** se așteaptă elevii la înscriere.
- **Startează:** grupa are destui elevi; lecția următoare profesorul se prezintă și elevii vin la **lecția de probă**. Dacă elevii continuă, rămân în grupă cu statutul **Activ**.
- Trecerea din „Se completează” în „Startează” se face **automat**, fără ca cineva să o schimbe: la fiecare citire a unui registru, `registru-sync` (`syncWorkbook` / `syncGroup`) verifică fiecare grupă „Se completează” cu `startCheck`; dacă are destui elevi înscriși, pune în coadă o comandă `SET_GROUP` (`state: Startează`, `expect.state: Se completează`) și cheamă `registru-apply`. Se scrie în celula `A3` a filei din registru, deci și platforma o vede la următoarea citire.
- Id-ul comenzii e făcut din registru, filă și numărul de elevi: aceeași situație nu se pune în coadă de două ori, iar o grupă pusă la loc de o persoană nu e pornită din nou până nu se mai înscrie un elev. Dacă între timp cineva a schimbat starea în registru, comanda e refuzată (conflict), nu suprascrie.
- „Startează” e în toate filtrele și paginile (Orar, Repartizare, Elevi, Analitică, Înscriere, Transfer, Acasă): culoare albastră, sursa unică e `D.GROUP_STATUS` (`mock-data.js`) și `groupStatus` (`registry-dataset.js`). Grupele „Startează” rămân în lista de înscriere (au locuri libere) cu insigna „Startează”.

**Criteriul (acum doar numărul de elevi înscriși: Activ, Oră de probă, Oră de probă confirmată; Inactiv, Transferat și Înlocuire nu contează):**

| Format grupă | Elevi minim ca să pornească |
| --- | --- |
| 6 elevi | 4 (regula fondatorului) |
| 3 elevi | 2 (regula fondatorului) |
| 2 elevi | 2 |
| 4 elevi | 3 |
| 5 elevi | 4 |
| 8 elevi | 6 |
| 10 elevi | 6 |
| Individual (1 elev) | fără regulă: nu are oră de probă |

Valorile pentru formatele de 2, 4, 5, 8 și 10 elevi sunt deduse (două treimi, minimul garantat din tabelul de plată): **de confirmat cu fondatorul.** Se schimbă într-un singur loc, `START_MIN` din `start-rule.mjs`.

**Lecția individuală** nu are oră de probă: decontarea începe de la prima lecție. La înscriere elevul intră cu statutul **Activ** și o grupă individuală nouă se creează direct **Activă** (nu „Se completează”).

## 2. Înscriere: nivelul și cele patru câmpuri obligatorii
- „Informații generale” (Materia, Clasa, Formatul, Nivelul) sunt **toate obligatorii**: până nu sunt completate nu apare nicio grupă. Profilul (doar la liceu) rămâne obligatoriu pentru lista exactă, ca înainte.
- **Nivelul se alege multiplu** (de exemplu 5-6 și 6-7): lista arată doar grupele acestor niveluri. „Informații suplimentare” (zile, ore, mărimea grupei, profesor) rămân preferințe ale părintelui.
- La o grupă nouă, dacă sunt alese mai multe niveluri, managerul alege nivelul grupei noi (un grup are un singur nivel).

## 3. Grupă nouă: cabinetul e opțional
- Managerul poate crea grupa **fără cabinet** (implicit). Lecția se creează în registrul profesorului, apare în Repartizare după programul ales, cu semnul **Fără cabinet**.
- În **Repartizare** orarul rămâne cel clasic. O grupă offline fără cabinet are pe blocul ei o **iconiță galbenă cu o ușă, care pulsează**, și un contur punctat; în vederea Cabinete grupele astea stau într-un rând propriu **„Fără cabinet”, primul din tablă**, iar în vederea Profesori sunt în rândul profesorului lor. Filtrul „Doar grupele fără cabinet” (coloana de filtre) lasă pe tablă doar blocurile astea.
- Directorul dă cabinetul **trăgând blocul pe un cabinet** (la aceeași oră) sau **apăsând pe bloc**, care deschide panoul cu lista cabinetelor (liber sau ocupat la ora grupei, prea mic) și orele libere.
- Verificarea se face pentru **toate zilele grupei**. Alegerea se scrie în registru (`SET_GROUP`, celulele `AC` ale orarului) și apare imediat în platformă ca ocupat, deci un alt cabinet nu se mai poate suprapune; un cabinet ocupat spune de cine.

## 4. Programul unei grupe noi
Regula: **ori două ore consecutive într-o zi, ori câte o oră în două zile diferite**.
- „O oră, în două zile”: se aleg exact două zile, la aceeași oră (în registru două rânduri de orar, câte unul pe zi; fila se numește, de exemplu, „Luni/Miercuri 17:00-18:00”).
- „Două ore, într-o zi”: o singură zi, două ore la rând (două rânduri pe aceeași zi; „Luni 17:00-19:00”).
- Butonul „Creează grupa” se activează abia când programul e complet; a treia zi aleasă o înlocuiește pe cea mai veche.
- Ora e aceeași în ambele zile: platforma tratează un orar cu ore diferite ca „neregulat” (nu se poate muta, nu se poate înlocui din consolă).

## 5. După aceste schimbări
Redeploy: `registru-sync` (regula de startare). Consola se publică singură. La prima citire a fiecărui registru, grupele „Se completează” care au deja destui elevi trec în „Startează” (o citire forțată a tuturor registrelor le prinde pe toate deodată).

## Grupele din registru devin clase pe platformă (2026-10-15)

Migrarea `supabase/migrations/20261015120000_registre_clase_automate.sql` leagă fiecare grupă din registru de o clasă din `classes` (`classes.reg_group_id`), pentru registrele care au un cont de profesor legat (`reg_workbooks.owner_user_id`, setat din Sincronizare).

- O grupă `Se completează`, `Startează` sau `Activ` primește o clasă cu cod de invitație propriu (generat o singură dată, nu se schimbă). `Inactiv` și `Înlocuire` nu primesc clasă; o clasă deja făcută rămâne cu elevii ei.
- Clasa urmărește grupa: nume (`Materie · Zi/Zi2 · Ora`), clasa elevilor, nivel, online/offline, locuri, program (cel mult două zile) și profesor se actualizează la fiecare scriere în `reg_groups`.
- Totul trece prin triggerele `reg_groups_class_sync` și `reg_workbooks_class_sync`, deci nu depinde de o redeployare: sincronizarea, grupa nouă din Înscriere (comanda NEW_GROUP) și SET_GROUP produc aceeași clasă. Un eșec în trigger doar dă avertisment, nu oprește sincronizarea.
- Tabul Clase al profesorului arată grupele ca blocuri mici; fiecare bloc deschide clasa (`class.html?id=`), cu Sumar, Mesaje, Teme, Simulări, Catalog. „Clase pe platformă" păstrează doar clasele făcute de mână (`reg_group_id` gol).
- Elevii din registru nu au conturi: intră în clasă cu codul. Legarea elevilor din registru de conturi nu e făcută.

## Alăturarea la o clasă prin cerere (2026-10-16)

Migrarea `supabase/migrations/20261016100000_cereri_alaturare_clase.sql` schimbă felul în care un elev intră într-o clasă (toate clasele, nu doar cele din registru):

- Elevul introduce codul în Clase și apasă „Trimite cererea" (`request_join_class`). Nu intră în clasă și nu are acces la nimic până acceptă profesorul. Un trigger pe `class_members` oprește orice inserare directă din client, indiferent de politicile RLS vechi.
- Profesorul vede cererile în Clase („Cereri de alăturare") și ca insignă pe tabul Clase din meniu (`js/join-badge.js`, încărcat de `js/nav-loader.js`). Acceptă sau respinge (`decide_join_request`). O cerere respinsă se poate retrimite după 24 de ore; elevul își poate retrage o cerere în așteptare.
- La acceptare, pentru o clasă făcută dintr-o grupă din registru, profesorul poate lega elevul de numele lui din registru (`class_members.reg_student_name`). Sugestia vine din asemănarea numelor, nelegată automat. Legarea se poate face și mai târziu, din coloana „Registru" din Sumar (`set_member_reg_link`).
- Un elev legat primește din registru, la fiecare sincronizare (`reg_class_sync_people`, apelată la sfârșitul `reg_apply_group`): statutul (Transferat sau Inactiv în registru = Inactiv în clasă) și prezențele (P și G = prezent; A, M și B = absent), scrise ca sesiuni și înregistrări în Catalog. Registrul e singura sursă: o prezență pusă de mână în Catalog pentru un elev legat se rescrie la următoarea sincronizare.
- Nu e făcută: mutarea automată a elevului în clasa altei grupe când e transferat în registru.

## Clasele vin doar din registru (2026-10-28)

Profesorul nu mai creează grupe: în Clase nu mai există „Creează clasă", „Clase pe platformă" și ștergerea unei clase. Grupa o face managerul sau adminul în consolă, ajunge în registrul profesorului, iar clasa o face baza de date (vezi secțiunea de mai sus). `supabase/migrations/20261028100000_clase_doar_din_registru.sql` oprește orice inserare în `classes` din client. Clasele făcute de mână înainte (fără `reg_group_id`) se șterg cu `supabase/manual/sterge-clasele-fara-registru.sql`, rulat pe rând de utilizator (stergerea cascadează mesaje, teme, simulări, catalog, membri).

## Audit al sincronizării (2026-10-28)

- **Catalogul** are doar notele (teme și simulări). Prezența, tema lecției și data lectiei se țin în registru; din client nu se mai poate scrie în `class_sessions` și `attendance_records` (migrarea `20261028120000_audit_sincronizare.sql`).
- **Sumar** (clasă din grupă de registru): lista elevilor vine din registru (`js/class-registry-view.js`): statut, manager, de când e în grupă (prima lecție cu notă), când a plecat (ultima lecție, pentru Transferat sau Inactiv), cont legat sau nu. Cifrele (elevi, prezență medie, elevi pe oră, lecții ținute) sunt din registru. Conturile nelegate de un elev din registru apar separat, cu alegerea numelui. Manager și statut nu se mai editează în platformă.
- **Reîmprospătare:** Sumar verifică ștampila ultimei sincronizări a grupei la 30 s, Clase la 45 s, și se redesenează doar dacă s-a schimbat. Cererile de alăturare vin în timp real (`class_join_requests` în publicația realtime) și actualizează insigna și lista.
- **Legătura elev-cont** stă în `class_member_links` (vizibil doar profesorului clasei), nu în `class_members`.
- **Coduri ghicite:** 10 coduri greșite în 15 minute blochează încercările (tabelul `class_join_attempts`).
- **Sincronizarea:** o rulare deschisă și neînchisă (funcția oprită la mijloc) este marcată `failed` de următoarea rulare (`registru-sync`, necesită redeploy).
- Diagnostic de acces (politicile RLS vechi nu sunt în migrări): `supabase/manual/diagnostic-scurgeri.sql`.

## Linkul Google Meet al profesorului (2026-10-29)

Lecțiile din primele luni sunt online. Fiecare profesor are un link Meet propriu, același la toate lecțiile (creat din Meet cu „întâlnire pentru mai târziu").

- **Sursa:** registrul profesorului, fila Disponibilitate, caseta D16:H16 de lângă „Link Google Meet" (A16:C16). Sincronizarea o citește la fiecare modificare, ca restul registrului (`parse.mjs` → `teacher_data.meet`). Se acceptă doar adrese `meet.google.com` (cod `abc-defg-hij`, `/lookup/...` sau poreclă); adresa `meet.google.com/new`, alt domeniu sau text se resping și apar în consolă ca „Meet: link invalid / lipsește" (`supabase/functions/_shared/registru/meet.mjs`, `npm run check:meet`).
- **Cine îl vede:** funcția `class_meet_link` (migrarea `20261029100000_link_meet_in_clasa.sql`). Profesorul clasei și adminul oricând. Un elev **activ** al clasei doar de la 10 minute înainte de lecție până cu 10 minute înainte de sfârșitul ei, după programul grupei din registru, în ora Chișinăului. În afara ferestrei primește doar „se deschide la…". Un elev inactiv, în așteptare sau străin nu primește nimic. Ora e a serverului.
- **În aplicație:** butonul „Intră la lecție" în antetul clasei (`js/class-page.js`), care se reactivează singur când se deschide sau se închide fereastra. Profesorul vede „Deschide sala Meet" și un avertisment dacă linkul lipsește.
- **Invitația elevului:** în consolă, în Înscriere (după înscrierea într-o grupă) și în panoul grupei din Repartizare, managerul vede codul clasei și copiază mesajul gata de trimis. Mesajul conține un link `…/classes.html?cod=ABC123`: elevul se loghează sau își face cont, ajunge în Clase cu codul completat și apasă „Trimite cererea". Cererea o acceptă profesorul.
- **Limite:** pentru lecțiile ținute de un înlocuitor se folosește linkul profesorului grupei. Conturile Gmail personale au limită de 60 de minute la ședințele cu mai mult de 2 participanți (de verificat în Meet).
- **Doar grupele Online** au sala Meet (formatul din celula C1 a filei grupei). La o grupă Offline sau fără format citit, butonul nu apare nici pentru profesor, nici pentru elevi, iar invitația din consolă nu pomenește Meet (`20261029110000_meet_doar_online.sql`).

## Mutarea orei unei lecții online (2026-11-02)

Programul de bază al grupei rămâne în registru. Pentru o recuperare, o lecție în plus sau o zi schimbată, profesorul folosește butonul „Modifică lecțiile" din antetul clasei, la grupele Online și la cele Offline. Migrările `20261102100000_mutare_ore_lectii.sql` și `20261103100000_mutare_ore_si_offline.sql` (a doua scoate cerința „doar online”).

- **Trei feluri de schimbare, pe o singură lecție:** mutată (altă zi sau oră, o singură dată), în plus (peste program), anulată. Orarul pe termen lung se schimbă tot în registru. Se poate reveni oricând la ora obișnuită, șterge o lecție în plus sau restabili una anulată.
- **Cine:** profesorul grupei, direct, fără aprobare (adminul și managerul activ pot face la fel prin aceleași funcții). Elevii doar văd.
- **Limite (decise cu fondatorul):** doar în viitor, cu cel puțin o oră înainte; și lecția care se mută sau se anulează trebuie să înceapă peste cel puțin o oră; cel mult 90 de zile în față (peste 14 zile apare un avertisment); fără suprapunere cu altă lecție a grupei; durata 1 până la 3 ore.
- **Elevii:** fereastra Meet urmează schimbarea (se deschide la noua oră, cu 10 minute înainte; în ziua veche nu se mai deschide; o lecție anulată nu deschide nimic). Schimbarea apare în antetul clasei (următoarele 14 zile), ca mesaj în clasă și ca notificare push (tipul `message` din `send-class-push`, nu cere redeploy).
- **Datele:** tabelul `class_lesson_changes` (doar excepțiile, scrise prin `class_lesson_set` / `class_lesson_remove`; citirea o au profesorul, personalul și elevii activi). `class_lessons` pune programul din registru și excepțiile la un loc; `class_meet_at` citește de acolo. Orele sunt ora de perete a Chișinăului.
- **Grupele Offline:** aceeași fereastră și aceleași reguli, dar fără sala Meet. Platforma nu verifică dacă cabinetul e liber la noua oră (lecția rămâne în același cabinet); profesorul vede un avertisment în fereastră. Elevii văd schimbările în antet.
- **Nu face:** nu scrie nimic în registru (prezența, tema și data lecției rămân doar acolo) și nu schimbă ce vede botul de Telegram la /azi și /maine (citește tot din registru).

## Managerii află de schimbările de lecții (2026-11-04)

Orice anulare, mutare, lecție în plus sau revenire la program (profesorul desface o schimbare) intră într-un jurnal și apare în consolă, pagina **Schimbări**, cu o insignă cu numărul celor nevăzute în meniu.

- **Cine primește (decis cu fondatorul):** adminul vede toate. Un manager vede schimbările grupelor în care are elevi înscriși (managerul scris în registru la elev, comparat după numele oficial; statuturile care contează: Activ, Oră de probă, Probă confirmată, Instabil, Înlocuire). O grupă de 6 elevi cu 6 manageri diferiți ajunge la toți 6; o grupă cu un singur manager ajunge la el. Fiecare are propriul „Am văzut”.
- **Doar anunț:** nu există aprobare. Profesorul se înțelege cu elevii, managerii sunt informați.
- **Motivul:** se cere doar la anulare (în fereastra „Modifică lecțiile”, câmp obligatoriu, cel puțin 3 litere, vizibil managerilor, nu elevilor). La mutare și la lecție în plus nu se cere.
- **Urgent:** o schimbare nevăzută care atinge o lecție din următoarele 24 de ore are o etichetă roșie și urcă prima în listă.
- **Elevii** primeau deja mesaj în „Mesaje” și notificare push la orice schimbare; nu s-a schimbat nimic acolo.
- **Datele:** migrarea `20261104100000_schimbari_lectii_manageri.sql` (tabelele `lesson_change_events` și `lesson_change_seen`, funcțiile `lesson_changes_feed` / `lesson_changes_unseen` / `lesson_changes_mark`; `class_lesson_set` primește `p_reason`, iar `class_lesson_remove` scrie și el în jurnal). Jurnalul se completează în aceleași funcții prin care se face schimbarea, deci nu se poate ocoli. Insigna se reîmprospătează la 60 de secunde (fără Realtime).
- **Încă nu:** mesaj pe Telegram pentru manageri (etapa 2: managerii își leagă Telegram din consolă, botul are comenzi separate pentru manageri).

## Startul grupelor și botul de Telegram (2026-10-29)

**Regula (verificată pe baza reală):** o grupă „Se completează" trece singură în „Startează" când are destui elevi (Activ, Oră de probă, Oră de probă confirmată): 2 din 2, 2 din 3, 3 din 4, 4 din 5, 4 din 6, 6 din 8, 6 din 10 (`start-rule.mjs`; doar 3 din 4, 4 din 5 și 2 din 2 nu sunt confirmate de fondator). Bug găsit: o comandă de pornire eșuată (limita Google pe minut) nu se mai încerca niciodată, pentru că id-ul ei era același. Acum id-ul se schimbă la 10 minute, iar `registru-sync` mai uită și în baza de date la fiecare rulare (`pendingStarts`), deci o grupă ratată, într-un registru nemodificat, e pornită la următoarea rulare.

**Botul** (`supabase/functions/telegram-bot`, logica în `_shared/telegram/bot.mjs`, `npm run check:telegram`):
1. Profesorul își conectează contul din profil (Telegram, „Conectează Telegram"): un cod de 15 minute, deschide `t.me/<bot>?start=<cod>`.
2. Când o grupă trece în Startează, triggerul `reg_groups_start_request` face o cerere (`group_start_requests`). Cron-ul de la fiecare minut cere botului să trimită întrebările în așteptare, doar între 08:00 și 21:00 (Chișinău): „Grupa … e gata de start. Confirmi startul?" cu butoanele Confirm și Nu confirm.
3. Confirm: cererea devine `confirmed`. Nu confirm: botul cere motivul într-un mesaj, cererea devine `declined` cu motivul.
4. Managerul vede totul în consolă, pagina **Starturi**: „De sunat" (cu elevii și telefoanele, buton „Am sunat elevii"), „Așteaptă profesorul" (inclusiv profesorii fără Telegram, pe care îi sună managerul), „Nu s-a confirmat" (cu motivul), „Rezolvate". Insigna de pe Starturi numără ce așteaptă managerul.
5. O grupă care nu mai e în Startează înainte de răspuns anulează cererea. Un chat nu poate răspunde la întrebarea altui profesor.

Instalare (o dată): botul din BotFather, `TELEGRAM_BOT_TOKEN` în `.env`, migrarea `20261029120000_telegram_starturi.sql`, deploy `telegram-bot` (și `registru-sync`), `node scripts/telegram-setup.js` (face webhook-ul, secretele și cron-ul în `_import/`), comanda `supabase secrets set` din `_import/telegram-secrets-command.txt`, cron-ul din `_import/cron-telegram-dispatch.sql`.

**Cererea de start doar la trecere (2026-11-29):** întrebarea „Confirmi startul grupei?” (`group_start_requests`) se creează numai când o grupă care exista deja trece în Startează, nu și la prima citire a unui registru (altfel, la un registru real cu zeci de grupe deja pornite, profesorul ar fi primit câte o întrebare pentru fiecare). Migrarea `20261129100000_start_doar_la_trecere.sql` (trigger pe `reg_groups`, doar la UPDATE de stare). Grupele „Se completează” cu destui elevi la prima citire trec tot în Startează prin pornirea automată, deci pentru ele cererea se creează (e o trecere).
