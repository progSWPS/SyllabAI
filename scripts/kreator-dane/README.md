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

`gen.py` czyta też efekty kierunkowe: PL z `program/Efekty uczenia się z wniosku.docx`, EN z `program/en_Efekty uczenia się z wniosku, 2023.pdf`. Teksty są przenoszone dosłownie.

Wynik trafia do `dist/kreator/dane/kierunki/<kierunek>.js`. Ten plik jest generowany: nie edytuj go ręcznie. Proponowane światła i uzasadnienia efektów są w ręcznym pliku `<kierunek>-podpowiedzi.js`, którego skrypt nie zmienia. Efekt bez podpowiedzi dostaje domyślnie czerwone światło bez uzasadnienia.

Aktualizacja: podmień materiały w `materialy/<kierunek>/`, uruchom skrypty, sprawdź `git diff` pliku danych i listę anomalii, przetestuj kreator, zatwierdź i wypchnij.

## Nowy kierunek

`gen.py` zawiera ręcznie przepisany plan studiów (`P`), słownik form weryfikacji (`FM`) i wzorzec kodów efektów (`INF1_`). Dla nowego kierunku trzeba je przygotować na podstawie jego planu i kart; uruchamiaj z `KIERUNEK=<folder>`.
