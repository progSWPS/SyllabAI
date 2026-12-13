# Materiały źródłowe kierunków

Lokalne miejsce na dokumenty, z których powstają dane kreatora. **Zawartość tego folderu nie trafia do repozytorium** (`.gitignore`), bo są to wewnętrzne dokumenty uczelni. W repozytorium jest tylko ten plik.

## Układ

Jeden podfolder na kierunek, nazwa małymi literami bez polskich znaków:

```
materialy/
  informatyka/            Informatyka (PL) i Computer Science (EN), I stopień
    program/              program studiów z efektami kierunkowymi (PDF/DOCX)
    plan/                 plany studiów (PL i EN)
    karty/                karty przedmiotów (DOCX), rozpakowane
    sylabusy/             przykładowe sylabusy i wzory
    matryca/              matryce efektów (stare i odtworzone)
    inne/                 polityka AI, notatki
  <kolejny-kierunek>/
```

## Czego potrzeba dla nowego kierunku

1. **Efekty kierunkowe** z aktualnego programu studiów, z kodami (np. `INF1_W01`), w wersji PL i, jeśli kierunek jest prowadzony po angielsku, EN.
2. **Plan studiów** z przedmiotami, semestrami, ECTS, formami zajęć i specjalnościami (PL i EN).
3. **Karty przedmiotów** z kolumnami „Kod kierunkowego efektu uczenia się” i „Weryfikacja efektów uczenia się”. Z nich powstaje przypisanie efektów i metod weryfikacji do przedmiotów.
4. Opcjonalnie: aktualna matryca efektów, wzór sylabusu.

Skrypty przetwarzające: `scripts/kreator-dane/`.
