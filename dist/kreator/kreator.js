/* SyllabAI – kreator wpisów o użyciu AI do sylabusów: LOGIKA. Dane i teksty są w dane/ (zob. dane/kierunki.js). */
(function(){
"use strict";
const ROOT=document.getElementById("kreator");
if(!ROOT)return;
/* Etykiety „3.1” (przykład z tabeli 3.1 polityki) przy zakresach użycia AI: domyślnie ukryte.
   Do debugowania: dodaj ?kreator-pkt=1 do adresu strony albo ustaw tu true. */
const POL_MARKS=/[?&]kreator-pkt=1(&|$)/.test(location.search);
const BASE=new URL(".",(document.currentScript&&document.currentScript.src)||location.href).href;
function loadScript(src){return new Promise((ok,fail)=>{const el=document.createElement("script");el.src=BASE+src;el.onload=ok;el.onerror=()=>fail(new Error(src));document.head.appendChild(el);});}
(async function(){
  try{
    for(const f of ["dane/teksty.js","dane/metody.js","dane/kierunki.js"]) await loadScript(f);
    const kier=[...new Set(window.SYLLABAI.kierunki.map(k=>k.dane))];
    for(const k of kier){await loadScript("dane/kierunki/"+k+".js");await loadScript("dane/kierunki/"+k+"-podpowiedzi.js");}
    start();
  }catch(e){
    ROOT.innerHTML='<p role="alert">'+((document.documentElement.lang||"").startsWith("en")?"The builder could not load its data: ":"Nie udało się wczytać danych kreatora: ")+String(e.message).replace(/[<&]/g,"")+"</p>";
  }
})();

function start(){
const D=window.SYLLABAI;
const LV=D.teksty.poziomy, SYM=D.teksty.znaczniki, CAPS=D.teksty.nazwyWpisu, POLICY=D.teksty.polityka, T=D.teksty.zaawansowany, ST=D.teksty.prosty;
const VERIF=D.slowniki.weryfikacja, USES=D.slowniki.zakresy, DOCS=D.slowniki.dokumentacja, TASKS=D.slowniki.zadania;
const M16=D.metody, SUSES=D.zakresyProste;
/* zdanie o lekturze źródeł przy zakresie „research” (uwaga Niny, 12.2026) */
const SRC_NOTE={pl:"Źródła wskazane przez AI osoba studiująca sama odnajduje i czyta; to ona, nie AI, decyduje o ich użyciu. Nieistniejące źródła wymagają wyjaśnienia i poprawy, a ich wpływ na ocenę określają zasady zaliczenia.",en:"The student must find and read every source suggested by AI and decides, not the AI, whether to use it. Non-existent sources must be explained and corrected; their effect on the grade follows the course assessment rules."};
const PROGRAMS=D.kierunki.map(k=>({id:k.id,lang:k.lang,outcomes:k.dane,courses:k.dane,name:k.name,specs:k.specs||{},jezyki:k.jezyki||["pl","en"],tryby:k.tryby||["prosty","zaawansowany"]}));
/* Kierunki widoczne w danej wersji językowej strony i trybie (kierunek bez kart przedmiotów: tylko tryb prosty, zob. dane/kierunki.js). */
const progsFor=tryb=>PROGRAMS.filter(p=>p.jezyki.includes(S.ui)&&p.tryby.includes(tryb));
const OUTCOME_SETS={}, COURSE_SETS={};
for(const k of new Set(D.kierunki.map(x=>x.dane))){
  const dd=(D.dane||{})[k]||{efekty:[],przedmioty:[]}, pp=(D.podpowiedzi||{})[k]||{efekty:{}};
  OUTCOME_SETS[k]=dd.efekty.map(e=>Object.assign({lvl:"r",why:{pl:"",en:""}},e,pp.efekty[e.id]||{}));
  COURSE_SETS[k]=dd.przedmioty;
}
/* Sugestia poziomu: podpowiedź dla efektu, z regułami zależnymi od semestru przedmiotu. */
function suggestFor(code,course){
  const o=outById(code); if(!o) return null;
  const pp=(D.podpowiedzi||{})[prog().outcomes]||{};
  for(const r of (pp.reguly||[])) if(r.efekt===code&&course&&course.sem>=r.odSemestru) return r.poziom;
  return o.lvl;
}
ROOT.innerHTML="    <div class=\"kr-top\">\n    <div class=\"kr-field\">\n      <span class=\"kr-lab\" id=\"kr-t-mode\"></span>\n      <div class=\"kr-seg\" role=\"group\" id=\"kr-modeseg\">\n        <button type=\"button\" data-mode=\"simple\" id=\"kr-mode-simple\"></button>\n        <button type=\"button\" data-mode=\"adv\" id=\"kr-mode-adv\"></button>\n      </div>\n    </div>\n</div>\n  <details class=\"kr-help\" id=\"kr-help\">\n    <summary id=\"kr-t-help\"></summary>\n    <div class=\"kr-help-body\" id=\"kr-helpbody\"></div>\n  </details>\n  <div class=\"kr-main\" id=\"kr-simpleMain\">\n    <div class=\"kr-col\">\n      <section class=\"kr-step\" aria-labelledby=\"kr-ss1h\">\n        <div class=\"kr-step-h\"><span class=\"kr-step-n\">1</span><div><h3 id=\"kr-ss1h\"></h3><p class=\"kr-sub\" id=\"kr-ss1s\"></p></div></div>\n        <div class=\"kr-field kr-course\"><label for=\"kr-sCourse\" id=\"kr-t-sCourse\"></label><input type=\"text\" id=\"kr-sCourse\" autocomplete=\"off\"></div>\n        <label class=\"kr-opt\" id=\"kr-sShowLvWrap\"><input type=\"checkbox\" id=\"kr-sShowLv\"><span id=\"kr-t-sShowLv\"></span></label>\n        <div class=\"kr-mcards\" id=\"kr-mcards\"></div>\n      </section>\n      <section class=\"kr-step\" aria-labelledby=\"kr-ss2h\" id=\"kr-sStep2\">\n        <div class=\"kr-step-h\"><span class=\"kr-step-n\">2</span><div><h3 id=\"kr-ss2h\"></h3><p class=\"kr-sub\" id=\"kr-ss2s\"></p></div></div>\n        <div id=\"kr-sSuggest\"></div>\n        <div class=\"kr-levels\" id=\"kr-sLevels\"></div>\n      </section>\n      <section class=\"kr-step\" aria-labelledby=\"kr-ss3h\" id=\"kr-sStep3\">\n        <div class=\"kr-step-h\"><span class=\"kr-step-n\">3</span><div><h3 id=\"kr-ss3h\"></h3><p class=\"kr-sub\" id=\"kr-ss3s\"></p></div></div>\n        <div class=\"kr-grid2 kr-eq\">\n          <div class=\"kr-field\"><label for=\"kr-sName\" id=\"kr-t-sName\"></label><input type=\"text\" id=\"kr-sName\" list=\"kr-sNameList\" autocomplete=\"off\" aria-describedby=\"kr-t-sNameHint\"><datalist id=\"kr-sNameList\"></datalist><p class=\"kr-small kr-muted kr-fhint\" id=\"kr-t-sNameHint\"></p></div>\n          <div class=\"kr-field\"><label for=\"kr-sStage\" id=\"kr-t-sStage\"></label><input type=\"text\" id=\"kr-sStage\" autocomplete=\"off\" aria-describedby=\"kr-t-sStageHint\"><p class=\"kr-small kr-muted kr-fhint\" id=\"kr-t-sStageHint\"></p></div>\n        </div>\n        <div class=\"kr-field\" id=\"kr-sYuWrap\"><span class=\"kr-lab\" id=\"kr-t-sYu\"></span><div class=\"kr-opts\" id=\"kr-sYu\"></div></div>\n        <div class=\"kr-field\" id=\"kr-sGuWrap\"><span class=\"kr-lab\" id=\"kr-t-sGu\"></span><div class=\"kr-opts\" id=\"kr-sGu\"></div></div>\n        <div class=\"kr-field\" id=\"kr-sOwnWrap\"><label for=\"kr-sOwn\" id=\"kr-t-sOwn\"></label><textarea id=\"kr-sOwn\" rows=\"2\"></textarea></div>\n        <div class=\"kr-opts\" id=\"kr-sExtra\"></div>\n        <details class=\"kr-sub-d\" id=\"kr-sOutDetails\">\n          <summary id=\"kr-t-sOut\"></summary>\n          <div class=\"kr-sub-body\">\n            <p class=\"kr-small kr-muted\" id=\"kr-t-sOutNote\"></p>\n            <div class=\"kr-field\"><label for=\"kr-sProg\" id=\"kr-t-sProg\"></label><select id=\"kr-sProg\"></select></div>\n            <div class=\"kr-selrow\" id=\"kr-sOutChips\"></div>\n            <div class=\"kr-field\" id=\"kr-sOsearchWrap\"><label for=\"kr-sOsearch\" id=\"kr-t-sSearch\"></label>\n              <div class=\"kr-ofilters\"><input type=\"search\" id=\"kr-sOsearch\" autocomplete=\"off\" aria-describedby=\"kr-sOcount\"><div class=\"kr-row\" role=\"group\" id=\"kr-sCatfilters\"></div></div>\n              <p class=\"kr-small kr-muted kr-ocount\" id=\"kr-sOcount\" aria-live=\"polite\"></p>\n              <div class=\"kr-olist\" id=\"kr-sOlist\"></div>\n            </div>\n            <div id=\"kr-sOutHints\"></div>\n          </div>\n        </details>\n      </section>\n    </div>\n    <div class=\"kr-col kr-out\">\n      <section class=\"kr-panel\" aria-labelledby=\"kr-ss4h\">\n        <div class=\"kr-panel-b\">\n          <div class=\"kr-step-h\"><span class=\"kr-step-n\">4</span><div><h3 id=\"kr-ss4h\"></h3><p class=\"kr-sub\" id=\"kr-ss4s\"></p></div></div>\n          <div class=\"kr-field\"><label for=\"kr-sOutlang\" id=\"kr-t-sOutlang\"></label><select id=\"kr-sOutlang\"></select></div>\n        </div>\n        <div class=\"kr-tabs\" id=\"kr-sTabs\"></div>\n        <div class=\"kr-panel-b\">\n          <div class=\"kr-scroll\" role=\"region\" aria-labelledby=\"kr-ss4h\" tabindex=\"0\">\n          <p class=\"kr-where\" id=\"kr-sWhere\"></p>\n            <div class=\"kr-textout\" id=\"kr-sText\" tabindex=\"0\"></div>\n            <div class=\"kr-hintbox\" id=\"kr-sVar\" hidden></div>\n          </div>\n          <div class=\"kr-row\">\n            <button type=\"button\" class=\"kr-btn\" id=\"kr-sCopy\"></button>\n            <button type=\"button\" class=\"kr-btn kr-primary\" id=\"kr-sAdd\"></button>\n          </div>\n        </div>\n      </section>\n    </div>\n  </div>\n  <div class=\"kr-main\" id=\"kr-advMain\">\n    <div class=\"kr-col\">\n      <section class=\"kr-step\" aria-labelledby=\"kr-s1h\">\n        <div class=\"kr-step-h\"><span class=\"kr-step-n\">1</span><div><h3 id=\"kr-s1h\"></h3><p class=\"kr-sub\" id=\"kr-s1s\"></p></div></div>\n        <div class=\"kr-grid2\">\n          <div class=\"kr-field\"><label for=\"kr-program\" id=\"kr-t-program\"></label><select id=\"kr-program\"></select></div>\n          <div class=\"kr-field\"><label for=\"kr-outlang\" id=\"kr-t-outlang\"></label><select id=\"kr-outlang\"></select></div>\n        </div>\n        <div class=\"kr-field\"><label for=\"kr-course\" id=\"kr-t-course\"></label><select id=\"kr-course\"></select></div>\n        <div class=\"kr-field\" id=\"kr-customWrap\"><label for=\"kr-customCourse\" id=\"kr-t-customCourse\"></label><input type=\"text\" id=\"kr-customCourse\" autocomplete=\"off\"></div>\n        <div id=\"kr-cinfo\"></div>\n      </section>\n      <section class=\"kr-step\" aria-labelledby=\"kr-s2h\">\n        <div class=\"kr-step-h\"><span class=\"kr-step-n\">2</span><div><h3 id=\"kr-s2h\"></h3><p class=\"kr-sub\" id=\"kr-s2s\"></p></div></div>\n        <div class=\"kr-field\" id=\"kr-methodsWrap\">\n          <span class=\"kr-lab\" id=\"kr-t-methods\"></span>\n          <div class=\"kr-methods\" id=\"kr-methods\"></div>\n        </div>\n        <div class=\"kr-grid2\">\n          <div class=\"kr-field\"><label for=\"kr-task\" id=\"kr-t-task\"></label><select id=\"kr-task\"></select></div>\n          <div class=\"kr-field\"><label for=\"kr-taskname\" id=\"kr-t-taskname\"></label><input type=\"text\" id=\"kr-taskname\" autocomplete=\"off\"></div>\n        </div>\n        <div class=\"kr-field\">\n          <span class=\"kr-lab\" id=\"kr-t-verif\"></span>\n          <div class=\"kr-opts\" id=\"kr-verifs\"></div>\n        </div>\n      </section>\n      <section class=\"kr-step\" aria-labelledby=\"kr-s3h\">\n        <div class=\"kr-step-h\"><span class=\"kr-step-n\">3</span><div><h3 id=\"kr-s3h\"></h3><p class=\"kr-sub\" id=\"kr-s3s\"></p></div></div>\n        <div class=\"kr-selrow\" id=\"kr-selrow\"></div>\n        <div class=\"kr-ofilters\">\n          <input type=\"search\" id=\"kr-osearch\" autocomplete=\"off\">\n          <div class=\"kr-row\" id=\"kr-catfilters\"></div>\n        </div>\n        <label class=\"kr-opt\" id=\"kr-allOutWrap\"><input type=\"checkbox\" id=\"kr-allOut\"><span id=\"kr-t-allOut\"></span></label>\n        <div class=\"kr-olist\" id=\"kr-olist\"></div>\n      </section>\n      <section class=\"kr-step\" aria-labelledby=\"kr-s4h\">\n        <div class=\"kr-step-h\"><span class=\"kr-step-n\">4</span><div><h3 id=\"kr-s4h\"></h3><p class=\"kr-sub\" id=\"kr-s4s\"></p></div></div>\n        <div id=\"kr-suggest\"></div>\n        <div class=\"kr-levels\" id=\"kr-levels\"></div>\n        <label class=\"kr-opt\" id=\"kr-stagesToggleWrap\"><input type=\"checkbox\" id=\"kr-stagesToggle\"><span id=\"kr-t-stagesToggle\"></span></label>\n        <div class=\"kr-stages\" id=\"kr-stages\" hidden></div>\n        <div class=\"kr-field\" id=\"kr-usesWrap\">\n          <span class=\"kr-lab\" id=\"kr-t-uses\"></span>\n          <p class=\"kr-small kr-muted\" id=\"kr-t-usesNote\"></p>\n          <div class=\"kr-opts\" id=\"kr-uses\"></div>\n        </div>\n        <div class=\"kr-field\" id=\"kr-greenWrap\">\n          <label for=\"kr-greennote\" id=\"kr-t-greennote\"></label>\n          <textarea id=\"kr-greennote\"></textarea>\n        </div>\n        <div class=\"kr-field\" id=\"kr-docsWrap\">\n          <span class=\"kr-lab\" id=\"kr-t-docs\"></span>\n          <div class=\"kr-opts\" id=\"kr-docs\"></div>\n        </div>\n        <div class=\"kr-warns\" id=\"kr-warns\"></div>\n      </section>\n    </div>\n    <div class=\"kr-col kr-out\">\n      <section class=\"kr-panel\" aria-labelledby=\"kr-s5h\">\n        <div class=\"kr-panel-b\">\n          <div class=\"kr-step-h\"><span class=\"kr-step-n\">5</span><div><h3 id=\"kr-s5h\"></h3><p class=\"kr-sub\" id=\"kr-s5s\"></p></div></div>\n        </div>\n        <div class=\"kr-tabs\" id=\"kr-tabs\"></div>\n        <div class=\"kr-panel-b\">\n          <div class=\"kr-scroll\" role=\"region\" aria-labelledby=\"kr-s5h\" tabindex=\"0\">\n          <p class=\"kr-where\" id=\"kr-where\"></p>\n            <div class=\"kr-textout\" id=\"kr-textout\" tabindex=\"0\"></div>\n          </div>\n          <div class=\"kr-row\">\n            <button type=\"button\" class=\"kr-btn\" id=\"kr-copyBtn\"></button>\n            <button type=\"button\" class=\"kr-btn kr-primary\" id=\"kr-addBtn\"></button>\n          </div>\n        </div>\n      </section>\n    </div>\n  </div>\n  <section class=\"kr-panel\" id=\"kr-listPanel\">\n        <div class=\"kr-panel-b\">\n          <div class=\"kr-row\" data-x=\"sb\">\n            <h3 id=\"kr-t-list\" tabindex=\"-1\"></h3>\n            <span class=\"kr-muted kr-small\" id=\"kr-listcount\"></span>\n          </div>\n          <div id=\"kr-entries\"></div>\n          <div class=\"kr-row\">\n            <button type=\"button\" class=\"kr-btn\" id=\"kr-copyAllBtn\"></button>\n            <button type=\"button\" class=\"kr-btn\" id=\"kr-exportBtn\"></button>\n            <button type=\"button\" class=\"kr-btn\" id=\"kr-copyJsonBtn\"></button>\n            <button type=\"button\" class=\"kr-btn\" id=\"kr-importBtn\"></button>\n            <input type=\"file\" id=\"kr-importFile\" accept=\"application/json,.json\" hidden>\n            <button type=\"button\" class=\"kr-btn\" id=\"kr-clearBtn\"></button>\n          </div>\n          <div class=\"kr-warn\" id=\"kr-clearConfirm\" hidden>\n            <span id=\"kr-t-clearq\"></span>\n            <div class=\"kr-row\">\n              <button type=\"button\" class=\"kr-btn\" id=\"kr-clearYes\"></button>\n              <button type=\"button\" class=\"kr-btn\" id=\"kr-clearNo\"></button>\n            </div>\n          </div>\n        </div>\n      </section>";








const TBY = Object.fromEntries(TASKS.map(t=>[t.id,t]));



/* ---------- STAN ---------- */
const STORE_KEY="syllabai-kreator-v1";
const PROCESS=["milestones","trace","defense","spot"];
function freshDraft(){return {method:null,outcomes:[],task:"proj_i",taskname:"",verif:TBY.proj_i.v.slice(),level:null,stagesOn:false,stages:[],uses:[],docs:["decl"],greennote:""};}
let S={mode:"simple",ui:"pl",prog:PROGRAMS[0].id,out:PROGRAMS[0].lang,courseId:"",customCourse:"",cat:"",q:"",scat:"",sq:"",showLv:false,allOut:false,tab:"syl",editing:null,draft:freshDraft(),entries:[]};
let isExample=false, userTouchedLevel=false;
S.ui=(document.documentElement.lang||"pl").toLowerCase().startsWith("en")?"en":"pl";
if(S.ui==="en"){S.prog="cs1-en";S.out="en";}

const $=id=>document.getElementById("kr-"+id);
/* wyszukiwanie efektów: bez wielkości liter i polskich znaków, wszystkie słowa muszą wystąpić */
const fold=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ł/g,"l");
const matchQ=(q,...hay)=>{const ts=fold(q).split(/\s+/).filter(Boolean);if(!ts.length)return true;const h=fold(hay.join(" "));return ts.every(x=>h.includes(x));};
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const U=()=>T[S.ui];
const prog=()=>PROGRAMS.find(p=>p.id===S.prog)||PROGRAMS[0];
/* Kierunek trybu prostego jest wybierany osobno (SDref.v.prog), bo tryb prosty obejmuje też kierunki bez kart. */
const sProgOf=sd=>{const l=progsFor("prosty");return l.find(p=>p.id===sd.prog)||l.find(p=>p.id===S.prog)||l[0]||PROGRAMS[0];};
const sOutcomes=sd=>OUTCOME_SETS[sProgOf(sd).outcomes]||[];
const sOutById=(sd,id)=>sOutcomes(sd).find(o=>o.id===id);
const outcomes=()=>OUTCOME_SETS[prog().outcomes]||[];
const courses=()=>COURSE_SETS[prog().courses]||[];
const course=()=>courses().find(c=>c.id===S.courseId)||null;
function outById(id){return outcomes().find(o=>o.id===id);}
function lvName(k,l){return LV[k][l||S.ui].name;}
function dots(k){return '<span class="kr-mark kr-'+k+'"><span aria-hidden="true">'+SYM[k]+'</span><span class="kr-sr">'+esc(LV[k][S.ui].name)+'</span></span>';}
function lbl(arr,id,l){const r=arr.find(a=>a[0]===id);return r?((l||S.ui)==="pl"?r[1]:r[2]):id;}
function suggestedLevel(ids){const c=course();const ls=ids.map(i=>suggestFor(i,c)).filter(Boolean);if(!ls.length)return null;const u=[...new Set(ls)];return u.length===1?u[0]:"mixed";}
function effectiveLevels(d){if(d.stagesOn&&d.stages.length)return d.stages.map(s=>s.level);return d.level?[d.level]:[];}
function toast(m){const t=document.getElementById("toast")||$("status");if(!t)return;t.textContent=m;t.classList.add("visible");clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove("visible"),2600);}
function formsText(f,l){const fn=T[l||S.ui].formNames;return f.split(" ").map(x=>{const m=x.match(/^([A-Z]+)(\d+)$/);return m?(fn[m[1]]||m[1])+" "+m[2]+" h":x;}).join(", ");}
function methodOf(c,n){return c?c.methods.find(m=>m.n===n):null;}

function load(){
  try{const raw=localStorage.getItem(STORE_KEY);if(!raw)return false;const d=JSON.parse(raw);if(!d||typeof d!=="object")return false;
    if(progsFor("zaawansowany").some(p=>p.id===d.prog))S.prog=d.prog; if(d.out==="pl"||d.out==="en")S.out=d.out;
    S.courseId=d.courseId||""; S.customCourse=d.customCourse||""; S.entries=Array.isArray(d.entries)?d.entries:[];
    if(d.draft&&Array.isArray(d.draft.outcomes)){S.draft=Object.assign(freshDraft(),d.draft);userTouchedLevel=!!d.draft.level;}
    if(d.mode==="adv")S.mode="adv"; S.showLv=d.showLv===true; if(d.simple&&typeof d.simple==="object")SDref.v=Object.assign(freshSimple(),d.simple);
    return S.draft.outcomes.length>0||S.entries.length>0;
  }catch(e){return false;}
}
function save(){try{localStorage.setItem(STORE_KEY,JSON.stringify({ui:S.ui,prog:S.prog,out:S.out,courseId:S.courseId,customCourse:S.customCourse,entries:S.entries,draft:isExample?null:S.draft,mode:S.mode,showLv:S.showLv,simple:SDref.v}));}catch(e){}}

/* ---------- RENDER ---------- */
function renderStatic(){
  const t=U();
  ["eyebrow","title","lead","uilang","help","s1h","s1s","program","outlang","course","customCourse","s2h","s2s","methods","task","taskname","verif","s3h","s3s","allOut","s4h","s4s","stagesToggle","uses","usesNote","greennote","docs","s5h","s5s","list","foot1","foot2","contact"].forEach(k=>{const el=$("t-"+k)||$(k);if(el&&typeof t[k]==="string")el.textContent=t[k];});
  $("t-usesNote").hidden=!POL_MARKS;
  $("customCourse").placeholder=t.coursePh;$("taskname").placeholder=t.tasknamePh;$("osearch").placeholder=t.search;$("greennote").placeholder=t.greenPh;$("osearch").setAttribute("aria-label",t.search);
  $("copyBtn").textContent=t.copy;$("copyAllBtn").textContent=t.copyAll;$("exportBtn").textContent=t.exportJ;$("copyJsonBtn").textContent=t.copyJ;
  $("importBtn").textContent=t.importJ;$("clearBtn").textContent=t.clear;$("t-clearq").textContent=t.clearQ;$("clearYes").textContent=t.yes;$("clearNo").textContent=t.no;
  $("helpbody").innerHTML=t.helpItems.map((h,i)=>'<div><h3>'+(i+1)+'. '+esc(h[0])+'</h3><p class="kr-small kr-muted">'+esc(h[1])+'</p></div>').join("");
  $("tabs").innerHTML=["syl","instr","decl"].map(k=>'<button type="button" id="kr-tab-'+k+'" data-tab="'+k+'" aria-pressed="'+(S.tab===k)+'">'+esc(t.tabs[k])+'</button>').join("");
  $("task").innerHTML=TASKS.map(x=>'<option value="'+x.id+'">'+esc(x[S.ui])+'</option>').join("");
  $("program").innerHTML=progsFor("zaawansowany").map(p=>'<option value="'+p.id+'">'+esc(p.name[S.ui])+'</option>').join("");
  $("outlang").innerHTML=["pl","en"].map(l=>'<option value="'+l+'">'+esc(t.langNames[l])+'</option>').join("");
  $("catfilters").innerHTML=[["",t.all],["W",t.cats.W],["U",t.cats.U],["K",t.cats.K]].map(c=>'<button type="button" class="kr-chipbtn" data-cat="'+c[0]+'" aria-pressed="'+(S.cat===c[0])+'">'+esc(c[1])+'</button>').join("");
  renderCourseSelect();
  renderSimpleStatic();
}
function renderCourseSelect(){
  const t=U(), p=prog(), cs=courses();
  let h='<option value="">'+esc(t.noCourse)+'</option>';
  const sems=[...new Set(cs.map(c=>c.sem))].sort((a,b)=>a-b);
  sems.forEach(s=>{
    h+='<optgroup label="'+esc(t.sem+" "+s)+'">'+cs.filter(c=>c.sem===s).map(c=>'<option value="'+c.id+'">'+esc(c[S.ui]+(c.spec?" · "+p.specs[c.spec][S.ui]:"")+(c.karta?"":" ("+t.noKarta+")"))+'</option>').join("")+'</optgroup>';
  });
  $("course").innerHTML=h;
}
function renderCourse(){
  const t=U(), c=course(), p=prog();
  $("program").value=S.prog; $("outlang").value=S.out; $("course").value=S.courseId; $("customCourse").value=S.customCourse;
  $("customWrap").hidden=!!c;
  if(!c){$("cinfo").innerHTML="";return;}
  let h='<div class="kr-cinfo"><div class="kr-meta"><span><b>'+esc(t.sem)+'</b> '+c.sem+'</span><span><b>'+esc(t.ects)+'</b> '+c.ects+'</span><span><b>'+esc(t.forms)+'</b> '+esc(formsText(c.forms))+'</span>'+(c.spec?'<span class="kr-tag">'+esc(t.spec+": "+p.specs[c.spec][S.ui])+'</span>':"")+(c.karta?"":'<span class="kr-tag">'+esc(t.noKarta)+'</span>')+'</div>';
  if(c.flags.length) h+='<div class="kr-flags"><span class="kr-small"><b>'+esc(t.checkFlags)+'</b></span>'+c.flags.map(f=>'<div class="kr-flag">'+esc(f[S.ui])+'</div>').join("")+'</div>';
  h+='</div>';
  $("cinfo").innerHTML=h;
}
function renderTask(){
  const t=U(), d=S.draft, c=course();
  $("methodsWrap").hidden=!(c&&c.methods.length);
  if(c&&c.methods.length){
    $("methods").innerHTML=c.methods.map(m=>{
      const on=d.method===m.n; const oc=c.outcomes.filter(o=>o.m.includes(m.n)).map(o=>o.code);
      return '<label class="kr-method'+(on?" kr-on":"")+'"><input type="radio" name="meth" id="kr-me-'+m.n+'" data-method="'+m.n+'" '+(on?"checked":"")+'><span><span class="kr-m-t">'+esc(m[S.ui])+'</span><br><span class="kr-m-o">'+esc(oc.join(", ")||"—")+'</span></span><span class="kr-pts">'+(m.max!=null?esc(m.max+" "+t.pts):"")+'</span></label>';
    }).join("")+'<label class="kr-method'+(d.method===0?" kr-on":"")+'"><input type="radio" name="meth" id="kr-me-0" data-method="0" '+(d.method===0?"checked":"")+'><span class="kr-m-t">'+esc(t.methodOther)+'</span><span></span></label>';
  }
  $("task").value=d.task; $("taskname").value=d.taskname;
  $("verifs").innerHTML=VERIF.map(v=>{const on=d.verif.includes(v[0]);return '<label class="kr-opt'+(on?" kr-on":"")+'"><input type="checkbox" id="kr-vf-'+v[0]+'" data-verif="'+v[0]+'" '+(on?"checked":"")+'><span>'+esc(lbl(VERIF,v[0]))+'</span></label>';}).join("");
}
function renderOutcomes(){
  const t=U(), d=S.draft, c=course(), q=S.q;
  $("allOutWrap").hidden=!c||!c.outcomes.length; $("allOut").checked=S.allOut; $("allOutWrap").classList.toggle("kr-on",S.allOut);
  const kartaCodes=c?c.outcomes.map(o=>o.code):[];
  $("selrow").innerHTML=d.outcomes.length
    ? d.outcomes.map(id=>{const s=suggestFor(id,c)||"r";return '<span class="kr-selchip">'+dots(s)+esc(id)+'<button type="button" data-unsel="'+id+'" aria-label="'+esc(t.del+" "+id)+'">×</button></span>';}).join("")+(isExample?' <span class="kr-example">'+esc(t.example)+'</span>':"")
    : '<span class="kr-muted kr-small">'+esc(t.noneSel)+'</span>';
  const restrict=c&&kartaCodes.length&&!S.allOut;
  const list=outcomes().filter(o=>(!restrict||kartaCodes.includes(o.id)||d.outcomes.includes(o.id))&&(!S.cat||o.cat===S.cat)&&matchQ(q,o.id,o[S.ui]));
  $("olist").innerHTML=list.length?list.map(o=>{
    const sel=d.outcomes.includes(o.id); const k=c&&c.outcomes.find(x=>x.code===o.id); const s=suggestFor(o.id,c);
    return '<div class="kr-oitem'+(sel?" kr-sel":"")+'" data-oid="'+o.id+'"><input type="checkbox" id="kr-cb-'+o.id+'" '+(sel?"checked":"")+' aria-labelledby="kr-ol-'+o.id+' kr-ot-'+o.id+'"><span class="kr-code" id="kr-ol-'+o.id+'">'+o.id+'</span><span class="kr-otext" id="kr-ot-'+o.id+'">'+esc(o[S.ui])+(k&&k.desc?'<span class="kr-okarta">'+esc(t.fromKarta+" "+k.desc)+'</span>':"")+'</span><span title="'+esc(t.suggested+": "+lvName(s))+'">'+dots(s)+'</span></div>';
  }).join(""):'<div class="kr-empty" style="padding:12px">'+esc(t.noResults)+'</div>';
}
function renderLevel(){
  const t=U(), d=S.draft, c=course();
  const sug=suggestedLevel(d.outcomes);
  if(d.outcomes.length){
    let h='<div class="kr-hintbox"><h3>'+esc(t.suggestTitle)+'</h3><ul>'+d.outcomes.map(id=>{const o=outById(id);if(!o)return"";return '<li>'+dots(suggestFor(id,c))+'<span class="kr-code">'+id+'</span><span>'+esc(o.why[S.ui])+'</span></li>';}).join("")+'</ul>';
    if(sug==="mixed") h+='<p class="kr-small">'+esc(t.suggestMixed)+(d.stagesOn?"":' <button type="button" class="kr-linkbtn" id="kr-splitNow">'+esc(t.splitNow)+'</button>')+'</p>';
    else if(!d.stagesOn&&d.level!==sug) h+='<p class="kr-small"><button type="button" class="kr-linkbtn" id="kr-useSug">'+esc(t.suggestUse)+': '+esc(lvName(sug))+'</button></p>';
    $("suggest").innerHTML=h+'</div>';
  } else $("suggest").innerHTML="";
  $("levels").hidden=d.stagesOn;
  $("levels").innerHTML=["r","y","g"].map(k=>'<button type="button" class="kr-lvbtn kr-'+k+(d.level===k?" kr-on":"")+'" data-level="'+k+'" aria-pressed="'+(d.level===k)+'"><span class="kr-t">'+dots(k)+esc(LV[k][S.ui].name)+(sug===k?'<span class="kr-badge">'+esc(t.suggested)+'</span>':"")+'</span><span class="kr-d">'+esc(LV[k][S.ui].tag)+'</span></button>').join("");
  $("stagesToggle").checked=d.stagesOn; $("stagesToggleWrap").classList.toggle("kr-on",d.stagesOn); $("stages").hidden=!d.stagesOn;
  if(d.stagesOn){
    $("stages").innerHTML=d.stages.map((s,i)=>'<div class="kr-stage"><span class="kr-num">'+(i+1)+'.</span><input type="text" id="kr-stn-'+i+'" data-stname="'+i+'" value="'+esc(s.name)+'" placeholder="'+esc(t.stagePh)+'" aria-label="'+esc(t.stagePh+" "+(i+1))+'"><select id="kr-stl-'+i+'" data-stlevel="'+i+'" aria-label="'+esc(t.s4h+" "+(i+1))+'">'+["r","y","g"].map(k=>'<option value="'+k+'"'+(s.level===k?" selected":"")+'>'+esc(LV[k][S.ui].name+" · "+LV[k][S.ui].tag)+'</option>').join("")+'</select><button type="button" class="kr-iconbtn" data-strm="'+i+'" aria-label="'+esc(t.removeStage)+'">×</button></div>').join("")+'<div><button type="button" class="kr-btn" id="kr-addStage">+ '+esc(t.addStage)+'</button></div>';
  }
  const levels=effectiveLevels(d), anyAI=levels.some(l=>l!=="r"), anyY=levels.includes("y"), anyG=levels.includes("g");
  $("usesWrap").hidden=!anyAI; $("docsWrap").hidden=!anyAI; $("greenWrap").hidden=!anyG;
  $("uses").innerHTML=USES.map(u=>{const on=d.uses.includes(u[0]);return '<label class="kr-opt'+(on?" kr-on":"")+'"><input type="checkbox" id="kr-us-'+u[0]+'" data-use="'+u[0]+'" '+(on?"checked":"")+'><span>'+esc(lbl(USES,u[0]))+(POL_MARKS&&u[3]?'<span class="kr-pol">3.1</span>':"")+'</span></label>';}).join("");
  $("docs").innerHTML=DOCS.map(u=>{const on=d.docs.includes(u[0]);return '<label class="kr-opt'+(on?" kr-on":"")+'"><input type="checkbox" id="kr-dc-'+u[0]+'" data-doc="'+u[0]+'" '+(on?"checked":"")+'><span>'+esc(lbl(DOCS,u[0]))+'</span></label>';}).join("");
  if(document.activeElement!==$("greennote")) $("greennote").value=d.greennote;
  const w=[],W=t.warn;
  if(levels.includes("r")&&!d.stagesOn&&!d.verif.includes("room")&&!d.verif.includes("defense")&&!d.verif.includes("spot")) w.push(W.redHome);
  if(anyAI&&!d.verif.some(v=>PROCESS.includes(v))) w.push(W.process);
  if(anyAI&&!d.docs.includes("decl")) w.push(W.decl);
  if(anyY&&!d.uses.length) w.push(W.noUses);
  if(anyG&&!d.greennote.trim()&&!d.docs.includes("prompts")&&!d.docs.includes("reflect")) w.push(W.greenEval);
  if(!d.stagesOn&&d.level&&sug&&sug!=="mixed"&&sug!==d.level) w.push(esc(W.differs(lvName(d.level),lvName(sug))));
  if(c&&c.outcomes.length){const extra=d.outcomes.filter(x=>!c.outcomes.some(o=>o.code===x));if(extra.length)w.push(W.notInKarta(esc(extra.join(", "))));}
  if(anyAI&&d.uses.includes("visual")) w.push(W.visual);
  $("warns").innerHTML=w.map(x=>'<div class="kr-warn">'+x+'</div>').join("");
}

/* ---------- GENEROWANIE TEKSTÓW (język: S.out) ---------- */
function ctx(){const c=course();return {L:S.out,c,cname:c?c[S.out]:S.customCourse.trim()};}
function taskLabel(d,L){const t=TBY[d.task];const nm=d.taskname.trim();return nm||(t?t[L]:"");}
function levelSentence(k,d,L,short){
  const pl=L==="pl", uses=d.uses.map(u=>lbl(USES,u,L));
  if(k==="r") return pl?"Praca samodzielna, bez użycia narzędzi AI.":"Independent work, without AI tools.";
  if(k==="y"){
    let s=pl?"AI pełni rolę asystenta":"AI acts as an assistant";
    s+=uses.length?(pl?" w zakresie: ":" for: ")+uses.join("; ")+".":".";
    if(!short) s+=pl?" Inne zastosowania AI są niedozwolone. AI nie może zastępować aktu twórczego ani podejmować decyzji projektowych; kontrola nad formą i odpowiedzialność za wynik należą do osoby studiującej.":" Other uses of AI are not permitted. AI may not replace the creative act or make design decisions; control over the form and responsibility for the result remain with the student.";
    return s;
  }
  let s=pl?"Użycie AI jest wymagane i stanowi element efektów uczenia się. Ocenie podlega sposób wykorzystania narzędzia, proces dochodzenia do rezultatu i krytyczna selekcja wyników.":"Using AI is required and is part of the learning outcomes. The way the tool is used, the process of reaching the result and the critical selection of outputs are assessed.";
  if(d.greennote.trim()) s+=" "+d.greennote.trim().replace(/\.?$/,".");
  if(uses.length&&!short) s+=(pl?" Zakres użycia: ":" Scope of use: ")+uses.join("; ")+".";
  return s;
}
function genSyl(d,L){
  const pl=L==="pl"; if(!d.outcomes.length) return null;
  const levels=effectiveLevels(d), base=taskLabel(d,L)+" ("+d.outcomes.join(", ")+")";
  if(!levels.length) return base+": "+(pl?"poziom AI do ustalenia":"AI level to be set");
  const req=(pl?" Wymagane: ":" Required: ")+d.docs.map(x=>lbl(DOCS,x,L)).join("; ")+".";
  const ver=d.verif.length?(pl?" Weryfikacja: ":" Verification: ")+d.verif.map(v=>lbl(VERIF,v,L)).join("; ")+".":"";
  const line=(name,k,last)=>name+": "+SYM[k]+" "+CAPS[L][k]+" >> "+levelSentence(k,d,L,true)+(k==="r"?(pl?" Użycie AI jest zakazane.":" Use of AI is prohibited."):(k==="y"?(pl?" Inne zastosowania niedozwolone.":" Other uses not permitted.")+(d.uses.includes("research")?" "+SRC_NOTE[L]:""):"")+(d.docs.length?req:""))+(last?ver:"");
  if(d.stagesOn&&d.stages.length) return d.stages.map((s,i)=>line(base+" – "+(s.name.trim()||(pl?"Etap ":"Stage ")+(i+1)),s.level,i===d.stages.length-1)).join("\n");
  return line(base,d.level,true);
}

function genInstr(d,L){
  const pl=L==="pl"; if(!d.outcomes.length) return null;
  const levels=effectiveLevels(d); if(!levels.length) return pl?"Ustal poziom użycia AI w kroku 4.":"Set the level of AI use in step 4.";
  const anyAI=levels.some(l=>l!=="r"), out=[], {cname}=ctx();
  out.push((pl?"ZASADY KORZYSTANIA Z AI – ":"RULES ON THE USE OF AI – ")+taskLabel(d,L).toUpperCase()+(cname?" ("+cname+")":""));
  out.push("");
  if(d.stagesOn&&d.stages.length){
    const nd=Object.assign({},d,{uses:[]});
    d.stages.forEach((s,i)=>{out.push((i+1)+". "+(s.name.trim()||(pl?"Etap ":"Stage ")+(i+1))+" – "+LV[s.level][L].cap);out.push("   "+levelSentence(s.level,nd,L,true));});
    if(anyAI){
      out.push("");
      if(d.uses.length){out.push(pl?"W etapach ze wsparciem lub integracją AI dozwolone jest:":"In stages with AI support or integration, the following are permitted:");d.uses.forEach(u=>out.push("– "+lbl(USES,u,L)));}
      out.push(pl?"Inne zastosowania AI są niedozwolone. AI nie może zastępować aktu twórczego ani podejmować decyzji projektowych; odpowiedzialność za wynik należy do Ciebie.":"Other uses of AI are not permitted. AI may not replace the creative act or make design decisions; you are responsible for the result.");
    }
  } else {
    out.push((pl?"Poziom: ":"Level: ")+LV[d.level][L].cap);
    out.push(levelSentence(d.level,d,L,false));
  }
  out.push("");
  if(anyAI){
    if(d.docs.length){out.push(pl?"Do pracy dołącz:":"Attach to your work:");d.docs.forEach(x=>out.push("– "+lbl(DOCS,x,L)));out.push("");}
    out.push(pl?"Deklaracja nie jest wymagana przy standardowych narzędziach, których integralnym elementem jest AI, o ile główna kompozycja pracy jest Twoja (pkt 2.3); dotyczy to np. automatycznego usuwania tła w Canvie.":"A declaration is not required for standard tools with built-in AI (e.g. automatic background removal in Canva), provided the main composition of the work is yours (policy 2.3).");
    out.push(pl?"Nie wprowadzaj do narzędzi AI danych osobowych (w tym wizerunku), danych poufnych ani danych klientów. Zweryfikuj każde źródło, cytat i fakt podany przez AI.":"Do not enter personal data (including images of people), confidential data or client data into AI tools. Verify every source, citation and fact provided by AI.");
    if(d.uses.includes("research")) out.push(SRC_NOTE[L]);
    if(d.uses.includes("visual")) out.push(pl?"Materiały syntetyczne (obraz, wideo, audio) oznacz wyraźnie jako wygenerowane przez AI. Niedopuszczalne jest wprowadzanie odbiorców w błąd co do autentyczności przedstawianych zdarzeń (pkt 2.5).":"Clearly label synthetic material (image, video, audio) as AI-generated. Misleading the audience about the authenticity of what is shown is not permitted (policy 2.5).");
    out.push(pl?"Uczelnia zapewnia dostęp do rekomendowanych narzędzi AI. Brak dostępu do konkretnych lub wyspecjalizowanych narzędzi nie może mieć negatywnego wpływu na ocenę (pkt 5.1).":"The University provides access to recommended AI tools. Lack of access to specific or specialised tools may not have a negative effect on your grade (policy 5.1).");
  }
  if(d.verif.length) out.push((pl?"Weryfikacja: ":"Verification: ")+d.verif.map(v=>lbl(VERIF,v,L)).join("; ")+".");
  if(d.verif.some(v=>PROCESS.includes(v))) out.push(pl
    ?"Musisz umieć udowodnić autorstwo koncepcji, uzasadnić decyzje projektowe i wyjaśnić działanie swojego rozwiązania. Brak cyfrowego śladu powstawania pracy może być podstawą wątpliwości co do autorstwa; brak umiejętności wyjaśnienia mechanizmu działania własnej pracy stanowi podstawę do oceny negatywnej (pkt 3.2)."
    :"You must be able to prove authorship of the concept, justify design decisions and explain how your solution works. A missing digital trail of how the work was produced may raise doubts about authorship; inability to explain how your own work functions is grounds for a failing grade (policy 3.2).");
  out.push("");
  out.push((pl?"Podstawa: ":"Basis: ")+POLICY[L]+".");
  return out.join("\n");
}
function genDecl(d,L){
  const pl=L==="pl"; if(!d.outcomes.length) return null;
  const levels=effectiveLevels(d), {cname}=ctx();
  if(levels.length&&levels.every(l=>l==="r")) return pl
    ?"To zadanie ma światło CZERWONE – deklaracja użycia AI nie jest potrzebna.\n\nMożna dodać do instrukcji oświadczenie:\n„Oświadczam, że wykonałem/-am zadanie samodzielnie, bez użycia narzędzi sztucznej inteligencji.”"
    :"This task is RED – no AI use declaration is needed.\n\nYou can add a statement to the brief:\n“I declare that I completed this task independently, without using artificial intelligence tools.”";
  const o=[]; let n=1;
  o.push(pl?"DEKLARACJA WYKORZYSTANIA NARZĘDZI SZTUCZNEJ INTELIGENCJI":"DECLARATION OF THE USE OF ARTIFICIAL INTELLIGENCE TOOLS");
  o.push(pl?"(pkt 2.3 Polityki AI Uniwersytetu SWPS)":"(policy 2.3, SWPS University AI Policy)");
  o.push("");
  o.push((pl?"Przedmiot: ":"Course: ")+(cname||"……………………"));
  o.push((pl?"Zadanie: ":"Task: ")+taskLabel(d,L));
  o.push((pl?"Imię i nazwisko / nr albumu: ":"Name / student ID: ")+"……………………");
  o.push("");
  o.push((n++)+". "+(pl?"Narzędzie (nazwa, wersja, data użycia):":"Tool (name, version, date of use):"));
  o.push((n++)+". "+(pl?"Cel i etap pracy, na którym użyto AI:":"Purpose and stage of work where AI was used:"));
  if(d.docs.includes("prompts")) o.push((n++)+". "+(pl?"Ewolucja promptów (lub załącznik z historią rozmowy):":"Evolution of prompts (or an attachment with the conversation history):"));
  o.push((n++)+". "+(pl?"Które wyniki AI wykorzystano, zmieniono lub odrzucono i dlaczego:":"Which AI outputs were used, changed or rejected, and why:"));
  if(d.docs.includes("reflect")) o.push((n++)+". "+(pl?"Refleksja: czego nauczyła mnie praca z AI w tym zadaniu, gdzie AI się myliła:":"Reflection: what working with AI taught me in this task, where AI was wrong:"));
  if(d.uses.includes("visual")) o.push(pl?"Materiały syntetyczne zostały w pracy wyraźnie oznaczone: tak / nie dotyczy":"Synthetic materials are clearly labelled in the work: yes / not applicable");
  o.push("");
  o.push(pl?"Uwaga: deklaracja nie jest wymagana przy standardowych narzędziach, których integralnym elementem jest AI (np. automatyczne usuwanie tła w Canvie), o ile główna kompozycja pracy jest Twoja (pkt 2.3 polityki).":"Note: no declaration is needed for standard tools with built-in AI (e.g. automatic background removal in Canva), provided the main composition of the work is yours (policy 2.3).");
  o.push("");
  o.push(pl?"Oświadczam, że korzystałem/-am z AI wyłącznie w zakresie dopuszczonym dla tego zadania, zweryfikowałem/-am uzyskane treści, jestem autorem/autorką koncepcji i potrafię wyjaśnić oraz uzasadnić przedstawione rozwiązanie.":"I declare that I used AI only within the scope permitted for this task, that I have verified the content obtained, that I am the author of the concept, and that I can explain and justify the solution presented.");
  return o.join("\n");
}
function generalClause(L,cname){
  const pl=L==="pl";
  return (pl?"ZASADY KORZYSTANIA Z NARZĘDZI AI":"RULES ON THE USE OF AI TOOLS")+(cname?" – "+cname:"")+"\n"+(pl
    ?"Zasady korzystania z narzędzi sztucznej inteligencji w przedmiocie wynikają z "+POLICY.pl+". Dla każdego zadania określono światło (poziom użycia AI): czerwone (zakaz AI), żółte (wsparcie AI) lub zielone (integracja AI); szczegóły podaje instrukcja zadania. Celowe użycie modeli generatywnych do tworzenia treści, w tym kodu, wymaga deklaracji. Ocena obejmuje proces dochodzenia do rezultatu, a nie tylko produkt końcowy. Prowadzący nie używa narzędzi AI do autonomicznego oceniania prac. Zasady są omawiane na pierwszych zajęciach."
    :"The rules on using artificial intelligence tools in this course follow the "+POLICY.en+". Each task has a level of AI use: red (no AI), yellow (AI support) or green (AI integration); details are given in the task brief. Deliberate use of generative models to create content, including code, requires a declaration. Assessment covers the process of reaching the result, not only the final product. The instructor does not use AI tools to grade work autonomously. The rules are discussed in the first class.");
}
function genAll(){
  return S.entries.map(e=>e.kind==="simple"?sLine(e.sd,e.out||"pl"):genSyl(e.d,e.out||"pl")).filter(Boolean).join("\n");
}

function renderOutput(){
  const t=U(), d=S.draft, c=course();
  [...$("tabs").children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.tab===S.tab));
  const L=S.out, txt=S.tab==="syl"?genSyl(d,L):S.tab==="instr"?genInstr(d,L):genDecl(d,L);
  let w=t.where[S.tab]; const m=methodOf(c,d.method); if(S.tab==="syl"&&m&&m.max!=null) w+=esc(t.wherePts(m.max,m.min));
  $("where").innerHTML=w;
  const out=$("textout");
  if(txt==null){out.innerHTML='<span class="kr-empty">'+esc(t.emptyOut)+'</span>';$("copyBtn").disabled=true;$("addBtn").disabled=true;}
  else{out.textContent=txt;$("copyBtn").disabled=false;$("addBtn").disabled=!effectiveLevels(d).length;}
  $("addBtn").textContent=S.editing!=null?t.update:t.add;
}
function renderEntries(){
  const t=U();
  $("listcount").textContent=t.count(S.entries.length);
  $("entries").innerHTML=S.entries.length?'<div class="kr-entries">'+S.entries.map((e,i)=>{
    if(e.kind==="simple"){const sd=e.sd,m=M(sd.m);return '<div class="kr-entry"><span>'+sDots(sd.levels)+'</span><span class="kr-t">'+esc((e.cname?e.cname+" · ":"")+(sd.name||m[S.ui])+(sd.stage?" – "+sd.stage:""))+(sd.outcomes.length?'<br><span class="kr-code kr-muted">'+esc(sd.outcomes.join(", "))+'</span>':"")+((e.out||"pl")!==S.ui?' <span class="kr-tag">'+esc((e.out||"pl").toUpperCase())+'</span>':"")+'</span><span class="kr-row"><button type="button" class="kr-btn" data-edit="'+i+'">'+esc(t.edit)+'</button><button type="button" class="kr-btn" data-delentry="'+i+'" aria-label="'+esc(t.del)+'">×</button></span></div>';}
    const lv=[...new Set(effectiveLevels(e.d))];
    return '<div class="kr-entry"><span>'+lv.map(dots).join(" ")+'</span><span class="kr-t">'+esc(e.cname||"—")+' · '+esc(taskLabel(e.d,S.ui))+'<br><span class="kr-code kr-muted">'+esc(e.d.outcomes.join(", "))+'</span>'+((e.out||"pl")!==S.ui?' <span class="kr-tag">'+esc((e.out||"pl").toUpperCase())+'</span>':"")+'</span><span class="kr-row"><button type="button" class="kr-btn" data-edit="'+i+'">'+esc(t.edit)+'</button><button type="button" class="kr-btn" data-delentry="'+i+'" aria-label="'+esc(t.del)+'">×</button></span></div>';
  }).join("")+'</div>':'<p class="kr-empty">'+esc(t.emptyList)+'</p>';
  ["copyAllBtn","exportBtn","copyJsonBtn","clearBtn"].forEach(id=>$(id).disabled=!S.entries.length);
}
/* Po dodaniu wpisu formularz się czyści i kurczy. Ekran zostaje w miejscu (przycisk dodawania na tej samej wysokości),
   a fokus idzie na nagłówek listy wpisów. Na czas przeliczenia wyłączamy automatyczne zakotwiczenie przewijania przeglądarki. */
function keepInPlace(id,fn){const b=$(id),html=document.documentElement,prev=html.style.overflowAnchor,y0=b.getBoundingClientRect().top;
  html.style.overflowAnchor="none";fn();const dy=b.getBoundingClientRect().top-y0;if(dy)window.scrollBy({top:dy,left:0,behavior:"instant"});
  const h=$("t-list");h&&h.focus({preventScroll:true});requestAnimationFrame(()=>{html.style.overflowAnchor=prev;});}
function renderAll(){renderStatic();renderDyn();}
function renderDyn(){renderMode();renderSimple();renderCourse();renderTask();renderOutcomes();renderLevel();renderOutput();renderEntries();save();}
function touch(){isExample=false;renderOutcomes();renderLevel();renderOutput();save();}

/* ---------- AKCJE ---------- */
function autoLevel(){const d=S.draft;if(userTouchedLevel||d.stagesOn)return;const s=suggestedLevel(d.outcomes);d.level=(s&&s!=="mixed")?s:null;}
function setStagesFromTask(){const d=S.draft,tk=TBY[d.task];const tpl=(tk&&tk.st)?tk.st:[["Koncepcja","Concept","r"],["Realizacja","Implementation","y"]];d.stages=tpl.map(s=>({name:S.out==="pl"?s[0]:s[1],level:s[2]}));}
function applyMethod(n){
  const d=S.draft, c=course(); d.method=n;
  if(n&&c){const m=methodOf(c,n);
    d.outcomes=c.outcomes.filter(o=>o.m.includes(n)).map(o=>o.code);
    d.task=m.task; d.taskname=m[S.out]; d.verif=TBY[d.task].v.slice();
    d.stagesOn=false; d.stages=[];
  }
  userTouchedLevel=false; autoLevel();
  const sug=suggestedLevel(d.outcomes);
  if(sug==="mixed"&&TBY[d.task].st){d.stagesOn=true;setStagesFromTask();}
}
function relang(){ /* przełącz nazwę zadania i nazwy etapów na język tekstów, jeśli pochodzą z szablonów */
  const d=S.draft, L=S.out, c=course(), m=methodOf(c,d.method);
  if(m&&(d.taskname===m.pl||d.taskname===m.en)) d.taskname=m[L];
  else { const t=TASKS.find(x=>x.pl===d.taskname||x.en===d.taskname); if(t) d.taskname=t[L]; }
  const tpl=[].concat(...TASKS.filter(x=>x.st).map(x=>x.st),[["Koncepcja","Concept"],["Realizacja","Implementation"]]);
  d.stages.forEach(st=>{const f=tpl.find(x=>x[0]===st.name||x[1]===st.name); if(f) st.name=L==="pl"?f[0]:f[1];});
}
function toggleOutcome(id){const d=S.draft,i=d.outcomes.indexOf(id);if(i>=0)d.outcomes.splice(i,1);else d.outcomes.push(id);autoLevel();touch();}
async function copyText(text){try{await navigator.clipboard.writeText(text);toast(U().copied);}catch(e){const r=document.createRange();r.selectNodeContents($("textout"));const s=getSelection();s.removeAllRanges();s.addRange(r);toast(U().copyFail);}}
function exportData(){return JSON.stringify({format:"swps-ai-sylabus",version:2,entries:S.entries},null,2);}

ROOT.addEventListener("click",ev=>{
  const el=ev.target.closest("[data-ui],[data-cat],[data-oid],[data-unsel],[data-level],[data-tab],[data-strm],[data-edit],[data-delentry],#kr-useSug,#kr-splitNow,#kr-addStage,#kr-copyBtn,#kr-addBtn,#kr-copyAllBtn,#kr-exportBtn,#kr-copyJsonBtn,#kr-clearBtn,#kr-clearYes,#kr-clearNo");
  if(!el)return; const d=S.draft;
  if(el.dataset.ui){S.ui=el.dataset.ui;renderAll();return;}
  if(el.dataset.cat!==undefined&&el.classList.contains("kr-chipbtn")){S.cat=el.dataset.cat;renderStatic();renderDyn();return;}
  if(el.dataset.oid){toggleOutcome(el.dataset.oid);return;}
  if(el.dataset.unsel){toggleOutcome(el.dataset.unsel);return;}
  if(el.dataset.level){d.level=el.dataset.level;userTouchedLevel=true;touch();return;}
  if(el.dataset.tab){S.tab=el.dataset.tab;renderOutput();return;}
  if(el.dataset.strm!==undefined){d.stages.splice(+el.dataset.strm,1);if(!d.stages.length)d.stagesOn=false;touch();return;}
  if(el.dataset.edit!==undefined&&S.entries[+el.dataset.edit].kind==="simple"){const e=S.entries[+el.dataset.edit];SDref.v=Object.assign(freshSimple(),JSON.parse(JSON.stringify(e.sd)));S.out=e.out||S.out;S.mode="simple";S.editing=+el.dataset.edit;renderAll();$("simpleMain").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});return;}
  if(el.dataset.edit!==undefined){const e=S.entries[+el.dataset.edit];S.mode="adv";S.draft=JSON.parse(JSON.stringify(e.d));S.prog=e.prog||S.prog;S.out=e.out||S.out;S.courseId=e.courseId||"";S.customCourse=e.courseId?"":(e.cname||"");S.editing=+el.dataset.edit;isExample=false;userTouchedLevel=true;renderAll();$("advMain").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});return;}
  if(el.dataset.delentry!==undefined){const i=+el.dataset.delentry;S.entries.splice(i,1);if(S.editing===i)S.editing=null;else if(S.editing>i)S.editing--;renderEntries();renderOutput();save();return;}
  switch(el.id){
    case "kr-useSug":{const s=suggestedLevel(d.outcomes);if(s&&s!=="mixed"){d.level=s;userTouchedLevel=true;}touch();break;}
    case "kr-splitNow":d.stagesOn=true;setStagesFromTask();touch();break;
    case "kr-addStage":d.stages.push({name:"",level:"y"});touch();setTimeout(()=>{const x=$("stn-"+(d.stages.length-1));x&&x.focus();},0);break;
    case "kr-copyBtn":copyText($("textout").textContent);break;
    case "kr-addBtn":{const c=course();const entry={prog:S.prog,out:S.out,courseId:S.courseId,cname:c?c[S.out]:S.customCourse.trim(),d:JSON.parse(JSON.stringify(d))};
      if(S.editing!=null){S.entries[S.editing]=entry;S.editing=null;toast(U().updated);}else{S.entries.push(entry);toast(U().added);}
      isExample=false;S.draft=freshDraft();userTouchedLevel=false;keepInPlace("addBtn",renderDyn);break;}
    case "kr-copyAllBtn":copyText(genAll());break;
    case "kr-copyJsonBtn":copyText(exportData());break;
    case "kr-exportBtn":{try{const b=new Blob([exportData()],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="sylabus-ai.json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}catch(e){copyText(exportData());}break;}
    case "kr-clearBtn":$("clearConfirm").hidden=false;break;
    case "kr-clearNo":$("clearConfirm").hidden=true;break;
    case "kr-clearYes":S.entries=[];S.editing=null;$("clearConfirm").hidden=true;renderEntries();renderOutput();save();break;
  }
});
ROOT.addEventListener("keydown",ev=>{const it=ev.target.closest&&ev.target.closest(".kr-oitem[data-oid]");if(it&&(ev.key===" "||ev.key==="Enter")){ev.preventDefault();const id=it.dataset.oid;toggleOutcome(id);setTimeout(()=>{const n=$('cb-'+id);n&&n.focus();},0);}});
ROOT.addEventListener("change",ev=>{
  const el=ev.target, d=S.draft;
  if(el.dataset.method!==undefined){applyMethod(+el.dataset.method);isExample=false;renderDyn();return;}
  if(el.dataset.verif){const k=el.dataset.verif;if(el.checked){if(!d.verif.includes(k))d.verif.push(k);}else d.verif=d.verif.filter(x=>x!==k);renderTask();touch();return;}
  if(el.dataset.use){const k=el.dataset.use;if(el.checked){if(!d.uses.includes(k))d.uses.push(k);}else d.uses=d.uses.filter(x=>x!==k);touch();return;}
  if(el.dataset.doc){const k=el.dataset.doc;if(el.checked){if(!d.docs.includes(k))d.docs.push(k);}else d.docs=d.docs.filter(x=>x!==k);touch();return;}
  if(el.dataset.stlevel!==undefined){d.stages[+el.dataset.stlevel].level=el.value;touch();return;}
  switch(el.id){
    case "kr-program":{S.prog=el.value;S.out=prog().lang;relang();if(!courses().some(c=>c.id===S.courseId))S.courseId="";renderStatic();renderDyn();return;}
    case "kr-outlang":{S.out=el.value;relang();renderDyn();return;}
    case "kr-course":{S.courseId=el.value;S.draft=freshDraft();isExample=false;userTouchedLevel=false;const c=course();if(c&&c.methods.length===1){applyMethod(c.methods[0].n);}renderDyn();return;}
    case "kr-task":{d.task=el.value;d.verif=TBY[d.task].v.slice();if(d.stagesOn)setStagesFromTask();renderTask();touch();return;}
    case "kr-allOut":{S.allOut=el.checked;renderOutcomes();return;}
    case "kr-stagesToggle":{d.stagesOn=el.checked;if(d.stagesOn&&!d.stages.length)setStagesFromTask();if(!d.stagesOn)autoLevel();touch();return;}
    case "kr-importFile":{const f=el.files&&el.files[0];if(!f)return;const r=new FileReader();
      r.onload=()=>{try{const j=JSON.parse(r.result);if(!j||!Array.isArray(j.entries))throw 0;
        const ok=j.entries.filter(e=>e&&e.d&&Array.isArray(e.d.outcomes)).map(e=>({prog:e.prog||PROGRAMS[0].id,out:e.out==="en"?"en":(e.lang==="en"?"en":"pl"),courseId:e.courseId||"",cname:e.cname||"",d:Object.assign(freshDraft(),e.d)}));
        S.entries=S.entries.concat(ok);renderDyn();toast(U().imported(ok.length));}catch(e){toast(U().importErr);}el.value="";};
      r.readAsText(f);return;}
  }
});
ROOT.addEventListener("input",ev=>{
  const el=ev.target, d=S.draft;
  if(el.id==="kr-osearch"){S.q=el.value;renderOutcomes();return;}
  if(el.id==="kr-customCourse"){S.customCourse=el.value;renderOutput();save();return;}
  if(el.id==="kr-taskname"){d.taskname=el.value;isExample=false;renderOutput();save();return;}
  if(el.id==="kr-greennote"){d.greennote=el.value;renderLevel();renderOutput();save();return;}
  if(el.dataset.stname!==undefined){d.stages[+el.dataset.stname].name=el.value;renderOutput();save();return;}
});

/* =====================================================================
   TRYB PROSTY – 16 metod pomiaru efektów uczenia się (Uniwersytet SWPS)
   lv: domyślny poziom (może być łączony), skalibrowany do matrycy decyzyjnej
   „Model Sygnalizacji Świetlnej” (oprac. M. Kościelniak). To propozycje do zmiany.
   ===================================================================== */
const LVORD=["g","y","r"];
function freshSimple(){return {m:null,levels:[],name:"",stage:"",yu:[],gu:[],own:"",ownTouched:false,viva:false,prompts:false,outcomes:[],course:"",prog:""};}
const SDref={v:freshSimple()};
const SU=()=>ST[S.ui];
const M=n=>M16.find(x=>x.n===n);
function sortLv(a){return LVORD.filter(k=>a.includes(k));}
function suLabel(lv,id,L){const r=SUSES[lv].find(a=>a[0]===id);return r?(L==="pl"?r[1]:r[2]):id;}
function sDots(lvs){return '<span class="kr-marks">'+sortLv(lvs).map(dots).join("")+"</span>";}

function sApplyMethod(n){
  const sd=SDref.v, m=M(n); sd.m=n; sd.levels=m.lv.slice(); sd.yu=m.yu.slice(); sd.gu=m.gu.slice();
  sd.own=m.own[S.out]; sd.ownTouched=false; sd.name=""; sd.viva=false; sd.prompts=false;
}
function ownDefault(sd,L){const m=M(sd.m);return (m.ownG&&sd.levels.includes("g")&&sd.gu.includes("data"))?m.ownG[L]:m.own[L];}
function syncOwn(sd){if(sd.m&&!sd.ownTouched)sd.own=ownDefault(sd,S.out);}
function sLine(sd,L){
  if(!sd.m) return null; const m=M(sd.m), pl=L==="pl";
  const lv=sortLv(sd.levels); if(!lv.length) return null;
  let name=(sd.name.trim()||m[L]); if(sd.stage.trim()) name+=" – "+sd.stage.trim(); if(sd.outcomes.length) name+=" ("+sd.outcomes.join(", ")+")";
  const head=name+": "+lv.map(k=>SYM[k]).join("")+" "+lv.map(k=>CAPS[L][k]).join(" / ")+" >> ";
  const multi=lv.length>1, b=[];
  if(lv.length===1&&lv[0]==="r"){b.push(m.red[L]);b.push(pl?"Użycie AI jest zakazane.":"Use of AI is prohibited.");}
  else{
    if(lv.includes("g")){const g=sd.gu.map(x=>suLabel("g",x,L));b.push((pl?"AI jest wykorzystywana jako element zadania":"AI is used as part of the task")+(g.length?": "+g.join(", "):"")+(multi?(pl?" (Zielone).":" (Green)."):"."));}
    if(lv.includes("y")){const y=sd.yu.map(x=>suLabel("y",x,L));b.push((pl?"AI może wspierać":"AI may support")+(y.length?": "+y.join(", "):(pl?" pracę jako asystent":" the work as an assistant"))+(multi?(pl?" (Żółte).":" (Amber)."):"."));}
    if(lv.includes("r")){const own=(sd.ownTouched&&sd.own.trim())?sd.own.trim():ownDefault(sd,L);b.push((pl?"Samodzielnie: ":"Done independently: ")+own+(pl?" (Czerwone).":" (Red)."));}
    else b.push(pl?"Tezy, decyzje merytoryczne i finalna realizacja pozostają po stronie osoby studiującej.":"Theses, substantive decisions and the final execution remain with the student.");
    b.push((pl?"Wymagana deklaracja użycia AI":"An AI use declaration is required")+(sd.prompts?(pl?" i historia promptów":" together with the prompt history"):"")+".");
    if(sd.yu.includes("research")&&lv.includes("y")) b.push(SRC_NOTE[L]);
    if(sd.gu.includes("visual")&&lv.includes("g")) b.push(pl?"Treści syntetyczne muszą być wyraźnie oznaczone.":"Synthetic content must be clearly labelled.");
  }
  if(sd.viva) b.push(pl?"Obowiązuje obrona ustna rozwiązania.":"An oral defence of the work is required.");
  return head+b.join(" ");
}
function sDecl(sd,L){
  if(!sd.m) return null; const pl=L==="pl", lv=sortLv(sd.levels); if(!lv.length) return null;
  const m=M(sd.m), task=(sd.name.trim()||m[L])+(sd.stage.trim()?" – "+sd.stage.trim():"");
  if(lv.length===1&&lv[0]==="r") return pl
    ?"To zadanie ma światło CZERWONE – deklaracja użycia AI nie jest potrzebna.\n\nMożna dodać do instrukcji oświadczenie:\n„Oświadczam, że wykonałem/-am zadanie samodzielnie, bez użycia narzędzi sztucznej inteligencji.”"
    :"This task is RED – no AI use declaration is needed.\n\nYou can add a statement to the brief:\n“I declare that I completed this task independently, without using artificial intelligence tools.”";
  const o=[]; let n=1;
  o.push(pl?"DEKLARACJA WYKORZYSTANIA NARZĘDZI SZTUCZNEJ INTELIGENCJI":"DECLARATION OF THE USE OF ARTIFICIAL INTELLIGENCE TOOLS");
  o.push(pl?"(pkt 2.3 Polityki AI Uniwersytetu SWPS)":"(policy 2.3, SWPS University AI Policy)");
  o.push("");
  o.push((pl?"Przedmiot: ":"Course: ")+(sd.course.trim()||"……………………"));
  o.push((pl?"Zadanie: ":"Task: ")+task);
  o.push((pl?"Imię i nazwisko / nr albumu: ":"Name / student ID: ")+"……………………");
  o.push("");
  o.push((n++)+". "+(pl?"Narzędzie (nazwa, wersja, data użycia):":"Tool (name, version, date of use):"));
  o.push((n++)+". "+(pl?"Do czego użyto AI (zgodnie z zakresem dopuszczonym w sylabusie):":"What AI was used for (within the scope allowed in the syllabus):"));
  if(sd.prompts) o.push((n++)+". "+(pl?"Historia promptów (lub załącznik z zapisem rozmowy):":"Prompt history (or an attachment with the conversation log):"));
  o.push((n++)+". "+(pl?"Które wyniki AI wykorzystano, zmieniono lub odrzucono i dlaczego:":"Which AI outputs were used, changed or rejected, and why:"));
  if(lv.includes("g")&&sd.gu.includes("visual")) o.push(pl?"Treści syntetyczne zostały w pracy wyraźnie oznaczone: tak / nie dotyczy":"Synthetic content is clearly labelled in the work: yes / not applicable");
  o.push("");
  o.push(pl?"Uwaga: deklaracja nie jest wymagana przy standardowych narzędziach, których integralnym elementem jest AI (np. automatyczne usuwanie tła w Canvie), o ile główna kompozycja pracy jest Twoja (pkt 2.3 polityki).":"Note: no declaration is needed for standard tools with built-in AI (e.g. automatic background removal in Canva), provided the main composition of the work is yours (policy 2.3).");
  o.push("");
  o.push(pl?"Oświadczam, że korzystałem/-am z AI wyłącznie w zakresie dopuszczonym dla tego zadania"+(lv.includes("r")?", elementy oznaczone jako samodzielne wykonałem/-am bez AI":"")+", zweryfikowałem/-am uzyskane treści i potrafię wyjaśnić oraz uzasadnić przedstawione rozwiązanie."
    :"I declare that I used AI only within the scope permitted for this task"+(lv.includes("r")?", that I completed the parts marked as independent without AI":"")+", that I have verified the content obtained, and that I can explain and justify the solution presented.");
  return o.join("\n");
}
let sTab="entry";
function renderSimpleStatic(){
  const t=SU(), u=U();
  ["ss1h","ss1s","ss2h","ss2s","ss3h","ss3s","ss4h","ss4s"].forEach(k=>{$(k).textContent=t[k];});
  ["sShowLv","sName","sStage","sStageHint","sYu","sGu","sOwn","sOut","sOutNote","sProg","sSearch","sOutlang","sCourse"].forEach(k=>{const el=$("t-"+k);if(el)el.textContent=t[k];});
  $("t-mode").textContent=t.mode; $("mode-simple").textContent=t.simple; $("mode-adv").textContent=t.adv;
  $("sName").placeholder=t.sNamePh; $("sStage").placeholder=t.sStagePh; $("sCourse").placeholder=t.sCoursePh;
  $("sCopy").textContent=u.copy; $("sAdd").textContent=u.add;
  $("sTabs").innerHTML=["entry","decl"].map(k=>'<button type="button" data-stab="'+k+'" aria-pressed="'+(sTab===k)+'">'+esc(t.sTabs[k])+'</button>').join("");
  $("sOutlang").innerHTML=["pl","en"].map(l=>'<option value="'+l+'">'+esc(u.langNames[l])+'</option>').join("");
  $("sOsearch").placeholder=t.sSearchPh;
  $("sProg").innerHTML=progsFor("prosty").map(p=>'<option value="'+p.id+'">'+esc(p.name[S.ui])+'</option>').join("");
}
function renderSimple(){
  const t=SU(), u=U(), sd=SDref.v, L=S.out; syncOwn(sd);
  $("mcards").innerHTML=M16.map(m=>'<button type="button" class="kr-mcard'+(sd.m===m.n?" kr-on":"")+'" data-m16="'+m.n+'" aria-pressed="'+(sd.m===m.n)+'"><span class="kr-n">'+m.n+'</span><span class="kr-nm">'+esc(m[S.ui])+'</span>'+(S.showLv?'<span class="kr-lvs">'+sDots(m.lv)+' '+esc(sortLv(m.lv).map(k=>t.levelLbl[k]).join(" / "))+'</span>':"")+'</button>').join("");
  $("sShowLv").checked=S.showLv; $("sShowLvWrap").classList.toggle("kr-on",S.showLv);
  const has=!!sd.m; $("sStep2").hidden=!has; $("sStep3").hidden=!has;
  $("sOutlang").value=L; $("sCourse").value=sd.course; $("sProg").value=sProgOf(sd).id;
  if(has){
    const m=M(sd.m), same=sortLv(sd.levels).join()===sortLv(m.lv).join();
    const needG=!sd.levels.includes("g")&&sd.outcomes.some(id=>{const o=sOutById(sd,id);return o&&o.lvl==="g";});
    const gBtn=needG?'<p class="kr-small"><b>'+esc(t.greenFromOut)+'</b> <button type="button" class="kr-linkbtn" data-addgreen="1">'+esc(t.addGreen)+'</button></p>':"";
    $("sSuggest").innerHTML='<div class="kr-hintbox"><h3>'+esc(t.suggested)+': '+sDots(m.lv)+' '+esc(sortLv(m.lv).map(k=>t.levelLbl[k]).join(" / "))+'</h3><p class="kr-small"><b>'+esc(t.why)+':</b> '+esc(m.why[S.ui])+'</p>'+(same?"":'<p class="kr-small"><button type="button" class="kr-linkbtn" id="kr-sUseSug">'+esc(t.useSug)+'</button></p>')+gBtn+'</div>';
    $("sLevels").innerHTML=["r","y","g"].map(k=>{const on=sd.levels.includes(k);return '<button type="button" class="kr-lvbtn kr-'+k+(on?" kr-on":"")+'" data-slevel="'+k+'" aria-pressed="'+on+'"><span class="kr-t">'+dots(k)+esc(LV[k][S.ui].name)+(m.lv.includes(k)?'<span class="kr-badge">'+esc(u.suggested)+'</span>':"")+'</span><span class="kr-d">'+esc(LV[k][S.ui].tag)+'</span></button>';}).join("");
    const lv=sd.levels;
    $("sYuWrap").hidden=!lv.includes("y"); $("sGuWrap").hidden=!lv.includes("g"); $("sOwnWrap").hidden=!(lv.includes("r")&&lv.length>1);
    $("sYu").innerHTML=SUSES.y.map(a=>{const on=sd.yu.includes(a[0]);return '<label class="kr-opt'+(on?" kr-on":"")+'"><input type="checkbox" id="kr-syu-'+a[0]+'" data-syu="'+a[0]+'" '+(on?"checked":"")+'><span>'+esc(S.ui==="pl"?a[1]:a[2])+(POL_MARKS&&a[3]?'<span class="kr-pol">3.1</span>':"")+'</span></label>';}).join("");
    $("sGu").innerHTML=SUSES.g.map(a=>{const on=sd.gu.includes(a[0]);return '<label class="kr-opt'+(on?" kr-on":"")+'"><input type="checkbox" id="kr-sgu-'+a[0]+'" data-sgu="'+a[0]+'" '+(on?"checked":"")+'><span>'+esc(S.ui==="pl"?a[1]:a[2])+(POL_MARKS&&a[3]?'<span class="kr-pol">3.1</span>':"")+'</span></label>';}).join("");
    if(document.activeElement!==$("sOwn")) $("sOwn").value=sd.own;
    if(document.activeElement!==$("sName")) $("sName").value=sd.name;
    if(document.activeElement!==$("sStage")) $("sStage").value=sd.stage;
    const ex=L==="pl"?m.ex:[]; $("t-sNameHint").textContent=ex.length?t.sNameHint:""; $("t-sNameHint").hidden=!ex.length;
    $("sNameList").innerHTML=ex.map(x=>'<option value="'+esc(x[0].toUpperCase()+x.slice(1))+'">').join("");
    const ai=lv.some(k=>k!=="r");
    $("sExtra").innerHTML=[["viva",t.viva,true],["prompts",t.prompts,ai]].filter(x=>x[2]).map(x=>'<label class="kr-opt'+(sd[x[0]]?" kr-on":"")+'"><input type="checkbox" id="kr-sx-'+x[0]+'" data-sx="'+x[0]+'" '+(sd[x[0]]?"checked":"")+'><span>'+esc(x[1])+'</span></label>').join("");
    const outs=sOutcomes(sd);
    renderSOutList(sd);
    $("sOutChips").innerHTML=sd.outcomes.map(id=>{const o=sOutById(sd,id);return '<span class="kr-selchip">'+(o?dots(o.lvl):"")+esc(id)+'<button type="button" data-sunout="'+id+'" aria-label="'+esc(u.del+" "+id)+'">×</button></span>';}).join("");
    const hints=sd.outcomes.map(id=>sOutById(sd,id)).filter(Boolean);
    const diff=hints.some(o=>!sd.levels.includes(o.lvl));
    $("sOutHints").innerHTML=hints.length?'<div class="kr-hintbox"><ul>'+hints.map(o=>'<li>'+dots(o.lvl)+'<span class="kr-code">'+o.id+'</span><span>'+esc(o.why[S.ui])+'</span></li>').join("")+'</ul>'+(diff?'<p class="kr-small"><b>'+esc(t.outDiff)+'</b></p>':"")+gBtn+'</div>':"";
    if(sd.outcomes.length) $("sOutDetails").open=true;
  }
  [...$("sTabs").children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.stab===sTab));
  $("sWhere").textContent=t.sWhere[sTab];
  const txt=!sd.m?null:(sTab==="entry"?sLine(sd,L):sDecl(sd,L));
  const out=$("sText");
  if(txt==null){out.innerHTML='<span class="kr-empty">'+esc(!sd.m?t.pick:t.noLevel)+'</span>';$("sCopy").disabled=true;$("sAdd").disabled=true;}
  else{out.textContent=txt;$("sCopy").disabled=false;$("sAdd").disabled=false;}
  $("sAdd").textContent=S.editing!=null?u.update:u.add;
  if(sd.m){$("sVar").hidden=false;$("sVar").innerHTML='<h3>'+esc(t.watch)+'</h3><p class="kr-small">'+esc(M(sd.m).vr[S.ui])+'</p>';}else $("sVar").hidden=true;
}
/* lista efektów w trybie prostym: wyszukiwanie, filtr W/U/K, pola wyboru */
function renderSOutList(sd){
  const t=SU(), u=U(), outs=sOutcomes(sd);
  $("sOsearchWrap").hidden=!outs.length;
  const cats=["W","U","K"].filter(k=>outs.some(o=>o.cat===k)); if(!cats.includes(S.scat))S.scat="";
  $("sCatfilters").setAttribute("aria-label",t.sCats);
  $("sCatfilters").innerHTML=cats.length>1?[["",u.all]].concat(cats.map(k=>[k,u.cats[k]])).map(c=>'<button type="button" class="kr-chipbtn" data-scat="'+c[0]+'" aria-pressed="'+(S.scat===c[0])+'">'+esc(c[1])+'</button>').join(""):"";
  const list=outs.filter(o=>(!S.scat||o.cat===S.scat)&&matchQ(S.sq,o.id,o[S.ui]));
  $("sOlist").innerHTML=list.length?list.map(o=>{const sel=sd.outcomes.includes(o.id);
    return '<label class="kr-oitem'+(sel?" kr-sel":"")+'" for="kr-scb-'+o.id+'"><input type="checkbox" id="kr-scb-'+o.id+'" data-soid="'+o.id+'" '+(sel?"checked":"")+'><span class="kr-code">'+esc(o.id)+'</span><span class="kr-otext">'+esc(o[S.ui])+'</span><span title="'+esc(u.suggested+": "+lvName(o.lvl))+'">'+dots(o.lvl)+'</span></label>';
  }).join(""):'<div class="kr-empty" style="padding:12px">'+esc(u.noResults)+'</div>';
  const msg=t.sCount(list.length,outs.length); if($("sOcount").textContent!==msg)$("sOcount").textContent=msg;
}
function renderMode(){
  [...$("modeseg").children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.mode===S.mode));
  $("simpleMain").hidden=S.mode!=="simple"; $("advMain").hidden=S.mode!=="adv";
}

ROOT.addEventListener("click",ev=>{
  const el=ev.target.closest("[data-scat],[data-addgreen],[data-mode],[data-m16],[data-slevel],[data-stab],[data-sunout],#kr-sUseSug,#kr-sCopy,#kr-sAdd");
  if(!el)return; const sd=SDref.v;
  if(el.dataset.scat!==undefined){S.scat=el.dataset.scat;renderSOutList(sd);const b=ROOT.querySelector('[data-scat="'+S.scat+'"]');b&&b.focus();return;}
  if(el.dataset.addgreen){if(!sd.levels.includes("g"))sd.levels.push("g");if(!sd.gu.length)sd.gu=M(sd.m).gu.slice();renderSimple();save();return;}
  if(el.dataset.mode){S.mode=el.dataset.mode;renderMode();save();return;}
  if(el.dataset.m16){sApplyMethod(+el.dataset.m16);S.editing=null;renderSimple();save();return;}
  if(el.dataset.slevel){const k=el.dataset.slevel;if(sd.levels.includes(k))sd.levels=sd.levels.filter(x=>x!==k);else sd.levels.push(k);renderSimple();save();return;}
  if(el.dataset.stab){sTab=el.dataset.stab;renderSimple();return;}
  if(el.dataset.sunout){sd.outcomes=sd.outcomes.filter(x=>x!==el.dataset.sunout);renderSimple();save();return;}
  if(el.id==="kr-sUseSug"){sd.levels=M(sd.m).lv.slice();renderSimple();save();return;}
  if(el.id==="kr-sCopy"){copyText($("sText").textContent);return;}
  if(el.id==="kr-sAdd"){const entry={kind:"simple",out:S.out,cname:sd.course.trim(),sd:JSON.parse(JSON.stringify(sd))};
    if(S.editing!=null){S.entries[S.editing]=entry;S.editing=null;toast(U().updated);}else{S.entries.push(entry);toast(U().added);}
    const keep=sd.course, keepP=sd.prog; SDref.v=freshSimple(); SDref.v.course=keep; SDref.v.prog=keepP; keepInPlace("sAdd",()=>{renderSimple(); renderEntries();}); save(); return;}
});
ROOT.addEventListener("change",ev=>{
  const el=ev.target, sd=SDref.v;
  if(el.dataset.syu){const k=el.dataset.syu;sd.yu=el.checked?[...new Set(sd.yu.concat(k))]:sd.yu.filter(x=>x!==k);renderSimple();save();return;}
  if(el.dataset.sgu){const k=el.dataset.sgu;sd.gu=el.checked?[...new Set(sd.gu.concat(k))]:sd.gu.filter(x=>x!==k);renderSimple();save();return;}
  if(el.dataset.sx){sd[el.dataset.sx]=el.checked;renderSimple();save();return;}
  if(el.id==="kr-sShowLv"){S.showLv=el.checked;renderSimple();save();return;}
  if(el.id==="kr-sOutlang"){S.out=el.value;relang();if(sd.m&&!sd.ownTouched)sd.own=M(sd.m).own[S.out];renderSimple();renderCourse();renderOutput();save();return;}
  if(el.id==="kr-sProg"){const pr=sProgOf(sd);sd.prog=el.value;if(sProgOf(sd).outcomes!==pr.outcomes)sd.outcomes=[];if(progsFor("zaawansowany").some(p=>p.id===el.value)){S.prog=el.value;renderStatic();renderDyn();}else{renderSimple();save();}return;}
  if(el.dataset.soid){const id=el.dataset.soid;sd.outcomes=el.checked?[...new Set(sd.outcomes.concat(id))]:sd.outcomes.filter(x=>x!==id);const st=$("sOlist").scrollTop;renderSimple();save();$("sOlist").scrollTop=st;const n=$("scb-"+id);n&&n.focus({preventScroll:true});return;}
});
ROOT.addEventListener("input",ev=>{
  const el=ev.target, sd=SDref.v;
  if(el.id==="kr-sOsearch"){S.sq=el.value;renderSOutList(sd);return;}
  if(el.id==="kr-sName"){sd.name=el.value;renderSimple();save();return;}
  if(el.id==="kr-sStage"){sd.stage=el.value;renderSimple();save();return;}
  if(el.id==="kr-sOwn"){sd.own=el.value;sd.ownTouched=true;renderSimple();save();return;}
  if(el.id==="kr-sCourse"){sd.course=el.value;renderSimple();save();return;}
});

ROOT.addEventListener("keydown",ev=>{const el=ev.target;if(el.dataset&&el.dataset.soid&&ev.key==="Enter"){ev.preventDefault();el.click();}});
ROOT.addEventListener("click",ev=>{if(ev.target.closest("#kr-importBtn"))$("importFile").click();});
/* po przebudowie fragmentu przywróć fokus na odpowiadający przycisk (klawiatura) */
ROOT.addEventListener("click",ev=>{const el=ev.target.closest("button[data-m16],button[data-slevel],button[data-level],button[data-stab],button[data-tab],button[data-mode],button[data-addgreen]");if(!el||ROOT.contains(el))return;const a=[...el.attributes].find(x=>x.name.startsWith("data-"));if(!a)return;const n=ROOT.querySelector("button["+a.name+'="'+a.value+'"]');if(n)n.focus();});
/* ---------- START ---------- */
if(!load()){
  isExample=true;
  const ex=courses().find(c=>c.pl==="Programowanie obiektowe");
  if(ex){S.courseId=ex.id;S.draft=freshDraft();applyMethod(3);}
  S.draft.uses=["barriers","tutor","debug","tests","lang"];S.draft.docs=["decl","prompts","history"];
}
renderAll();
}
})();
