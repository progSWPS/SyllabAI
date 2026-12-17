# SyllabAI — instrukcje dla Claude Code

Statyczna strona „AI w dydaktyce projektowania” (Wydział Projektowania, Uniwersytet SWPS) z wbudowanym kreatorem wpisów o użyciu AI do sylabusów.

- Właściciel projektu: Paweł Róg. Autor strony: David Sypniewski.
- Repozytorium: https://github.com/progSWPS/SyllabAI (gałąź `main`).
- Folder lokalny: ścieżka w `CLAUDE.local.md` (plik lokalny, poza repozytorium).
- Publikacja: GitHub Pages przez workflow `.github/workflows/pages.yml`, który publikuje tylko `dist/`. Adres: https://progswps.github.io/SyllabAI/

Odpowiadaj po polsku, zwięźle.

## Zasady pracy (obowiązkowe)

1. **Najpierw propozycja, potem zmiana.** Przed każdą zmianą plików opisz, co zmienisz, w których plikach i dlaczego, i poczekaj na zgodę. Bez pytania wolno tylko czytać pliki, uruchamiać podgląd, testy i `gen.py` (jego wynik to też zmiana: pokaż `git diff` przed zatwierdzeniem).
2. **Układ strony jest zamrożony.** Zmieniaj wyłącznie sekcję `#sylabusy` w `dist/index.html` i `dist/en/index.html` oraz pliki kreatora. Inne sekcje, nawigacja, nagłówek, stopka i globalne style w `dist/styles.css` zmieniasz tylko na wyraźną prośbę. Reszta strony należy do jej autora (David Sypniewski, Codex); jego zasady są w `AGENTS.md`, a workflow `.github/workflows/straznik-kreatora.yml` zakłada issue, gdy ktoś spoza kont `progSWPS` i `p4welrog` zmieni pliki kreatora lub sekcję `#sylabusy`.
3. **Obie wersje językowe razem.** Każda zmiana treści lub interfejsu dotyczy `dist/` (PL) i `dist/en/` (EN). Identyfikatory sekcji muszą być takie same w obu wersjach.
4. **Dostępność: WCAG 2.2 AA.** Kolor nigdy nie jest jedynym nośnikiem informacji. Cele dotykowe mają co najmniej 44 px. Fokus jest widoczny. Komunikaty idą przez `aria-live`. Sprawdzaj klawiaturą i na wąskim ekranie (≤ 400 px). Raport bazowy: `review/wcag22-aa-2026-12-09.md`.
5. **Repozytorium i folder lokalny są zsynchronizowane** (procedura poniżej).
6. **Uwagi użytkowników** są w `docs/uwagi-uzytkownikow.md`. Po wdrożeniu uwagi zmień jej status w tym pliku (szczegóły w sekcji „Śledzenie uwag”).

## Synchronizacja

- Źródłem prawdy jest gałąź `main` na GitHubie.
- **Na początku sesji:** `git status` i `git pull --ff-only`. Jeśli są lokalne niezatwierdzone zmiany, nie nadpisuj ich: zapytaj.
- **Po zatwierdzonej zmianie:** jeden commit na jedną logiczną zmianę, opis po polsku w trybie rozkazującym (np. „Dodaj pole przedmiotu w kreatorze”). Potem `git push origin main`. Push publikuje stronę, więc zapytaj przed pushem, jeśli zmiana nie była wprost zatwierdzona do publikacji.
- **Gdy folder lokalny jest niedostępny** (np. sesja w chmurze): sklonuj repozytorium, pracuj na klonie i wypchnij zmiany. Przy najbliższej sesji z dostępem do folderu najpierw wykonaj `git pull --ff-only`.
- **Nigdy** nie używaj `git push --force`, `git reset --hard` ani nie przepisuj historii. Przy konflikcie zatrzymaj się i zapytaj.
- `materialy/` i `docs/` nie trafiają do repozytorium (`.gitignore`). Nie dodawaj tych plików wymuszeniem (`git add -f`).
- W sesji bez dostępu do folderu lokalnego `docs/` jest niedostępny: zmiany, które należałoby wpisać do tych plików, podaj Pawłowi do naniesienia lokalnie.

## Śledzenie uwag

- Źródło uwag: dokument Google „Wdrażanie polityki SI – Uwagi do strony i narzędzia”, ID w `CLAUDE.local.md` (plik lokalny, poza repozytorium). Uwagi do **narzędzia** są w sekcji „NARZĘDZIE”; uwagi do strony należą do jej autora.
- Gdy masz dostęp do Google Drive (łącznik), na początku pracy przeczytaj dokument razem z komentarzami, porównaj z `docs/uwagi-uzytkownikow.md` i zaproponuj Pawłowi nowe pozycje. Nie zmieniaj plików bez zgody.
- Treści dokumentu (nazwiska, cytaty) nie kopiuj dosłownie do repozytorium poza krótkim streszczeniem uwagi i imieniem autora.
- Codzienną kontrolę dokumentu wykonuje zadanie zaplanowane w Claude (wieczorem); raportuje nowe uwagi, niczego nie zmienia.

## Struktura

| Ścieżka | Zawartość |
| --- | --- |
| `dist/` | Publikowana strona (PL). Szczegóły w `README.md` i `DEVELOPMENT.md`. |
| `dist/en/` | Wersja angielska. |
| `dist/kreator/` | Kreator wpisów zintegrowany ze stroną. `kreator.js` (logika) i `kreator.css` są źródłem prawdy. |
| `dist/kreator/dane/` | Dane kreatora, edytowane ręcznie: `teksty.js` (teksty PL/EN, oznaczenia), `metody.js` (16 metod, zakresy, słowniki), `kierunki.js` (lista kierunków). |
| `dist/kreator/dane/kierunki/` | `<kierunek>.js`: **generowany** przez `gen.py` (efekty i przedmioty), nie edytuj ręcznie. `<kierunek>-podpowiedzi.js`: **ręczny** (światła i uzasadnienia efektów, reguły semestralne). |
| `kreator/zrodlo/` | Archiwalna samodzielna wersja kreatora v0.3. Nie jest publikowana ani edytowana. |
| `scripts/kreator-dane/` | Skrypty budujące dane kreatora z kart przedmiotów i matrycę efektów. |
| `materialy/` | Lokalne materiały źródłowe kierunków. Nie trafiają do repozytorium. |
| `docs/` | Uwagi użytkowników, decyzje projektowe, usterki materiałów źródłowych (`zrodla-uwagi.md`). Tylko lokalnie: nie trafia do repozytorium (`.gitignore`). |
| `review/` | Raport WCAG i narzędzia kontroli, w tym testy kreatora (`review/tools/kreator-testy.js`). Nie publikować. |

## Kreator: ustalenia

- **Oznaczenia poziomów** zgodne ze stroną:
  - PL: `[•] CZERWONE`, `[••] ŻÓŁTE`, `[•••] ZIELONE`;
  - EN: `[•] RED`, `[••] AMBER`, `[•••] GREEN`;
  - poziomy łączone zawsze od najwyższego: `[•••][••][•] ZIELONE / ŻÓŁTE / CZERWONE`.
- **Format wpisu do sylabusu:** `Nazwa metody: [••][•] ŻÓŁTE / CZERWONE >> wytyczne`.
- **Kolory** pochodzą ze zmiennych strony: `--red`, `--amber`, `--green`. Nie wprowadzaj nowej palety ani fontów.
- **Tryb prosty** jest domyślny. Punktem wyjścia jest jedna z 16 metod weryfikacji z systemu Sylabus Uniwersytetu SWPS.
- **Tryb zaawansowany** korzysta z kart przedmiotów. Obecnie obsługuje kierunek Informatyka / Computer Science.
- **Kierunki bez kart przedmiotów** (wzornictwo I i II st., psychologia i informatyka I st.) są tylko w trybie prostym i tylko w wersji PL (`tryby`, `jezyki` w `dane/kierunki.js`): można wybrać ich efekty kierunkowe. Dane z programu studiów generuje `scripts/kreator-dane/program.py`.
- **Domyślne poziomy** dla 16 metod to propozycje skalibrowane do matrycy decyzyjnej Modelu Sygnalizacji Świetlnej (oprac. Maciej Kościelniak). Zmiana domyślnego poziomu wymaga uzasadnienia w `docs/decyzje.md`.
- **Aktualizacja danych:** teksty, metody i podpowiedzi zmieniasz w plikach `dist/kreator/dane/`; efekty i przedmioty tylko przez ponowne uruchomienie `scripts/kreator-dane/gen.py` na materiałach źródłowych; po każdym uruchomieniu zaktualizuj `docs/zrodla-uwagi.md` (usterki źródeł, zmiany tekstów, anomalie kart). Potem testy, commit i push.
- **Nie wymyślaj** efektów uczenia się, kodów ani przedmiotów. Dane pochodzą wyłącznie z materiałów źródłowych.
- **Odwołania do polityki** podawaj z numerem punktu załącznika do Zarządzenia nr 55/2026. Treść punktów jest w `dist/policy.js`, oryginał w `dist/assets/polityka-ai-swps-2026.pdf`.
- **Nie dodawaj zewnętrznych zależności.** Strona działa bez kompilacji i bez CDN.

## Dodanie nowego kierunku

1. Materiały źródłowe trafiają do `materialy/<kierunek>/`: efekty kierunkowe (program studiów), plan studiów, karty przedmiotów. Opis jest w `materialy/README.md`.
2. Dane generują skrypty z `scripts/kreator-dane/`; opis w ich README.
3. Nowy kierunek to nowa pozycja w `dist/kreator/dane/kierunki.js`, plik generowany `dane/kierunki/<kierunek>.js` i ręczny `dane/kierunki/<kierunek>-podpowiedzi.js`. Przed wdrożeniem pokaż Pawłowi anomalie wykryte w kartach.

## Podgląd lokalny

```sh
python3 -m http.server 8000 --directory dist
```

Polska wersja: http://localhost:8000/, angielska: http://localhost:8000/en/

## Testy kreatora

Po każdej zmianie kreatora lub jego danych uruchom `review/tools/kreator-testy.js`. Skrypt sam startuje podgląd i sprawdza w PL i EN: format wpisów, deklarację, komunikaty, tryb zaawansowany, błędy w konsoli, przewijanie w poziomie (1366 i 390 px), obsługę klawiaturą oraz axe-core (WCAG 2.2 A/AA) w obu trybach. Zmianę można zatwierdzić tylko wtedy, gdy wszystkie testy są zaliczone (kod wyjścia 0).

Zależności testów instaluj poza repozytorium (strona nie ma zależności):

```sh
mkdir -p /tmp/syllabai-testy && (cd /tmp/syllabai-testy && npm install playwright axe-core && npx playwright install chromium)
NODE_PATH=/tmp/syllabai-testy/node_modules node review/tools/kreator-testy.js
```

Gdy zmiana dodaje nową funkcję kreatora, dopisz do skryptu test, który ją sprawdza.
