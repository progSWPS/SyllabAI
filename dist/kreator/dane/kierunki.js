/* Lista kierunków obsługiwanych przez kreator. EDYTOWANE RĘCZNIE.
   id – identyfikator; lang – język wykładowy (domyślny język wpisów); dane – nazwa pliku w dane/kierunki/
   (wczytywane są <dane>.js – generowany – i <dane>-podpowiedzi.js – ręczny); name – nazwa PL/EN; specs – specjalności. */
window.SYLLABAI=window.SYLLABAI||{};
(function(S){
S.kierunki=[
  {id:"inf1-pl", lang:"pl", dane:"informatyka",
   name:{pl:"Informatyka – I stopień, profil praktyczny (j. polski)", en:"Informatyka (Computer Science) – first cycle, practical profile (Polish-taught)"},
   specs:{cyber:{pl:"Cyberbezpieczeństwo",en:"Cybersecurity"}, ai:{pl:"Sztuczna inteligencja i uczenie maszynowe",en:"Artificial Intelligence and Machine Learning"}}},
  {id:"cs1-en", lang:"en", dane:"informatyka",
   name:{pl:"Computer Science – I stopień, profil praktyczny (j. angielski)", en:"Computer Science – first cycle, practical profile (English-taught)"},
   specs:{cyber:{pl:"Cyberbezpieczeństwo",en:"Cybersecurity"}, ai:{pl:"Sztuczna inteligencja i uczenie maszynowe",en:"Artificial Intelligence and Machine Learning"}}}
];
})(window.SYLLABAI);
