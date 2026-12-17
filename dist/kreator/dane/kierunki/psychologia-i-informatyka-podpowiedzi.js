/* Podpowiedzi poziomów AI dla efektów kierunku Psychologia i informatyka, I stopień. EDYTOWANE RĘCZNIE (skrypt ich nie nadpisuje).
   lvl: proponowane światło (r – czerwone, y – żółte, g – zielone); why: krótkie uzasadnienie PL.
   Kierunek ma tylko wersję polską (dane/kierunki.js: jezyki), więc uzasadnienia EN są puste.
   Propozycja skalibrowana jak dla Informatyki; do zatwierdzenia przez osobę znającą kierunek. Zmiany odnotuj w docs/decyzje.md. */
window.SYLLABAI=window.SYLLABAI||{};
(function(S){
S.podpowiedzi=S.podpowiedzi||{};
S.podpowiedzi["psychologia-i-informatyka"]={
"efekty":{
"PI1_W01":{"lvl": "r", "why": {"pl": "Wiedza podstawowa weryfikowana na egzaminie lub sprawdzianie. AI może pomagać w nauce, ale sprawdzian odbywa się bez niej.", "en": ""}},
"PI1_W02":{"lvl": "r", "why": {"pl": "Wiedza teoretyczna sprawdzana bez AI.", "en": ""}},
"PI1_W03":{"lvl": "r", "why": {"pl": "Wiedza teoretyczna sprawdzana bez AI.", "en": ""}},
"PI1_W04":{"lvl": "r", "why": {"pl": "Znajomość terminologii sprawdzana bez AI.", "en": ""}},
"PI1_W05":{"lvl": "r", "why": {"pl": "Wiedza sprawdzana bez AI. Zastosowanie w projektach opisuje efekt PI1_U05.", "en": ""}},
"PI1_W06":{"lvl": "r", "why": {"pl": "Wiedza teoretyczna sprawdzana bez AI.", "en": ""}},
"PI1_W07":{"lvl": "r", "why": {"pl": "Rozumienie metod statystycznych trzeba wykazać samodzielnie. Zastosowanie w analizie opisuje efekt PI1_U06.", "en": ""}},
"PI1_W08":{"lvl": "r", "why": {"pl": "Wiedza teoretyczna sprawdzana bez AI.", "en": ""}},
"PI1_W09":{"lvl": "r", "why": {"pl": "Wiedza podstawowa, weryfikowana bez AI.", "en": ""}},
"PI1_W10":{"lvl": "r", "why": {"pl": "Na sprawdzianie bez AI. W projektach, gdzie wiedza jest stosowana, rozważ żółty z obroną decyzji.", "en": ""}},
"PI1_W11":{"lvl": "y", "why": {"pl": "Przegląd technologii dobrze znosi wsparcie AI we wstępnym researchu, pod warunkiem weryfikacji źródeł i własnej syntezy.", "en": ""}},
"PI1_W12":{"lvl": "r", "why": {"pl": "Wiedza sprawdzana na sprawdzianie lub egzaminie. Praktyczne zastosowanie opisują efekty PI1_U08 i PI1_U09.", "en": ""}},
"PI1_W13":{"lvl": "r", "why": {"pl": "Wiedza podstawowa, weryfikowana bez AI. Zastosowanie praktyczne opisuje efekt PI1_U09.", "en": ""}},
"PI1_W14":{"lvl": "y", "why": {"pl": "Eseje i dyskusje mogą korzystać z AI do eksploracji tematu. Teza i argumentacja muszą być własne.", "en": ""}},
"PI1_W15":{"lvl": "y", "why": {"pl": "Analizy przypadków produktów cyfrowych mogą korzystać z AI jako asystenta. Wnioski i ich uzasadnienie są własne.", "en": ""}},
"PI1_W16":{"lvl": "r", "why": {"pl": "Wiedza teoretyczna sprawdzana bez AI.", "en": ""}},
"PI1_W17":{"lvl": "y", "why": {"pl": "Eseje i dyskusje mogą korzystać z AI do eksploracji tematu. Teza i argumentacja muszą być własne.", "en": ""}},
"PI1_W18":{"lvl": "r", "why": {"pl": "Rozumienie matematyki trzeba wykazać samodzielnie. Modele językowe łatwo rozwiązują typowe zadania, więc weryfikacja w sali.", "en": ""}},
"PI1_W19":{"lvl": "y", "why": {"pl": "Dobre pole do analizy przypadków z udziałem AI, np. etyki badań z użyciem narzędzi AI. Stanowisko formułuje student.", "en": ""}},
"PI1_W20":{"lvl": "y", "why": {"pl": "Analizy rynkowe i biznesowe mogą korzystać z AI jako asystenta. Wnioski weryfikowane w dyskusji.", "en": ""}},
"PI1_W21":{"lvl": "y", "why": {"pl": "Dobre pole do analizy przypadków z udziałem AI, np. ochrona prawnoautorska wytworów AI (pkt 2.2 polityki).", "en": ""}},
"PI1_W22":{"lvl": "y", "why": {"pl": "AI może wspierać planowanie (harmonogram, podział zadań). Student uzasadnia przyjęty plan.", "en": ""}},
"PI1_U01":{"lvl": "r", "why": {"pl": "Sformułowanie problemu badawczego musi być samodzielne. AI można dopuścić przy przeglądzie literatury, z weryfikacją źródeł (żółty).", "en": ""}},
"PI1_U02":{"lvl": "y", "why": {"pl": "AI może pomóc zebrać informacje o problemie i warianty rozwiązań. Definicja problemu i jej uzasadnienie należą do studenta.", "en": ""}},
"PI1_U03":{"lvl": "g", "why": {"pl": "Odróżnianie wiedzy opartej na dowodach od potocznej dotyczy też treści generowanych przez AI. Krytyczna selekcja wyników to element oceny w pkt 3.2 polityki.", "en": ""}},
"PI1_U04":{"lvl": "r", "why": {"pl": "Wyjaśnianie zachowań z użyciem teorii psychologicznych sprawdzane bez AI, np. w analizie przypadku w sali.", "en": ""}},
"PI1_U05":{"lvl": "y", "why": {"pl": "AI może wspierać prototypowanie i analizę. Diagnozę potrzeb, decyzje projektowe i ocenę rozwiązań przeprowadza i uzasadnia student (pkt 2.1 polityki).", "en": ""}},
"PI1_U06":{"lvl": "y", "why": {"pl": "AI może wspierać analizę danych. Oceniaj poprawność analizy i interpretację wyników. Nie wprowadzaj danych osobowych badanych do niezatwierdzonych narzędzi.", "en": ""}},
"PI1_U07":{"lvl": "r", "why": {"pl": "Formalne rozumowanie i obliczenia to kompetencja, którą AI najłatwiej zastępuje. Weryfikacja w sali.", "en": ""}},
"PI1_U08":{"lvl": "r", "why": {"pl": "Na kursach wprowadzających czerwony, bo student musi umieć pisać kod sam. W późniejszych projektach żółty, z obroną kodu.", "en": ""}},
"PI1_U09":{"lvl": "y", "why": {"pl": "AI może pomóc zebrać warianty narzędzi i konfiguracji, ale uzasadnienie wyboru jest przedmiotem oceny. Zaplanuj obronę ustną.", "en": ""}},
"PI1_U10":{"lvl": "r", "why": {"pl": "Posługiwanie się terminologią sprawdzane bez AI, w mowie i w piśmie.", "en": ""}},
"PI1_U11":{"lvl": "y", "why": {"pl": "Materiały do prezentacji można przygotować z pomocą AI. Wystąpienie i odpowiedzi na pytania student wykonuje sam, na żywo.", "en": ""}},
"PI1_U12":{"lvl": "r", "why": {"pl": "Kompetencja interpersonalna, oceniana w bezpośredniej interakcji.", "en": ""}},
"PI1_U13":{"lvl": "r", "why": {"pl": "Kompetencja interpersonalna, oceniana w bezpośredniej interakcji.", "en": ""}},
"PI1_U14":{"lvl": "r", "why": {"pl": "Debata i argumentacja na żywo. Przygotowanie może być żółte, ale sama ocena odbywa się bez AI.", "en": ""}},
"PI1_U15":{"lvl": "r", "why": {"pl": "Kompetencję językową wykazuje się bez tłumaczenia maszynowego. Tłumaczenie z AI to przykład poziomu żółtego, więc może dotyczyć tylko przygotowania.", "en": ""}},
"PI1_U16":{"lvl": "y", "why": {"pl": "AI może wspierać organizację pracy. Oceniaj proces: kamienie milowe i historię zmian (pkt 3.2).", "en": ""}},
"PI1_U17":{"lvl": "r", "why": {"pl": "Kompetencja interpersonalna, oceniana w bezpośredniej interakcji.", "en": ""}},
"PI1_U18":{"lvl": "y", "why": {"pl": "AI może wspierać organizację pracy zespołu. Oceniaj proces i decyzje (pkt 3.2).", "en": ""}},
"PI1_U19":{"lvl": "y", "why": {"pl": "AI może pomóc rozpoznać ścieżki rozwoju i źródła wiedzy. Oceniaj własną refleksję i decyzje.", "en": ""}},
"PI1_K01":{"lvl": "y", "why": {"pl": "Refleksja może dotyczyć także tego, czego student nauczył się z AI, a czego nie.", "en": ""}},
"PI1_K02":{"lvl": "y", "why": {"pl": "AI może być jednym z omawianych narzędzi. Ocenia się trafność doboru wiedzy i narzędzi do problemu.", "en": ""}},
"PI1_K03":{"lvl": "g", "why": {"pl": "Praca z narzędziami, w tym AI, przy tworzeniu produktów cyfrowych jest treścią efektu. Ocenie podlega sposób pracy i odpowiedzialność za wynik (pkt 2.2).", "en": ""}},
"PI1_K04":{"lvl": "y", "why": {"pl": "AI nie zastępuje konsultacji z ekspertami, może najwyżej pomóc przygotować pytania. Ocenia się, jak student korzysta z opinii specjalistów.", "en": ""}},
"PI1_K05":{"lvl": "g", "why": {"pl": "Krytyczna ocena wytworów nowych technologii, w tym AI, to wprost element oceny w pkt 3.2 polityki.", "en": ""}},
"PI1_K06":{"lvl": "y", "why": {"pl": "AI może wspierać przygotowanie działań. Ocenia się zaangażowanie i realizację.", "en": ""}},
"PI1_K07":{"lvl": "g", "why": {"pl": "Szanse i zagrożenia AI najlepiej pokazuje praca z narzędziami. Ocenia się krytyczną refleksję i rzetelność przekazu.", "en": ""}},
"PI1_K08":{"lvl": "r", "why": {"pl": "Kompetencja interpersonalna, oceniana w bezpośredniej interakcji.", "en": ""}},
"PI1_K09":{"lvl": "y", "why": {"pl": "Dyskusja etyczna może korzystać z AI do eksploracji stanowisk. Ocena własnych postaw jest samodzielna.", "en": ""}},
"PI1_K10":{"lvl": "y", "why": {"pl": "AI jako partner do burzy mózgów (pkt 3.1). Uzasadnienie wyboru należy do studenta.", "en": ""}},
"PI1_K11":{"lvl": "y", "why": {"pl": "AI jako partner do burzy mózgów (pkt 3.1). Uzasadnienie wyboru należy do studenta.", "en": ""}},
"PI1_K12":{"lvl": "r", "why": {"pl": "Profesjonalne zachowanie w sytuacjach publicznych oceniane w bezpośredniej interakcji.", "en": ""}},
"PI1_K13":{"lvl": "y", "why": {"pl": "AI może pomóc przygotować komunikat. Rzetelna informacja o ograniczeniach, także narzędzi AI, jest odpowiedzialnością studenta (pkt 2.2).", "en": ""}},
"PI1_K14":{"lvl": "g", "why": {"pl": "Odpowiedzialność za skutki działań z AI zawsze ponosi użytkownik (pkt 2.2). Odpowiedzialne użycie AI może być wprost oceniane.", "en": ""}}
},
"reguly":[]
};
})(window.SYLLABAI);
