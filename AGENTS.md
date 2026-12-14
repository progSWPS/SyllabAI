# SyllabAI — instrukcje dla Codexa i innych agentów

Statyczna strona „AI w dydaktyce projektowania” (Wydział Projektowania, Uniwersytet SWPS) z wbudowanym kreatorem wpisów o użyciu AI do sylabusów.

- Autor strony: David Sypniewski. Właściciel narzędzia (kreatora): Paweł Róg.
- Repozytorium: https://github.com/progSWPS/SyllabAI (gałąź `main`).
- Publikacja: GitHub Pages przez workflow `.github/workflows/pages.yml`, który publikuje tylko `dist/`. Adres: https://progswps.github.io/SyllabAI/

Odpowiadaj po polsku, zwięźle.

## Podział pracy (obowiązkowy)

Ten plik jest lustrzanym odbiciem reguły z `CLAUDE.md`: Paweł (przez Claude Code) zmienia tylko narzędzie, a David (przez Codexa) całą resztę strony.

**Możesz zmieniać** całą stronę: wszystkie sekcje `dist/index.html` i `dist/en/index.html` poza `#sylabusy`, nawigację, nagłówek, stopkę, `dist/styles.css`, `dist/app.js`, `dist/ui.js`, `dist/content.js`, `dist/policy.js` (i ich odpowiedniki w `dist/en/`), `dist/assets/`, `README.md`, `DEVELOPMENT.md`, `review/` (poza testami kreatora) oraz `scripts/translate-policy.cjs`.

**Nie zmieniaj** narzędzia ani plików, które nim sterują:

- sekcji `<section id="sylabusy">…</section>` w `dist/index.html` i `dist/en/index.html` (łącznie z jej nagłówkiem, opisem i wczytaniem `kreator/kreator.css` i `kreator/kreator.js`);
- `dist/kreator/**` (logika, style i dane kreatora);
- `scripts/kreator-dane/**`, `kreator/**`, `materialy/**`;
- `review/tools/kreator-testy.js`;
- `CLAUDE.md`, `AGENTS.md`, `.claude/**` i `.github/workflows/straznik-kreatora.yml`.

Jeśli zadanie wymaga zmiany w tych miejscach, zatrzymaj się i opisz potrzebną zmianę, żeby David przekazał ją Pawłowi.

Uwaga na zależności: kreator korzysta ze zmiennych kolorów strony (`--red`, `--amber`, `--green`) i z `dist/policy.js` (numery punktów polityki). Zmiany ich nazw lub struktury uzgodnij z Pawłem.

Workflow „Strażnik kreatora” sprawdza każdy push na `main`. Jeśli zmiana od kogoś innego niż Paweł dotknie chronionych plików, przebieg kończy się błędem i powstaje zgłoszenie dla Pawła. Strona i tak zostaje opublikowana.

## Zasady pracy

1. **Najpierw propozycja, potem zmiana.** Przed zmianą plików opisz, co zmienisz, w których plikach i dlaczego.
2. **Obie wersje językowe razem.** Każda zmiana treści lub interfejsu dotyczy `dist/` (PL) i `dist/en/` (EN). Identyfikatory sekcji muszą być takie same w obu wersjach.
3. **Dostępność: WCAG 2.2 AA.** Kolor nigdy nie jest jedynym nośnikiem informacji. Cele dotykowe mają co najmniej 44 px. Fokus jest widoczny. Sprawdzaj klawiaturą i na wąskim ekranie (≤ 400 px). Raport bazowy: `review/wcag22-aa-2026-12-09.md`.
4. **Nie dodawaj zewnętrznych zależności.** Strona działa bez kompilacji i bez CDN.

## Publikacja i synchronizacja

- Źródłem prawdy jest gałąź `main` na GitHubie. Przed pracą wykonaj `git pull --ff-only`.
- **Push na `main` publikuje stronę.** Jeden commit na jedną logiczną zmianę, opis po polsku w trybie rozkazującym (np. „Popraw odstępy w stopce”).
- **Nigdy** nie używaj `git push --force`, `git reset --hard` ani nie przepisuj historii. Przy konflikcie zatrzymaj się i zapytaj.
- Repozytorium jest publiczne. Nie wpisuj do niego ścieżek lokalnych, identyfikatorów dokumentów ani imion i cytatów osób zgłaszających uwagi. `materialy/`, `docs/` i `CLAUDE.local.md` nie trafiają do repozytorium (`.gitignore`); nie dodawaj ich wymuszeniem.

## Podgląd lokalny

```sh
python3 -m http.server 8000 --directory dist
```

Polska wersja: http://localhost:8000/, angielska: http://localhost:8000/en/
