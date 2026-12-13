# AI w dydaktyce projektowania — Uniwersytet SWPS

Kod statycznej strony wdrożenia zasad AI na Wydziale Projektowania. Zawiera wersję polską i angielską, dobre praktyki, prompty, panel fragmentów polityki oraz lokalny edytor treści. Sekcja 03 zawiera kreator wpisów o użyciu AI do sylabusów (`dist/kreator/`). Instrukcje pracy z projektem w Claude Code: `CLAUDE.md`.

## Uruchomienie lokalne

Nie trzeba instalować Node.js, bibliotek ani wykonywać kompilacji. Mając Python 3, otwórz terminal w tym katalogu i uruchom:

```sh
python -m http.server 8000 --directory dist
```

W Windows można użyć `py -m http.server 8000 --directory dist`, a w macOS/Linux `python3 -m http.server 8000 --directory dist`.

Otwórz `http://localhost:8000/` (polski) albo `http://localhost:8000/en/` (angielski). Kopiowanie do schowka działa w bezpiecznym kontekście, np. localhost lub HTTPS.

## Dodanie kodu na GitHub

1. Rozpakuj ZIP. Katalog zawierający ten README, `dist`, `scripts` i `.github` powinien stać się katalogiem głównym repozytorium.
2. Utwórz na swoim koncie GitHub puste repozytorium, bez inicjalizowania README. Skopiuj jego adres HTTPS.
3. W terminalu, w rozpakowanym katalogu, wykonaj poniższe polecenia. Zastąp `ADRES_REPOZYTORIUM` skopiowanym adresem:

```sh
git init -b main
git add .
git commit -m "Initial website import"
git remote add origin ADRES_REPOZYTORIUM
git push -u origin main
```

Polecenia wymagają zainstalowanego Git i zalogowania do konta GitHub; Git może poprosić o skonfigurowanie nazwy i e-maila autora. Alternatywnie użyj GitHub Desktop: **File → Add local repository**, utwórz repozytorium w tym katalogu, zatwierdź pliki i wybierz **Publish repository**. Zachowaj katalog `.github`, bo zawiera konfigurację publikacji.

## Publikacja strony na GitHub Pages

Samo przechowywanie kodu w GitHub nie wymaga uruchamiania GitHub Pages. Aby dodatkowo opublikować stronę:

1. W repozytorium otwórz **Settings → Pages**.
2. W sekcji **Build and deployment**, pole **Source**, wybierz **GitHub Actions**. Dostępność Pages dla prywatnego repozytorium zależy od planu konta.
3. Otwórz **Actions → Publish GitHub Pages → Run workflow** dla gałęzi `main`. Jeżeli wcześniejszy przebieg nie powiódł się przed włączeniem Pages, uruchom go ponownie.
4. Po udanym przebiegu adres witryny pojawi się w ustawieniach Pages i środowisku `github-pages`.

Dołączony workflow publikuje wyłącznie zawartość `dist/`. Kolejne zmiany wysłane na `main` automatycznie aktualizują stronę. Odnośniki są względne, więc projekt może działać również pod adresem repozytorium, np. `https://NAZWA_KONTA.github.io/NAZWA_REPOZYTORIUM/`. Nie trzeba zmieniać domeny w kodzie.

Dokumentacja GitHub: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## Gdzie edytować treści

| Plik | Zawartość |
| --- | --- |
| `dist/index.html` | Polska strona, sekcje zasad, etyka i kontakt |
| `dist/en/index.html` | Angielska strona |
| `dist/content.js`, `dist/en/content.js` | Dobre praktyki i prompty PL / EN |
| `dist/policy.js` | Polskie fragmenty polityki |
| `dist/en/policy.js` | Pomocnicze tłumaczenia fragmentów polityki |
| `dist/ui.js` | Komunikaty interfejsu w obu językach |
| `dist/app.js` | Wyszukiwanie, kopiowanie, panel polityki i edytor |
| `dist/styles.css` | Układ i wygląd |
| `dist/kreator/kreator.js` | Kreator wpisów do sylabusów: logika; dane wczytuje z `dist/kreator/dane/` |
| `dist/kreator/dane/teksty.js`, `metody.js`, `kierunki.js` | Teksty PL/EN, 16 metod weryfikacji i słowniki, lista kierunków (edytowane ręcznie) |
| `dist/kreator/dane/kierunki/informatyka.js` | Efekty i przedmioty kierunku Informatyka (generowane przez `scripts/kreator-dane/gen.py`) |
| `dist/kreator/dane/kierunki/informatyka-podpowiedzi.js` | Proponowane światła i uzasadnienia dla efektów (edytowane ręcznie) |
| `dist/kreator/kreator.css` | Wygląd kreatora (style ograniczone do `#kreator`, zmienne z `styles.css`) |
| `dist/assets/polityka-ai-swps-2026.pdf` | Oryginalny dokument uczelni |
| `scripts/translate-policy.cjs` | Odtwarzanie tablicy ręcznie opracowanych tłumaczeń polityki; wymaga Node.js tylko do uruchomienia tego narzędzia |

Aktualizuj obie wersje językowe i zachowuj zgodność identyfikatorów sekcji oraz praktyk. Edytor w stopce zapisuje szkic tylko w przeglądarce danej osoby. Aby udostępnić zmianę wszystkim, trzeba przenieść treści do odpowiedniego `content.js`, zatwierdzić je w repozytorium i opublikować. Szczegóły: `DEVELOPMENT.md`.

## Dostępność i pochodzenie

Raport z kontroli WCAG 2.2 AA oraz ograniczenia oceny: `review/wcag22-aa-2026-12-09.md`. Surowe wyniki: `review/axe-results-2026-12-09.json`. Sam skan automatyczny nie potwierdza pełnej zgodności AA.

Eksport przygotowany 12 grudnia 2026 r. ze źródeł ostatniej opublikowanej w tej rozmowie wersji, po usunięciu tekstu „Najpierw cel uczenia się. Potem wybór narzędzi.” z menu. Zawartość `dist/` jest kopią źródeł tej wersji bez zmian. Commit źródłowy: `559ba3d8a467468e5352bbb58b0c5ee1ef15d58f`.

Paczka nie zawiera historii Git, danych dostępowych ani ustawień hostingu ChatGPT Sites. Dodane pliki przekazania: ten README, `.gitignore` i workflow GitHub Pages. Nie zawiera prywatnego szkicu z przeglądarki żadnej osoby.
