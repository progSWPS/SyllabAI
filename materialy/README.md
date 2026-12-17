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
  wzornictwo-1st/         Wzornictwo, I stopień (program/; bez kart)
  wzornictwo-2st/         Wzornictwo, II stopień (program/; bez kart)
  psychologia-i-informatyka/  Psychologia i informatyka, I stopień (program/, plan/; bez kart)
  <kolejny-kierunek>/
```

## Czego potrzeba dla nowego kierunku

1. **Efekty kierunkowe** z aktualnego programu studiów, z kodami (np. `INF1_W01`), w wersji PL i, jeśli kierunek jest prowadzony po angielsku, EN.
2. **Plan studiów** z przedmiotami, semestrami, ECTS, formami zajęć i specjalnościami (PL i EN).
3. **Karty przedmiotów** z kolumnami „Kod kierunkowego efektu uczenia się” i „Weryfikacja efektów uczenia się”. Z nich powstaje przypisanie efektów i metod weryfikacji do przedmiotów.
4. Opcjonalnie: aktualna matryca efektów, wzór sylabusu, lista specjalności z nazwami PL i EN.

Wskazówki:

- Dokumenty z warstwą tekstową (DOCX, PDF z tekstem), nie skany.
- Plan studiów najlepiej w XLSX: da się go wczytać automatycznie zamiast przepisywać.
- Im pełniejszy komplet kart, tym mniej luk (np. przedmiot bez karty dostaje efekty tylko z programu, do potwierdzenia).
- Jeśli kierunek ma kilka obowiązujących planów (różne roczniki), opisz, który plan dotyczy którego rocznika.

## Tryb prosty a materiały

Tryb prosty kreatora (16 metod weryfikacji z systemu Sylabus) działa dla każdego kierunku bez tych materiałów. Materiały są potrzebne tylko do trybu zaawansowanego.

Skrypty przetwarzające: `scripts/kreator-dane/`.
