# AI w dydaktyce projektowania

Przewodnik dla Wydziału Projektowania Uniwersytetu SWPS. Wersja 0.3 do konsultacji.

Statyczna strona w katalogu `dist/`. Treści zasad: `dist/index.html`. Baza praktyk: `dist/content.js`. Interakcje: `dist/app.js`. Wygląd: `dist/styles.css`.

Sekcja „Wpisy do sylabusów” zawiera kreator (`dist/kreator/`). Tryb prosty opiera się na 16 metodach weryfikacji z systemu Sylabus; tryb zaawansowany na kartach przedmiotów (obecnie kierunek Informatyka). Efekty i przedmioty pochodzą wyłącznie z dokumentów uczelni — nie dodawaj fikcyjnych efektów ani kodów. Dane są w `dist/kreator/dane/`: pliki ręczne (teksty, metody, kierunki, podpowiedzi) i generowane przez `scripts/kreator-dane/gen.py` (efekty i przedmioty kierunku). Usterki źródeł: `docs/zrodla-uwagi.md`. Zasady pracy i decyzje: `CLAUDE.md`, `docs/` (notatki lokalne, poza repozytorium).

Tryb redakcji dostępny w stopce umożliwia edytowanie praktyk, lokalny podgląd, eksport i import JSON. Nie jest wspólnym CMS: opublikowana treść zmienia się po aktualizacji źródeł i wdrożeniu. Wrażliwych danych nie należy dodawać do treści strony.

Aby zastosować plik eksportu, sprawdź jego treść, zastąp dane `AI_GUIDE_PRACTICES` w content.js, zweryfikuj w przeglądarce i opublikuj kolejną wersję. Kategorie pozostają w AI_GUIDE_CATEGORIES.

Podstawa: załącznik do Zarządzenia nr 55/2026 z 1 czerwca 2026 r. Polityka zachowana w oryginalnej postaci w `dist/assets/polityka-ai-swps-2026.pdf`. Rekomendacje dydaktyczne nie stanowią nowego regulaminu wydziału.

## Aktualizacja 2 listopada 2026

Przeredagowano treści i dodano kontakt do Davida Sypniewskiego. Widoczne podpisy inspiracji usunięto. Cytaty z polityki i numery stron przechowuje `dist/policy.js`; oryginalny PDF pozostaje bez zmian. Odnośniki `data-policy` otwierają wspólny panel z odpowiednimi punktami, otwarciem konkretnej strony PDF i pobraniem całego dokumentu.


## Aktualizacja 9 grudnia 2026

Usunięto powtórzoną legendę z początku strony. Pełna wersja angielska znajduje się w `dist/en/`; współdzieli styl i interakcje z wersją polską. Tłumaczenia komunikatów interfejsu przechowuje `dist/ui.js`. Języki używają tych samych identyfikatorów sekcji i praktyk, dzięki czemu przełącznik zachowuje odnośnik do sekcji lub praktyki.

Praktyki PL i EN redaguje się odpowiednio w `dist/content.js` i `dist/en/content.js`. Edytor przechowuje oddzielne szkice dla każdego języka; pliki eksportu zawierają pole `language`, a import odrzuca plik dla innego języka. Zmiany treści należy aktualizować w obu wersjach. Tłumaczenia wybranych zapisów polityki w `dist/en/policy.js` mają charakter pomocniczy; polski oryginał i PDF pozostają podstawą. Skrypt `scripts/translate-policy.cjs` odtwarza tę angielską tablicę z jawnych, ręcznie opracowanych tłumaczeń — po zmianie oryginalnej polityki wymaga ponownego przeglądu merytorycznego.

Raport kontroli WCAG 2.2 AA, wyniki automatyczne oraz ograniczenia oceny: `review/wcag22-aa-2026-12-09.md`. Nie należy deklarować pełnej zgodności AA na podstawie samego skanu axe. Przy kolejnych aktualizacjach sprawdzaj obie wersje językowe, menu, panel polityki, edytor, wyszukiwanie i kopiowanie, także klawiaturą i na wąskim ekranie. Do powtórzenia skanu można użyć lokalnych kopii stron z dołączonym axe-core 4.14.1, elementem `pre#qa-results` i skryptem `review/tools/axe-states.js`; plików kontrolnych nie należy publikować.
