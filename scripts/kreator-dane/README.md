# Dane kreatora z kart przedmiotów

Skrypty, które z materiałów w `materialy/<kierunek>/` budują listę przedmiotów kreatora (efekty i formy weryfikacji z kart) oraz odtworzoną matrycę efektów. Obecnie dostosowane do kierunku Informatyka (kody `INF1_…`, plan 2024/25 wpisany w `gen.py`).

Wymagania: Python 3, `python-docx`, `openpyxl`, `pandoc`.

```sh
cd materialy/informatyka/karty/"Karty przedmiotów"
OUT=../../_build/karty.json python3 ../../../../scripts/kreator-dane/parse.py *.docx   # karty → JSON
cd -
python3 scripts/kreator-dane/gen.py      # karty + plan → materialy/informatyka/_build/data.json (+ lista anomalii)
python3 scripts/kreator-dane/matrix.py   # data.json → materialy/informatyka/matryca/…odtworzona….xlsx
```

`parse.py` przetwarza każdy podany plik. Nie podawaj: plików `Efekty*`, wzoru karty (`*wzór*`), sylabusów „How Modern AI Works” ani duplikatu karty z „_” na końcu nazwy.

Dane z `_build/data.json` są osadzane w kreatorze jako tablica przedmiotów (`INF1_COURSES`).

## Nowy kierunek

`gen.py` zawiera ręcznie przepisany plan studiów (`P`), słownik form weryfikacji (`FM`) i wzorzec kodów efektów (`INF1_`). Dla nowego kierunku trzeba je przygotować na podstawie jego planu i kart; uruchamiaj z `KIERUNEK=<folder>`.
