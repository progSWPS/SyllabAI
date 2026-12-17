/* Lista kierunków obsługiwanych przez kreator. EDYTOWANE RĘCZNIE.
   id – identyfikator; lang – język wykładowy (domyślny język wpisów); dane – nazwa pliku w dane/kierunki/
   (wczytywane są <dane>.js – generowany – i <dane>-podpowiedzi.js – ręczny); name – nazwa PL/EN; specs – specjalności.
   jezyki – wersje językowe strony, w których kierunek jest widoczny (domyślnie ["pl","en"]);
   tryby – tryby kreatora (domyślnie ["prosty","zaawansowany"]). Kierunek bez kart przedmiotów ma tylko tryb prosty:
   można wybrać jego efekty kierunkowe, ale nie przedmiot. Po dodaniu kart dopisz "zaawansowany". */
window.SYLLABAI=window.SYLLABAI||{};
(function(S){
S.kierunki=[
  {id:"inf1-pl", lang:"pl", dane:"informatyka",
   name:{pl:"Informatyka – I stopień, profil praktyczny (j. polski)", en:"Informatyka (Computer Science) – first cycle, practical profile (Polish-taught)"},
   specs:{cyber:{pl:"Cyberbezpieczeństwo",en:"Cybersecurity"}, ai:{pl:"Sztuczna inteligencja i uczenie maszynowe",en:"Artificial Intelligence and Machine Learning"}}},
  {id:"cs1-en", lang:"en", dane:"informatyka",
   name:{pl:"Computer Science – I stopień, profil praktyczny (j. angielski)", en:"Computer Science – first cycle, practical profile (English-taught)"},
   specs:{cyber:{pl:"Cyberbezpieczeństwo",en:"Cybersecurity"}, ai:{pl:"Sztuczna inteligencja i uczenie maszynowe",en:"Artificial Intelligence and Machine Learning"}}},
  /* Kierunki bez kart przedmiotów i bez angielskich tekstów efektów (stan 12.2026): tylko tryb prosty, tylko wersja PL. */
  {id:"wzr1-pl", lang:"pl", dane:"wzornictwo-1st", jezyki:["pl"], tryby:["prosty"],
   name:{pl:"Wzornictwo – I stopień, profil praktyczny", en:"Wzornictwo – I stopień, profil praktyczny"},
   specs:{komunikat:{pl:"Komunikat",en:"Message"}, obiekt:{pl:"Obiekt",en:"Object"}, przestrzen:{pl:"Przestrzeń",en:"Space"}}},
  {id:"wzr2-pl", lang:"pl", dane:"wzornictwo-2st", jezyki:["pl"], tryby:["prosty"],
   name:{pl:"Wzornictwo – II stopień, profil praktyczny", en:"Wzornictwo – II stopień, profil praktyczny"},
   specs:{}},
  {id:"pi1-pl", lang:"pl", dane:"psychologia-i-informatyka", jezyki:["pl"], tryby:["prosty"],
   name:{pl:"Psychologia i informatyka – I stopień, profil praktyczny", en:"Psychologia i informatyka – I stopień, profil praktyczny"},
   specs:{ux:{pl:"Badania doświadczeń użytkownika (UX research)",en:"UX research"}, ai:{pl:"Sztuczna inteligencja",en:"Artificial intelligence"}, ezdrowie:{pl:"E-zdrowie: Interwencje Internetowe",en:"E-health: Internet Interventions"}}}
];
})(window.SYLLABAI);
