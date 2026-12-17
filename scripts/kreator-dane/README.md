# Dane kreatora z kart przedmiotów

Skrypty, które z materiałów w `materialy/<kierunek>/` budują listę przedmiotów kreatora (efekty i formy weryfikacji z kart) oraz odtworzoną matrycę efektów. Obecnie dostosowane do kierunku Informatyka (kody `INF1_…`, plan 2024/25 wpisany w `gen.py`).

Wymagania: Python 3, `python-docx`, `openpyxl`, `pandoc`, `pdftotext` (poppler).

```sh
cd materialy/informatyka/karty/"Karty przedmiotów"
OUT=../../_build/karty.json python3 ../../../../scripts/kreator-dane/parse.py *.docx   # karty → JSON
cd -
python3 scripts/kreator-dane/gen.py      # karty + plan + efekty → dist/kreator/dane/kierunki/informatyka.js i _build/data.json (+ lista anomalii)
python3 scripts/kreator-dane/matrix.py   # data.json → materialy/informatyka/matryca/…odtworzona….xlsx
```

`parse.py` przetwarza każdy podany plik. Nie podawaj: plików `Efekty*`, wzoru karty (`*wzór*`), sylabusów „How Modern AI Works” ani duplikatu karty z „_” na końcu nazwy.

`gen.py` czyta też efekty kierunkowe: PL z `program/Efekty uczenia się z wniosku.docx`, EN z `program/en_Efekty uczenia się z wniosku, 2023.pdf`. Teksty są przenoszone dosłownie. Źródło podaje wspólny początek efektów raz, w nagłówku kategorii (np. „Absolwent(ka) potrafi:”), więc skrypt dopisuje ten początek, bez podmiotu, do każdego efektu (np. „potrafi …”, EN „can …”).

Wynik trafia do `dist/kreator/dane/kierunki/<kierunek>.js`. Ten plik jest generowany: nie edytuj go ręcznie. Proponowane światła i uzasadnienia efektów są w ręcznym pliku `<kierunek>-podpowiedzi.js`, którego skrypt nie zmienia. Efekt bez podpowiedzi dostaje domyślnie czerwone światło bez uzasadnienia.

Aktualizacja: podmień materiały w `materialy/<kierunek>/`, uruchom skrypty, sprawdź `git diff` pliku danych i listę anomalii, przetestuj kreator, zatwierdź i wypchnij.

## Kierunek bez kart przedmiotów: `program.py`

Gdy kierunek ma program studiów, ale nie ma jeszcze kart przedmiotów, dane powstają z samego programu (DOCX) i opcjonalnie harmonogramu (XLSX):

```sh
python3 scripts/kreator-dane/program.py                  # wszystkie kierunki z listy KIERUNKI w skrypcie
python3 scripts/kreator-dane/program.py wzornictwo-1st   # jeden kierunek
```

Obsługiwane (stan 2026-12-17): `wzornictwo-1st`, `wzornictwo-2st`, `psychologia-i-informatyka`. Pliki źródłowe: `materialy/<kierunek>/program/` i `materialy/<kierunek>/plan/` (nazwy plików w konfiguracji `KIERUNKI`).

- Wynik: `dist/kreator/dane/kierunki/<kierunek>.js` z efektami kierunkowymi (tylko PL) i wykazem przedmiotów bez przypisanych efektów (`karta: false`). Kierunek jest w `dane/kierunki.js` oznaczony `tryby:["prosty"]` i `jezyki:["pl"]`: w trybie prostym można wybrać jego efekty, w trybie zaawansowanym i w wersji EN go nie ma.
- Teksty efektów są dosłowne, z dwoma wyjątkami: znaki są normalizowane do NFC (źródła mają litery z ogonkiem zapisane jako dwa znaki), a oczywiste usterki źródła poprawia lista `POPRAWKI` w skrypcie. Skrypt wypisuje każdą poprawkę i przerywa, jeśli którejś nie da się zastosować. Źródeł się nie zmienia; poprawki są opisane w `docs/zrodla-uwagi.md`.
- Skrypt sprawdza ciągłość numeracji efektów i obecność każdego przedmiotu w harmonogramie.
- Gdy pojawią się karty przedmiotów, kierunek przechodzi na ścieżkę `parse.py` + `gen.py` (poniżej) i dostaje `"zaawansowany"` w `tryby`.

## Nowy kierunek

`gen.py` zawiera ręcznie przepisany plan studiów (`P`), słownik form weryfikacji (`FM`) i wzorzec kodów efektów (`INF1_`). Dla nowego kierunku trzeba je przygotować na podstawie jego planu i kart; uruchamiaj z `KIERUNEK=<folder>`.

Stan na 2026-12-13: skrypty (`parse.py`, `gen.py`, `matrix.py`) mają na sztywno prefiks `INF1_`, liczby efektów (W01–W18, U01–U23, K01–K06), ścieżki plików efektów i ręcznie przepisany plan. Przy pierwszym nowym kierunku przenieś te ustawienia do konfiguracji kierunku (np. `materialy/<kierunek>/kierunek.json`: prefiks kodów, pliki efektów PL/EN, plik planu) i wczytuj plan z XLSX. Wynik dla Informatyki musi pozostać identyczny (porównaj wygenerowany plik danych przed zmianą i po niej).

Kolejne kroki dla nowego kierunku:

1. Wygeneruj dane i przejrzyj anomalie; zapisz je w `docs/zrodla-uwagi.md` i pokaż Pawłowi.
2. Dodaj kierunek do `dist/kreator/dane/kierunki.js`.
3. Przygotuj `dist/kreator/dane/kierunki/<kierunek>-podpowiedzi.js`: proponowane światło i krótkie uzasadnienie (PL/EN) dla każdego efektu, według matrycy decyzyjnej Modelu Sygnalizacji Świetlnej. To propozycja: przed publikacją zatwierdza ją osoba znająca kierunek (np. koordynator kierunku). Odnotuj zatwierdzenie w `docs/decyzje.md`.
4. Uruchom testy kreatora (`review/tools/kreator-testy.js`).
