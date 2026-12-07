# Teorema kit

Stilul platformei Teorema, portabil, pentru o aplicație nouă.

- `AGENT-BRIEF.md`: UN SINGUR fisier pentru un agent AI care construieste o aplicatie noua in acest stil (reguli obligatorii, markup, CSS si JS inclus). Se pune in folderul proiectului nou. Se regenereaza cu `python tools/build-brief.py` dupa orice schimbare a kitului.
- `STYLE-GUIDE.md`: ghidul de stil (principii, tokeni, componente, efecte, bufniță, iconițe, greșeli de evitat, listă de verificare). Începe de aici.
- `index.html`: toate componentele vii, deschis și închis. Pornește cu `python -m http.server` din acest folder și deschide `http://localhost:8000/index.html`.
- `css/teorema-kit.css`: tot CSS-ul (tokeni + componente, clasele încep cu `tk-`).
- `js/teorema-kit.js`: temă deschis/închis, toast, dialog, navigare, apariție la derulare. `js/owl.js` + `js/mascot.js`: bufnița. `js/sfx.js`: sunete (opțional).
- `assets/`: sigla, bufnița, iconițele ilustrate ale platformei, sunetele.
- `tools/icons.py`: generator de iconițe ilustrate în același stil.

Nimic de aici nu e publicat pe site (folderul `docs` e în `.vercelignore`).
