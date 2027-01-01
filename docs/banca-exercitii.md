# Banca de exerciții pe clase (5 până la 11)

Sursa e text simplu, în `data/banca/c<clasa>.txt`. Din ea se generează `js/banca.js` (nu se editează de mână). Clasa a 12-a (BAC) rămâne în `js/data.js`.

1. Scrii sau corectezi în `data/banca/c<clasa>.txt`.
2. `node scripts/check-banca.mjs 7` (sau `npm run check:banca` pentru toate) până spune 0 probleme.
3. `npm run build:banca`, apoi crești `?v=` de la `js/banca.js` în paginile html.

## Formatul

| Rând | Înseamnă |
|---|---|
| `clasa 7` | clasa fișierului |
| `# c7-real \| Nume \| simbol \| legendă \| descriere` | capitol; legenda e algebra, geometrie sau analiza |
| `## c7-real-calcul \| Nume \| simbol \| descriere` | tip de exerciții; la clasa a 9-a doar `## ex1` ... `## ex12` |
| `* C \| Titlu` | exercițiu: C Comun, R Rar, E Epic, L Legendar |
| text | enunțul, cu `$..$` și `$$..$$` |
| `! figura` | desenul (opțional) |
| `> 2 \| Criteriu` | un pas din barem cu punctele lui; rândurile de sub el sunt explicația |
| `= 12` | răspunsul, în LaTeX, fără unități |
| `? expresie` | recalcularea independentă a răspunsului, în JavaScript |

Un exercițiu nou se pune **la sfârșitul tipului**: id-ul e poziția (`c7-real-calcul-01`), iar rezolvatele, favoritele și greșelile elevilor sunt legate de id. Din același motiv nu se șterge și nu se mută un exercițiu publicat, se înlocuiește pe loc.

La clasa a 9-a punctele unui exercițiu sunt exact ale itemului (3, 2, 3, 5, 2, 4, 6, 5, 5, 5, 6, 4), altfel nu intră în simulare.

## Desenul

`A(x,y)` punct, `.A(x,y)` punct fără literă, `AB` segment, `~AB` punctat, `^BAC` unghi drept în A, `<BAC=60°` arc cu măsură, `AB=6` lungime lângă segment, `@O=5` cerc, `eO=a,b` elipsă cu spatele punctat (`f` la sfârșit: întreagă), `#ABC` umplere.

## Ce verifică scriptul

Forma explicațiilor (`scripts/_explicatie-rules.js`), id-uri și titluri dublate, punctele, răspunsul recalculat prin `?` și fiecare egalitate numerică sau algebrică din texte. Unelte pentru `?`: `one`, `all`, `cnt`, `root`, `S`, `der`, `int`, `det`, `mul`, `area`, `dist`, `sin` și `cos` în grade, `sq`, `C`, `fact`.
