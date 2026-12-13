window.AI_GUIDE_CATEGORIES = [
  {
    "id": "komunikacja",
    "title": "Jak rozmawiać z osobami studiującymi",
    "description": "Zasady na początku semestru, granice wsparcia i jawność korzystania z AI."
  },
  {
    "id": "ocena",
    "title": "Jak sprawdzać i oceniać pracę",
    "description": "Przeglądy procesu, uzasadnianie decyzji i wyjaśnianie wątpliwości."
  },
  {
    "id": "studiowanie",
    "title": "Jak wspierać uczenie się z AI",
    "description": "Prompty i praktyki dla osób studiujących — zgodnie z zasadami zadania."
  },
  {
    "id": "prowadzenie",
    "title": "Jak przygotowywać zajęcia z AI",
    "description": "Projektowanie zadań, materiały dydaktyczne i asystenci wspierający naukę."
  }
];
window.AI_GUIDE_PRACTICES = [
  {
    "id": "pierwsze-zajecia",
    "category": "komunikacja",
    "title": "Omów zasady na konkretnym zadaniu",
    "lead": "Na pierwszych zajęciach wyjaśnij, jaki zakres użycia AI dopuszczasz i dlaczego. Pokaż zasady na przykładzie zadania, które grupa będzie wykonywać w tym semestrze.",
    "steps": [
      "Wskaż, jaką kompetencję rozwija zadanie i które działania osoba studiująca ma wykonać samodzielnie.",
      "Oddziel zasady dotyczące przygotowania, wykonywania pracy i prezentacji jej rezultatów.",
      "Najważniejsze ustalenia zapisz także w instrukcji zadania. Wytłumacz, jak opisać użycie AI.",
      "Podaj, jakie materiały z kolejnych etapów pracy trzeba przedstawić, np. szkice, wersje robocze lub wyniki testów. Wyjaśnij, jak będą oceniane."
    ],
    "note": "Poniższy tekst jest propozycją do dostosowania. Uzupełnij pola w nawiasach przed przekazaniem grupie.",
    "prompt": "Na tych zajęciach uczymy się [kompetencja]. W zadaniu [nazwa] obowiązuje [światło]. Możesz wykorzystać AI do [dozwolone zastosowania]. Samodzielnie wykonujesz [działania].\n\nOcenimy [kryteria] oraz sposób uzasadnienia decyzji. W ciągu semestru przedstawisz [materiały i terminy przeglądów]. Użycie AI opisz w [miejsce i forma informacji]. Jeśli nie wiesz, czy dane zastosowanie mieści się w zasadach, zapytaj przed rozpoczęciem pracy.",
    "source": ""
  },
  {
    "id": "samodzielny-wysilek",
    "category": "komunikacja",
    "title": "Wyjaśnij sens samodzielnego wysiłku",
    "lead": "Wyjaśnij, dlaczego określone czynności trzeba wykonać samodzielnie. W projektowaniu szkicowanie, pisanie i prototypowanie służą również rozwijaniu pomysłów i rozumieniu problemu.",
    "steps": [
      "Powiąż obowiązek samodzielnej pracy z konkretną umiejętnością, której grupa ma się nauczyć.",
      "Przedstaw zajęcia jako przestrzeń prób i błędów. Zachęcaj do podejmowania własnych decyzji oraz wyciągania wniosków z nieudanych prób.",
      "Poproś o refleksję: czego udało mi się dowiedzieć dzięki samodzielnemu wykonaniu tej czynności?"
    ],
    "note": "Dobieraj wymagania do efektów uczenia się. Wyjaśniaj, dlaczego dana czynność rozwija ocenianą kompetencję, a nie jest tylko dodatkowym utrudnieniem.",
    "prompt": "W tym etapie ważne jest samodzielne [działanie], ponieważ rozwijamy [kompetencja]. Liczy się nie tylko końcowy rezultat, lecz także to, co zauważysz, sprawdzisz i zmienisz podczas pracy. Pokaż próby i uzasadnij decyzje — również wtedy, gdy pierwsze rozwiązanie się nie sprawdziło.",
    "source": ""
  },
  {
    "id": "ujawnienie",
    "category": "komunikacja",
    "title": "Ustal, jak opisywać użycie AI",
    "lead": "Ogólne zdanie „korzystano z AI” nie wyjaśnia, co zrobiło narzędzie, a co osoba studiująca. Ustal formę opisu odpowiednią do pracy: podpis, planszę, sekcję raportu lub załącznik.",
    "steps": [
      "Poproś o nazwę narzędzia, cel i zakres jego użycia oraz wskazanie elementów pracy, których dotyczyło.",
      "Poproś o opis własnych zmian oraz sposobu sprawdzenia rezultatu.",
      "Wybranych promptów i wyników wymagaj wtedy, gdy pomagają ocenić sposób pracy lub umiejętność korzystania z AI."
    ],
    "note": "Poniższy tekst można dostosować do zadania. Zakres obowiązku deklaracji i wyjątek dotyczący standardowych narzędzi opisuje pkt 2.3 polityki. Oznaczenie hiperrealistycznego materiału syntetycznego to dodatkowy obowiązek opisany w pkt 2.5.",
    "prompt": "Informacja o wykorzystaniu AI\n\nNarzędzie: [nazwa, w razie potrzeby model lub wersja].\nCel i zakres: [do czego wykorzystano narzędzie].\nElementy pracy: [których części dotyczyło wsparcie].\nWłasny wkład i weryfikacja: [co zmieniono, sprawdzono i odrzucono; jakie decyzje podjęto samodzielnie].\n\nOdpowiadam za ostateczną postać pracy i zgodność wykorzystania AI z zasadami tego zadania.",
    "source": ""
  },
  {
    "id": "dostepnosc",
    "category": "komunikacja",
    "title": "Sprawdź dostęp, zanim wprowadzisz wymaganie",
    "lead": "Jeśli zadanie wymaga AI, upewnij się, że cała grupa może je wykonać w porównywalnych warunkach. Nie uzależniaj oceny od posiadania prywatnej subskrypcji.",
    "steps": [
      "Przed zadaniem sprawdź, do jakich narzędzi grupa ma dostęp, jakie obowiązują limity i warunki korzystania.",
      "Jeśli potrzebne narzędzie nie jest dostępne dla wszystkich, zapewnij dostęp lub dostosuj sposób wykonania zadania i kryteria oceny.",
      "Przypomnij zasady ochrony danych i poufnych materiałów."
    ],
    "note": "Przed użyciem danych osobowych lub poufnych materiałów potwierdź w dziale IT, czy wybrane narzędzie jest do tego autoryzowane. Sama nazwa usługi nie przesądza o warunkach przetwarzania danych.",
    "prompt": "",
    "source": ""
  },
  {
    "id": "przeglady",
    "category": "ocena",
    "title": "Zaplanuj krótkie przeglądy procesu",
    "lead": "Ustal kilka momentów w ciągu semestru, w których sprawdzisz rozwój pracy. Podczas przeglądów rozmawiaj o decyzjach, zmianach i trudnościach. Materiały dobierz tak, by pomagały ocenić uczenie się, a nie tylko dokumentowały aktywność.",
    "steps": [
      "Na wczesnym etapie można omówić problem, założenia i pierwsze szkice.",
      "Podczas kolejnego przeglądu można porównać warianty, testy lub prototypy oraz uzasadnienia zmian.",
      "Przy zakończeniu pracy można omówić wybór rozwiązania i jego ograniczenia. To przykładowy podział — dostosuj go do zajęć."
    ],
    "note": "Dokumentacją może być szkicownik, zdjęcia makiety, wersje robocze, historia pliku, repozytorium kodu lub wybrane interakcje z AI. Jeśli brakuje materiału potrzebnego do oceny procesu, poproś o wyjaśnienie. Sam brak określonego rodzaju dokumentacji nie rozstrzyga o niesamodzielności.",
    "prompt": "Na przegląd przygotuj:\n1. Aktualny problem i założenia.\n2. Dwa istotne warianty lub etapy pracy.\n3. Jedną decyzję: co zmieniono i dlaczego?\n4. Informację, gdzie użyto AI i jak sprawdzono rezultat, jeśli dotyczy.\n5. Następny krok i pytanie, na które szukasz odpowiedzi.",
    "source": ""
  },
  {
    "id": "obrona",
    "category": "ocena",
    "title": "Sprawdzaj rozumienie przez uzasadnienie decyzji",
    "lead": "Krótka rozmowa o pracy semestralnej pozwala sprawdzić, czy osoba studiująca rozumie zastosowane rozwiązanie i potrafi uzasadnić je w odniesieniu do kryteriów zadania.",
    "steps": [
      "Zapytaj o konkretną decyzję oraz o rozwiązanie, które odrzucono.",
      "Powiąż pytania z efektem uczenia się i kryteriami podanymi w instrukcji.",
      "Poproś o wyjaśnienie ograniczenia projektu, zauważonego błędu lub sposobu sprawdzenia rezultatów."
    ],
    "note": "Forma rozmowy powinna umożliwiać wykazanie kompetencji. Oceniaj rozumienie i argumentację zgodnie z kryteriami, nie samą płynność wypowiedzi czy poziom stresu.",
    "prompt": "Pytania do omówienia projektu:\n• Jakie dane lub obserwacje doprowadziły Cię do tego rozwiązania?\n• Dlaczego wybrano ten wariant?\n• Co było wynikiem działania narzędzia, a co Twoją decyzją?\n• Co sprawdzono i w jaki sposób?\n• Jakie ograniczenie ma rozwiązanie i co należałoby zbadać dalej?",
    "source": ""
  },
  {
    "id": "bibliografia",
    "category": "ocena",
    "title": "Ustal zasady weryfikacji bibliografii",
    "lead": "Osoba oddająca pracę odpowiada za to, czy przywołane źródła istnieją i zostały poprawnie wykorzystane. Na początku semestru wyjaśnij, jak je sprawdzać i jak będziecie postępować w razie błędów.",
    "steps": [
      "Wymagaj sprawdzenia autora, tytułu, daty i miejsca publikacji każdej pozycji bibliografii.",
      "Sprawdź w oryginalnym źródle, czy cytat jest wierny oraz czy publikacja rzeczywiście potwierdza informację, dla której została przywołana. Opis lub streszczenie podane przez AI nie wystarczą.",
      "Wyjaśnij sposób poprawy błędów i konsekwencje wynikające z zasad zaliczenia."
    ],
    "note": "Nieistniejące źródło wymaga wyjaśnienia i poprawy, ale samo w sobie nie dowodzi użycia AI. Zasady poprawiania błędów oraz ich wpływ na ocenę powinny być wcześniej znane osobom studiującym i zgodne z zasadami zaliczenia.",
    "prompt": "Przed oddaniem pracy sprawdź każdą pozycję bibliografii: czy istnieje, czy jej dane są poprawne i czy rzeczywiście potwierdza informację, dla której ją przywołujesz. Cytaty sprawdź w oryginalnym źródle. Odpowiadasz za rzetelność bibliografii także wtedy, gdy pozycje podpowiedziało AI.",
    "source": ""
  },
  {
    "id": "watpliwosci",
    "category": "ocena",
    "title": "Wyjaśniaj wątpliwości na podstawie konkretów",
    "lead": "Jeśli masz wątpliwości dotyczące pracy, wskaż konkretny problem i odnieś go do instrukcji zadania. Ustal, czy chodzi o błąd merytoryczny, niewykazanie wymaganej kompetencji, czy możliwe przekroczenie zasad korzystania z AI.",
    "steps": [
      "Wskaż fragment pracy lub decyzję, które wymagają wyjaśnienia.",
      "Poproś o omówienie sposobu przygotowania pracy i materiały, które pomogą sprawdzić jej przebieg.",
      "Porównaj wyjaśnienie z kryteriami oceny i opisanym zakresem użycia AI. Dalsze działania podejmuj zgodnie z zasadami uczelni i zaliczenia."
    ],
    "note": "Styl tekstu ani wynik automatycznego detektora nie powinny być jedyną podstawą rozstrzygnięcia o naruszeniu. Skup się na tym, co można sprawdzić w pracy, dokumentacji i rozmowie z osobą studiującą.",
    "prompt": "W pracy pojawia się [konkretny problem]. Chcę wyjaśnić sposób przygotowania tego fragmentu i sprawdzić osiągnięcie [efekt]. Proszę o omówienie [decyzja / metoda] oraz przedstawienie [adekwatne materiały procesu]. Odniesiemy to do zasad podanych w instrukcji zadania.",
    "source": ""
  },
  {
    "id": "recenzent",
    "category": "studiowanie",
    "title": "Poproś AI o krytykę projektu według kryteriów",
    "lead": "Jeśli zasady zadania na to pozwalają, poproś AI o krytykę własnej koncepcji według określonych kryteriów. Ważna jest kolejność: najpierw opracuj pomysł samodzielnie, dopiero potem poznaj odpowiedź modelu.",
    "steps": [
      "Zanim otworzysz czat, zapisz własną koncepcję i uzasadnij jej najważniejsze założenia. Dzięki temu punktem wyjścia będą Twoje pomysły, a nie sugestie AI.",
      "Następnie poproś o pytania, kontrargumenty i wskazanie brakujących informacji.",
      "Sprawdź uwagi w odniesieniu do wyników badań i kryteriów zadania. Zapisz, które przyjmujesz, a które odrzucasz — i dlaczego."
    ],
    "note": "Symulowana przez AI perspektywa użytkownika nie zastępuje badań z rzeczywistymi osobami.",
    "prompt": "Oceń moją koncepcję: [opis bez danych poufnych].\nKryteria: [kryteria zadania].\nWskaż słabe założenia, brakujące informacje i możliwe skutki dla użytkowników. Oddziel obserwacje od przypuszczeń. Nie projektuj rozwiązania za mnie. Zadaj pięć pytań, które pomogą mi samodzielnie poprawić koncepcję.",
    "source": ""
  },
  {
    "id": "lektura",
    "category": "studiowanie",
    "title": "Używaj streszczenia do orientacji, wracaj do źródła",
    "lead": "Streszczenie może pomóc wstępnie ocenić, czy tekst dotyczy interesującego Cię zagadnienia. Jeśli źródło jest ważne dla Twojej pracy, przeczytaj je samodzielnie i sprawdź kluczowe fragmenty.",
    "steps": [
      "Zanim skorzystasz z AI, samodzielnie zapisz pytanie, na które szukasz odpowiedzi w tekście. To Ty wyznaczasz cel lektury; model nie powinien decydować za Ciebie, co jest istotne.",
      "W źródle odszukaj argumenty, dane i ograniczenia odnoszące się do tego pytania.",
      "Oddziel to, co rzeczywiście napisał autor, od własnej interpretacji i interpretacji zaproponowanej przez model."
    ],
    "note": "Stosuj tę praktykę w zakresie dopuszczonym dla zadania. Wskazania fragmentów i cytaty podane przez AI sprawdź w oryginalnym źródle.",
    "prompt": "Pracuj wyłącznie na udostępnionym materiale. Szukam odpowiedzi na pytanie: [pytanie]. Wskaż fragmenty istotne dla tego pytania i ich lokalizację w źródle. Oddziel tezy autora, dane i interpretacje. Gdy materiał nie daje odpowiedzi, napisz to wprost. Nie uzupełniaj luk domysłami. Wszystkie wskazania sprawdzę w oryginale.",
    "source": ""
  },
  {
    "id": "pytania",
    "category": "studiowanie",
    "title": "Ucz się przez pytania, nie tylko gotowe odpowiedzi",
    "lead": "Możesz ustawić rozmowę z AI tak, by model zadawał pytania i podsuwał stopniowe wskazówki. Celem jest samodzielne dojście do rozwiązania, a następnie sprawdzenie wiedzy bez pomocy narzędzia.",
    "steps": [
      "Samodzielnie określ, czego chcesz się nauczyć i co już wiesz.",
      "Wklej poniższą instrukcję na początku pojedynczego wątku czatu. Jeśli chcesz korzystać z niej wielokrotnie, możesz zapisać ją jako stałą instrukcję własnego asystenta, np. Gema w Gemini.",
      "Poproś o jedno pytanie naraz oraz wskazówki zamiast gotowego rozwiązania.",
      "Na końcu wykonaj podobne zadanie bez podpowiedzi. Wyjaśnienia modelu sprawdź w materiałach z zajęć."
    ],
    "note": "Instrukcja nie gwarantuje, że model zawsze powstrzyma się od podania odpowiedzi. W zadaniu ocenianym nadal obowiązują zasady ustalone przez osobę prowadzącą.",
    "prompt": "Pomóż mi zrozumieć [zagadnienie]. Nie podawaj gotowego rozwiązania. Najpierw zapytaj, co już wiem. Zadawaj po jednym pytaniu i czekaj na moją odpowiedź. Jeśli popełnię błąd, daj krótką wskazówkę i poproś o kolejną próbę. Gdy poproszę o samą odpowiedź, zaproponuj najpierw pytanie pomocnicze. Zaznaczaj niepewność i nie wymyślaj faktów. Na końcu zaproponuj podobne zadanie do samodzielnego wykonania.",
    "source": ""
  },
  {
    "id": "przetworzenie",
    "category": "studiowanie",
    "title": "Pokaż, jak przetworzono wynik AI",
    "lead": "Jeśli AI jest dozwolone, pokaż, co powstało z jego udziałem oraz co zostało zmienione i zweryfikowane przez Ciebie. Wybierz materiały, które pokazują ważne decyzje, zamiast dołączać przypadkowy zbiór zrzutów.",
    "steps": [
      "Zachowaj wybrany prompt i rezultat istotny dla procesu.",
      "Przedstaw własną wersję oraz zmiany, które mają znaczenie dla zadania.",
      "Uzasadnij selekcję, poprawki i sposób weryfikacji."
    ],
    "note": "Opisanie użycia AI nie oznacza, że każde zastosowanie było dozwolone. Korzystaj z narzędzia wyłącznie w zakresie określonym w instrukcji zadania.",
    "prompt": "Moja refleksja nad użyciem AI\n\n1. Do czego potrzebne było wsparcie?\n2. Co zaproponowało narzędzie?\n3. Co przyjęto, zmieniono i odrzucono — dlaczego?\n4. Jak sprawdzono poprawność i przydatność?\n5. Jakie decyzje pozostają moim wkładem?\n6. Czego nauczył mnie ten proces?",
    "source": ""
  },
  {
    "id": "projektowanie-zadania",
    "category": "prowadzenie",
    "title": "Sprawdź zadanie w odniesieniu do efektu",
    "lead": "Jeśli chcesz, możesz wykorzystać AI do sprawdzenia jasności instrukcji zadania i rozważenia sposobów oceny. Ostateczny wybór zasad użycia AI oraz kryteriów pozostaje po stronie osoby prowadzącej.",
    "steps": [
      "Podaj rzeczywisty efekt uczenia się, opis zadania i przewidywane warunki.",
      "Poproś o rozróżnienie ocenianej kompetencji i czynności pomocniczych.",
      "Sprawdź propozycje z polityką uczelni oraz własnymi celami dydaktycznymi."
    ],
    "note": "Model nie zatwierdza zgodności zadania z polityką uczelni. Przekaż mu aktualne wymagania i sprawdź propozycje. Klasyfikację oraz jej uzasadnienie ustalasz samodzielnie.",
    "prompt": "Efekt uczenia się: [treść].\nZadanie: [opis].\nWarunki: [warunki].\nPrzeanalizuj, które działania rozwijają i sprawdzają ten efekt, a które są pomocnicze. Wskaż niejasności w instrukcji. Zaproponuj materiały procesu i pytania do sprawdzenia rozumienia. Nie podejmuj za mnie decyzji o zasadach AI — wskaż kwestie wymagające mojego rozstrzygnięcia.",
    "source": ""
  },
  {
    "id": "asystent",
    "category": "prowadzenie",
    "title": "Przygotuj asystenta opartego na materiałach zajęć",
    "lead": "Asystent oparty na materiałach zajęć może zadawać pytania i odsyłać do wskazanych źródeł. Zanim przekażesz go grupie, sprawdź jego odpowiedzi i sposób reagowania na prośby o gotowe rozwiązanie.",
    "steps": [
      "Wybierz materiały, które wolno udostępnić w danym narzędziu, i określ zakres tematyczny asystenta.",
      "Zapisz w jego stałej instrukcji, kiedy ma zadawać pytania, proponować wskazówki lub przyznawać, że brakuje informacji.",
      "Przetestuj pytania spoza zakresu oraz prośby o rozwiązanie zadania zaliczeniowego. Poinformuj grupę, że rozmawia z AI."
    ],
    "note": "Stała instrukcja nie gwarantuje poprawnych odpowiedzi. Ustal sposób zgłaszania błędów i samodzielnie weryfikuj istotne informacje. Asystent nie podejmuje decyzji o ocenach.",
    "prompt": "Jesteś asystentem wspierającym naukę [temat]. Pracuj na wskazanych materiałach: [materiały]. Najpierw zapytaj o tok rozumowania. Zadawaj jedno pytanie naraz. Proponuj stopniowe wskazówki i odsyłaj do odpowiednich fragmentów źródeł. Gdy brakuje danych, zaznacz to. Nie wystawiaj ocen. Przypominaj, że jesteś narzędziem AI, a informacje trzeba weryfikować.",
    "source": ""
  },
  {
    "id": "materialy",
    "category": "prowadzenie",
    "title": "Weryfikuj materiały dydaktyczne przygotowane z AI",
    "lead": "AI możesz wykorzystać do roboczej struktury zajęć, pytań do dyskusji lub wariantów przykładów. Przed przekazaniem materiałów grupie sprawdź ich treść i przydatność dla celu zajęć.",
    "steps": [
      "Zacznij od efektów uczenia się, dostępnego czasu i wiedzy, z którą osoby studiujące przychodzą na zajęcia.",
      "Zweryfikuj fakty, źródła, instrukcje i odpowiedzi do ćwiczeń.",
      "Sprawdź, czy materiał jest zrozumiały, dostępny i pozbawiony stereotypów oraz czy masz prawo wykorzystać zawarte w nim teksty, obrazy i inne treści. Opisz użycie AI zgodnie z polityką uczelni."
    ],
    "note": "Atrakcyjna forma nie zastępuje rzetelności. Przy materiałach wizualnych sprawdź także, czy ilustracja nie przedstawia błędnego działania, fałszywych danych lub nieistniejącego obiektu jako rzeczywistego.",
    "prompt": "Przygotuj roboczą propozycję ćwiczenia dla [grupa]. Efekt: [efekt]. Czas: [czas]. Materiały: [wskazane materiały]. Zaproponuj instrukcję, pytania do omówienia i kryteria obserwacji uczenia się. Wskaż założenia i elementy wymagające weryfikacji. Nie wymyślaj źródeł ani danych przedstawianych jako rzeczywiste.",
    "source": ""
  },
  {
    "id": "symulacje",
    "category": "prowadzenie",
    "title": "Oddziel symulację od danych z badań",
    "lead": "AI może pomóc przygotować fikcyjny scenariusz, opis sytuacji lub przykład do ćwiczenia. W instrukcji ćwiczenia i bezpośrednio przy udostępnianym materiale zaznacz, że został wymyślony lub wygenerowany — nie pochodzi z rzeczywistego badania.",
    "steps": [
      "Określ cel ćwiczenia, grupę odbiorców, język i wymagania dotyczące scenariusza.",
      "Sprawdź, czy opis nadaje się do ćwiczenia, brzmi naturalnie i nie powiela stereotypów.",
      "Umieść informację o fikcyjnym lub syntetycznym charakterze przy samym opisie, ilustracji lub nagraniu. Nie ograniczaj jej do promptu widocznego tylko dla Ciebie.",
      "Na zajęciach wyjaśnij, że przykład służy ćwiczeniu metody, a nie potwierdzeniu potrzeb lub zachowań rzeczywistych użytkowników."
    ],
    "note": "Wygenerowana persona, wypowiedź lub „wywiad” nie są danymi z badania z udziałem rzeczywistych osób. Wnioski z pracy na takim materiale nie zastępują wyników badań użytkowników.",
    "prompt": "Przygotuj fikcyjny opis sytuacji do ćwiczenia [cel]. Odbiorcy: [grupa]. Kryteria: [kryteria]. Nie wykorzystuj danych rzeczywistych osób. Na początku opisu umieść oznaczenie: „Fikcyjny materiał do ćwiczenia, przygotowany przy wsparciu AI. Nie pochodzi z badania z udziałem rzeczywistych osób”. Wskaż założenia scenariusza i elementy wymagające sprawdzenia przed przekazaniem grupie.",
    "source": ""
  }
];
