/* Podpowiedzi poziomów AI dla efektów kierunku Wzornictwo, I stopień. EDYTOWANE RĘCZNIE (skrypt ich nie nadpisuje).
   lvl: proponowane światło (r – czerwone, y – żółte, g – zielone); why: krótkie uzasadnienie PL.
   Kierunek ma tylko wersję polską (dane/kierunki.js: jezyki), więc uzasadnienia EN są puste.
   Propozycja skalibrowana jak dla Informatyki; do zatwierdzenia przez osobę znającą kierunek. Zmiany odnotuj w docs/decyzje.md. */
window.SYLLABAI=window.SYLLABAI||{};
(function(S){
S.podpowiedzi=S.podpowiedzi||{};
S.podpowiedzi["wzornictwo-1st"]={
"efekty":{
"W_W01":{"lvl": "r", "why": {"pl": "Wiedza o materiałach i technologiach sprawdzana bez AI, np. na sprawdzianie lub w rozmowie w pracowni. Zastosowanie opisuje efekt W_U04.", "en": ""}},
"W_W02":{"lvl": "r", "why": {"pl": "Wiedza teoretyczna sprawdzana bez AI. Przy analizie przykładów można dopuścić AI do zebrania materiału (żółty).", "en": ""}},
"W_W03":{"lvl": "r", "why": {"pl": "Zasady projektowania uniwersalnego sprawdzane bez AI. Zastosowanie w projekcie opisuje efekt W_U08.", "en": ""}},
"W_W04":{"lvl": "r", "why": {"pl": "Zasady pracy i bezpieczeństwa w warsztacie student musi znać sam. Weryfikacja bez AI.", "en": ""}},
"W_W05":{"lvl": "r", "why": {"pl": "Wiedza podstawowa, weryfikowana bez AI. Zastosowanie opisuje efekt W_U06.", "en": ""}},
"W_W06":{"lvl": "r", "why": {"pl": "Wiedza historyczna sprawdzana bez AI, np. w eseju pisanym w sali lub na egzaminie ustnym (przykłady z pkt 3.1 polityki).", "en": ""}},
"W_W07":{"lvl": "y", "why": {"pl": "Przegląd trendów dobrze znosi wsparcie AI we wstępnym researchu, pod warunkiem weryfikacji źródeł i własnej syntezy.", "en": ""}},
"W_W08":{"lvl": "y", "why": {"pl": "Dobre pole do analizy przypadków z udziałem AI, np. autorstwa i praw do wytworów AI (pkt 2.2 polityki). Stanowisko formułuje student.", "en": ""}},
"W_W09":{"lvl": "r", "why": {"pl": "Wiedza teoretyczna sprawdzana bez AI.", "en": ""}},
"W_W10":{"lvl": "y", "why": {"pl": "Eseje i dyskusje mogą korzystać z AI do eksploracji tematu. Teza i argumentacja muszą być własne.", "en": ""}},
"W_W11":{"lvl": "r", "why": {"pl": "Znajomość metod pozyskiwania danych sprawdzana bez AI. W badaniach własnych rozważ żółty (efekt W_U13).", "en": ""}},
"W_W12":{"lvl": "y", "why": {"pl": "Analiza związków teorii z procesem projektowym może korzystać z AI do eksploracji tematu. Interpretacja i wnioski muszą być własne.", "en": ""}},
"W_W13":{"lvl": "y", "why": {"pl": "Analizy rynkowe i biznesowe mogą korzystać z AI jako asystenta. Wnioski weryfikowane w dyskusji.", "en": ""}},
"W_W14":{"lvl": "y", "why": {"pl": "AI może wspierać przygotowanie współpracy, np. rozpoznanie partnerów. Ocenia się rozumienie zasad i własne decyzje.", "en": ""}},
"W_W15":{"lvl": "y", "why": {"pl": "Dobre pole do analizy przypadków z udziałem AI, np. ochrona prawnoautorska wytworów AI (pkt 2.2 polityki).", "en": ""}},
"W_W16":{"lvl": "r", "why": {"pl": "Znajomość metod diagnozowania potrzeb sprawdzana bez AI. Ich zastosowanie w badaniu opisuje efekt W_U10.", "en": ""}},
"W_W17":{"lvl": "r", "why": {"pl": "Wiedza teoretyczna sprawdzana bez AI.", "en": ""}},
"W_W18":{"lvl": "y", "why": {"pl": "Eseje i dyskusje mogą korzystać z AI do eksploracji tematu. Teza i argumentacja muszą być własne.", "en": ""}},
"W_U01":{"lvl": "y", "why": {"pl": "Proces projektowy warto podzielić na etapy: koncepcję i decyzje projektowe student podejmuje sam, a próby i wizualizacje może wspierać AI. Oceniaj proces, nie tylko efekt (pkt 3.2).", "en": ""}},
"W_U02":{"lvl": "y", "why": {"pl": "AI może wspierać research trendów i zbieranie inspiracji. Projekt i jego uzasadnienie należą do studenta.", "en": ""}},
"W_U03":{"lvl": "r", "why": {"pl": "Własna koncepcja projektowa to rdzeń kierunku. Interpretacja założeń i pomysł powinny powstać bez AI. AI można dopuścić na późniejszych etapach realizacji.", "en": ""}},
"W_U04":{"lvl": "r", "why": {"pl": "Umiejętność sprawdzana w pracowni, w pracy z materiałem. AI nie zastępuje tu doświadczenia warsztatowego.", "en": ""}},
"W_U05":{"lvl": "y", "why": {"pl": "AI może pomóc zebrać warianty materiałów i technologii, ale uzasadnienie wyboru jest przedmiotem oceny. Zaplanuj omówienie projektu.", "en": ""}},
"W_U06":{"lvl": "y", "why": {"pl": "Narzędzia generatywne są jedną ze współczesnych metod obrazowania. Tam, gdzie są celem zajęć, rozważ zielony. Przy technikach tradycyjnych wymagaj pracy samodzielnej.", "en": ""}},
"W_U07":{"lvl": "y", "why": {"pl": "AI może podsuwać warianty wizualne. Dobór konwencji i jego uzasadnienie wobec odbiorcy należą do studenta.", "en": ""}},
"W_U08":{"lvl": "y", "why": {"pl": "AI może wspierać analizę potrzeb i dostępności. Decyzje projektowe podejmuje i uzasadnia student (pkt 2.1 polityki).", "en": ""}},
"W_U09":{"lvl": "r", "why": {"pl": "Efekt dotyczy własnej wyobraźni i intuicji twórczej, więc ocenie podlega praca wykonana bez AI.", "en": ""}},
"W_U10":{"lvl": "y", "why": {"pl": "AI może wspierać przygotowanie narzędzi badawczych i porządkowanie materiału. Wnioski są własne. Nie wprowadzaj danych osobowych badanych do niezatwierdzonych narzędzi.", "en": ""}},
"W_U11":{"lvl": "g", "why": {"pl": "Krytyczna ocena wiarygodności źródeł, także treści z AI, to wprost element oceny w pkt 3.2 polityki. Student sam odnajduje i czyta każde źródło.", "en": ""}},
"W_U12":{"lvl": "y", "why": {"pl": "Redakcja i korekta z AI to przykład poziomu żółtego (pkt 3.1). Narracja i jej logika muszą być własne.", "en": ""}},
"W_U13":{"lvl": "y", "why": {"pl": "AI może wspierać research i analizę. Pytania badawcze, wnioski i ich wpływ na projekt formułuje student.", "en": ""}},
"W_U14":{"lvl": "y", "why": {"pl": "Korekta językowa jest przykładem poziomu żółtego w polityce (pkt 3.1). Treść, struktura wywodu i źródła należą do studenta.", "en": ""}},
"W_U15":{"lvl": "r", "why": {"pl": "Kompetencję językową wykazuje się bez tłumaczenia maszynowego. Tłumaczenie z AI to przykład poziomu żółtego, więc może dotyczyć tylko przygotowania.", "en": ""}},
"W_U16":{"lvl": "y", "why": {"pl": "Materiały do prezentacji można przygotować z pomocą AI. Wystąpienie i odpowiedzi na pytania student wykonuje sam, na żywo.", "en": ""}},
"W_U17":{"lvl": "r", "why": {"pl": "Debata i argumentacja na żywo. Przygotowanie może być żółte, ale sama ocena odbywa się bez AI.", "en": ""}},
"W_U18":{"lvl": "y", "why": {"pl": "AI może wspierać organizację pracy. Oceniaj proces: kamienie milowe i historię zmian (pkt 3.2).", "en": ""}},
"W_U19":{"lvl": "r", "why": {"pl": "Kompetencja interpersonalna, oceniana w bezpośredniej interakcji.", "en": ""}},
"W_U20":{"lvl": "g", "why": {"pl": "AI jako tutor wspiera samodzielną naukę. Oceniaj refleksję nad procesem uczenia się.", "en": ""}},
"W_U21":{"lvl": "y", "why": {"pl": "AI może pomóc rozpoznać ścieżki rozwoju i źródła wiedzy. Oceniaj własną refleksję i decyzje.", "en": ""}},
"W_K01":{"lvl": "g", "why": {"pl": "Krytyczna selekcja wyników algorytmu to wprost element oceny w pkt 3.2 polityki.", "en": ""}},
"W_K02":{"lvl": "y", "why": {"pl": "Ocena może obejmować też wyniki uzyskane z AI. Decyzje i krytyczna ocena należą do studenta.", "en": ""}},
"W_K03":{"lvl": "y", "why": {"pl": "AI jako partner do burzy mózgów (pkt 3.1). Uzasadnienie wyboru należy do studenta.", "en": ""}},
"W_K04":{"lvl": "y", "why": {"pl": "AI może wspierać przygotowanie działań. Ocenia się zaangażowanie i realizację.", "en": ""}},
"W_K05":{"lvl": "y", "why": {"pl": "AI jako partner do burzy mózgów (pkt 3.1). Uzasadnienie wyboru należy do studenta.", "en": ""}},
"W_K06":{"lvl": "g", "why": {"pl": "Odpowiedzialność za skutki działań z AI zawsze ponosi użytkownik (pkt 2.2). Odpowiedzialne użycie AI może być wprost oceniane.", "en": ""}},
"W_K07":{"lvl": "y", "why": {"pl": "Rozmowa o tradycjach zawodu może dotyczyć także zmian, które wnosi AI. Stanowisko formułuje student.", "en": ""}},
"W_K08":{"lvl": "g", "why": {"pl": "Odpowiedzialność za skutki działań z AI zawsze ponosi użytkownik (pkt 2.2). Odpowiedzialne użycie AI może być wprost oceniane.", "en": ""}}
},
"reguly":[]
};
})(window.SYLLABAI);
