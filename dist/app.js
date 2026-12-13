'use strict';
(() => {
const $=s=>document.querySelector(s), lang=window.AI_GUIDE_LANGUAGE, U=window.AI_GUIDE_UI;
const categories=window.AI_GUIDE_CATEGORIES, base=structuredClone(window.AI_GUIDE_PRACTICES);
const storageKey='swps-ai-guide-editor-v1'+(lang==='en'?'-en':'');
const assetPath=(lang==='en'?'../':'')+'assets/polityka-ai-swps-2026.pdf';
const escape=str=>String(str||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalize=str=>String(str).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/Ł/g,'L').toLowerCase();
let practices=structuredClone(base),localDraft=false,toastTimer,searchTimer;
function validData(value){
 if(!Array.isArray(value)||!value.length||value.length>150)throw new Error(U.invalid);
 const ids=new Set();
 return value.map(p=>{
  if(!p||typeof p.id!=='string'||!/^[a-z0-9-]{1,100}$/.test(p.id)||ids.has(p.id)||!categories.some(c=>c.id===p.category))throw new Error(U.invalid);
  ids.add(p.id);
  for(const key of ['title','lead','note','prompt'])if(typeof p[key]!=='string'||p[key].length>20000)throw new Error(U.invalid);
  if(!p.title.trim()||p.title.length>150||!p.lead.trim()||!Array.isArray(p.steps)||p.steps.length>50||p.steps.some(s=>typeof s!=='string'||s.length>10000))throw new Error(U.invalid);
  return {id:p.id,category:p.category,title:p.title,lead:p.lead,steps:[...p.steps],note:p.note,prompt:p.prompt,source:''};
 });
}
try{const saved=localStorage.getItem(storageKey);if(saved){practices=validData(JSON.parse(saved).practices);localDraft=true;}}catch(e){/* Published content remains available when storage is disabled. */}
function toast(text){$('#toast').textContent=text;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),5000);}
async function copyText(text,message=U.copiedText){
 try{await navigator.clipboard.writeText(text);toast(message);return true;}
 catch(e){const focus=document.activeElement,field=document.createElement('textarea');field.value=text;field.tabIndex=-1;field.style.cssText='position:fixed;opacity:0;left:0;top:0';document.body.append(field);field.select();let ok=false;try{ok=document.execCommand('copy');}catch(e){}field.remove();focus?.focus({preventScroll:true});toast(ok?message:U.copyError);return ok;}
}
function render(){
 const openGroups=new Set([...document.querySelectorAll('.practice-group[open]')].map(e=>e.dataset.category));
 const openItems=new Set([...document.querySelectorAll('.practice-item[open]')].map(e=>e.dataset.practice));
 const query=normalize($('#practiceSearch').value.trim());
 const terms=query.split(/\s+/).filter(Boolean).map(t=>t.length>4?t.replace(lang==='pl'?/[aiyeu]$/:/s$/,''):t);let count=0;
 $('#practiceGroups').innerHTML=categories.map((category,i)=>{
  const items=practices.filter(p=>p.category===category.id&&(!query||terms.every(t=>normalize([p.id,p.title,p.lead,...p.steps,p.note,p.prompt,p.prompt?'prompt prompty prompts':''].join(' ')).includes(t))));count+=items.length;if(!items.length)return '';
  return `<details class="practice-group" data-category="${category.id}" ${query||openGroups.has(category.id)?'open':''}><summary><span class="group-index" aria-hidden="true">0${i+1}</span><span class="group-label"><span class="group-title">${escape(category.title)}</span><span class="group-description">${escape(category.description)}</span></span><span class="group-meta"><span class="practice-count">${U.count(items.length)}</span><span class="plus" aria-hidden="true">+</span></span></summary><div class="group-body">${items.map(p=>`<details class="practice-item" id="praktyka-${p.id}" data-practice="${p.id}" ${query||openItems.has(p.id)?'open':''}><summary>${escape(p.title)}</summary><div class="practice-body"><p>${escape(p.lead)}</p>${p.steps.length?`<ul>${p.steps.map((step,index)=>`<li>${index===0&&['recenzent','lektura'].includes(p.id)?`<strong>${escape(step)}</strong>`:escape(step)}</li>`).join('')}</ul>`:''}${p.note?`<p class="practice-note"><strong>${U.note}</strong> ${escape(p.note)}</p>`:''}${p.prompt?`<div class="copy-block"><div class="copy-block-top"><span>${U.adapt}</span><button type="button" class="copy-button" data-copy="${p.id}" aria-label="${U.copy}: ${escape(p.title)}">${U.copy}</button></div><p class="copy-text">${escape(p.prompt)}</p></div>`:''}<button type="button" class="text-link practice-link" data-link="${p.id}" aria-label="${U.copyLink}: ${escape(p.title)}">${U.copyLink}</button></div></details>`).join('')}</div></details>`;
 }).join('');
 $('#searchStatus').textContent=query?U.found(count,practices.length):U.all(practices.length);$('#noResults').hidden=count>0;$('#localNotice').hidden=!localDraft;$('#expandAll').textContent=U.expand;
}
function revealHash(){
 let hash;try{hash=decodeURIComponent(location.hash.slice(1));}catch(e){return;}
 if(!hash.startsWith('praktyka-'))return;const item=document.getElementById(hash);
 if(item){item.closest('.practice-group').open=true;item.open=true;requestAnimationFrame(()=>item.scrollIntoView({block:'start'}));}
}
$('#practiceSearch').addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(render,180);});
$('#practiceGroups').addEventListener('click',async e=>{
 const copy=e.target.closest('[data-copy]');
 if(copy){const p=practices.find(p=>p.id===copy.dataset.copy);if(p&&await copyText(p.prompt)){copy.textContent=U.copied;copy.setAttribute('aria-label',`${U.copied}: ${p.title}`);setTimeout(()=>{if(copy.isConnected){copy.textContent=U.copy;copy.setAttribute('aria-label',`${U.copy}: ${p.title}`);}},2400);}}
 const link=e.target.closest('[data-link]');if(link){const url=new URL(location.href);url.hash='praktyka-'+link.dataset.link;await copyText(url.href,U.copiedLink);}
});
$('#expandAll').addEventListener('click',()=>{const expand=$('#expandAll').textContent===U.expand;document.querySelectorAll('.practice-group,.practice-item').forEach(e=>e.open=expand);$('#expandAll').textContent=expand?U.collapse:U.expand;});
document.querySelectorAll('[data-open-category]').forEach(link=>link.addEventListener('click',()=>{if($('#practiceSearch').value){$('#practiceSearch').value='';render();}const group=document.querySelector(`[data-category="${link.dataset.openCategory}"]`);if(group)group.open=true;}));
const mobileMenu=matchMedia('(max-width:960px)');
function closeMenu(restore=false){$('#sidebar').classList.remove('open');$('#menuToggle').setAttribute('aria-expanded','false');if(restore&&mobileMenu.matches)$('#menuToggle').focus();}
$('#menuToggle').addEventListener('click',()=>{const open=$('#menuToggle').getAttribute('aria-expanded')!=='true';if(!open){closeMenu(true);return;}$('#sidebar').classList.add('open');$('#menuToggle').setAttribute('aria-expanded','true');$('#sidebar').querySelector('button,a')?.focus();});
$('#sidebarClose')?.addEventListener('click',()=>closeMenu(true));
$('#sidebar').addEventListener('focusout',()=>{setTimeout(()=>{if(mobileMenu.matches&&!$('#sidebar').contains(document.activeElement)&&document.activeElement!==$('#menuToggle'))closeMenu();},0);});
document.addEventListener('click',e=>{if(!e.target.closest('#sidebar')&&!e.target.closest('#menuToggle'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#sidebar').classList.contains('open'))closeMenu(true);});
mobileMenu.addEventListener('change',()=>closeMenu());
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',()=>{const target=document.getElementById(link.hash.slice(1));if(!target)return;const focusTarget=target.querySelector('h1,h2,h3')||target;focusTarget.setAttribute('tabindex','-1');requestAnimationFrame(()=>focusTarget.focus({preventScroll:true}));if(link.closest('#sidebar'))closeMenu();}));
function updateLanguages(){document.querySelectorAll('.language-switch a').forEach(link=>{const url=new URL(link.href);url.hash=location.hash;link.href=url.href;});}
updateLanguages();window.addEventListener('hashchange',()=>{updateLanguages();revealHash();});
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{const entry=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0];if(entry)document.querySelectorAll('#sidebar nav a').forEach(a=>{const active=a.hash==='#'+entry.target.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});},{rootMargin:'-100px 0px -50% 0px',threshold:0});document.querySelectorAll('main>.section').forEach(s=>observer.observe(s));}
const policyDialog=$('#policyDialog');let policyTrigger=null,policyIds=[],policyOriginal=false;
function fillPolicy(){
 const useEnglish=lang==='en'&&!policyOriginal,policy=useEnglish?window.AI_GUIDE_POLICY_EN:window.AI_GUIDE_POLICY,sections=policyIds.map(id=>policy[id]).filter(Boolean);if(!sections.length)return;
 $('#policyDialogTitle').textContent=(sections.length===1?U.section:U.sections)+' '+sections.map(s=>s.id).join(', ');
 $('#policyContent').lang=useEnglish?'en':'pl';
 $('#policyContent').innerHTML=sections.map(section=>`<article class="policy-quote"><p class="policy-locator" lang="${lang}">${U.section} ${escape(section.id)} · PDF ${U.page} ${section.page}</p><h3>${escape(section.title)}</h3>${section.paragraphs.map(text=>`<p>${escape(text)}</p>`).join('')}${section.levels?`<p class="policy-table-note" lang="${lang}">${U.tableNote}</p>${section.levels.map(level=>`<div class="policy-level"><h4>${escape(level.name)}</h4><dl><dt>${useEnglish?U.status:'Status AI'}</dt><dd>${escape(level.status)}</dd><dt>${useEnglish?U.goals:'Przykładowe cele'}</dt><dd>${escape(level.goals)}</dd><dt>${useEnglish?U.examples:'Przykłady zastosowań'}</dt><dd>${escape(level.examples)}</dd></dl></div>`).join('')}`:''}</article>`).join('');
 $('#policyPdfLink').href=assetPath+'#page='+sections[0].page;
 $('#policyTranslationNote').hidden=lang!=='en';$('#policyLanguageToggle').hidden=lang!=='en';$('#policyTranslationNote').textContent=policyOriginal?U.originalNote:U.translationNote;$('#policyLanguageToggle').textContent=policyOriginal?U.translation:U.original;
}
document.addEventListener('click',e=>{const trigger=e.target.closest('[data-policy]');if(!trigger)return;policyTrigger=trigger;policyIds=trigger.dataset.policy.split(',').map(s=>s.trim());policyOriginal=false;fillPolicy();policyDialog.showModal();policyDialog.scrollTop=0;$('#closePolicy').focus();});
$('#policyLanguageToggle').addEventListener('click',()=>{policyOriginal=!policyOriginal;fillPolicy();$('#policyLanguageToggle').focus({preventScroll:true});});
$('#closePolicy').addEventListener('click',()=>policyDialog.close());policyDialog.addEventListener('close',()=>{if(policyTrigger?.isConnected)policyTrigger.focus({preventScroll:true});});
policyDialog.addEventListener('click',e=>{if(e.target!==policyDialog)return;const r=policyDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)policyDialog.close();});
const dialog=$('#editorDialog');let editorTrigger=null;
function selectOptions(id){$('#practiceSelect').innerHTML=practices.map(p=>`<option value="${p.id}">${escape(p.title)}</option>`).join('');if(id)$('#practiceSelect').value=id;loadEditor();}
function loadEditor(){const p=practices.find(p=>p.id===$('#practiceSelect').value);if(!p)return;$('#editCategory').value=p.category;$('#editTitle').value=p.title;$('#editLead').value=p.lead;$('#editSteps').value=p.steps.join('\n');$('#editNote').value=p.note;$('#editPrompt').value=p.prompt;$('#editorStatus').textContent='';['#editTitle','#editLead'].forEach(s=>$(s).removeAttribute('aria-invalid'));}
function openEditor(e){editorTrigger=e.currentTarget;selectOptions();dialog.showModal();$('#closeEditor').focus();}
$('#editCategory').innerHTML=categories.map(c=>`<option value="${c.id}">${escape(c.title)}</option>`).join('');
$('#openEditor').addEventListener('click',openEditor);$('#openEditorNotice').addEventListener('click',openEditor);$('#closeEditor').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>editorTrigger?.focus({preventScroll:true}));$('#practiceSelect').addEventListener('change',loadEditor);
function saveDraft(){localDraft=true;let saved=true;try{localStorage.setItem(storageKey,JSON.stringify({version:1,language:lang,practices}));}catch(e){saved=false;}render();return saved;}
$('#editorForm').addEventListener('submit',e=>{
 e.preventDefault();const index=practices.findIndex(p=>p.id===$('#practiceSelect').value);if(index<0)return;
 let invalid=null;['#editTitle','#editLead'].forEach(s=>{const field=$(s);field.removeAttribute('aria-invalid');if(!field.value.trim()){field.setAttribute('aria-invalid','true');invalid=invalid||field;}});if(invalid){$('#editorStatus').textContent=U.required;invalid.focus();return;}
 practices[index]={id:practices[index].id,category:$('#editCategory').value,title:$('#editTitle').value.trim(),lead:$('#editLead').value.trim(),steps:$('#editSteps').value.split('\n').map(s=>s.trim()).filter(Boolean),note:$('#editNote').value.trim(),prompt:$('#editPrompt').value.trim(),source:''};
 const id=practices[index].id,saved=saveDraft();selectOptions(id);$('#editorStatus').textContent=saved?U.saved:U.sessionOnly;
});
$('#newPractice').addEventListener('click',()=>{const p={id:'wlasna-'+Date.now(),category:categories[0].id,title:U.newTitle,lead:U.newLead,steps:[],note:'',prompt:'',source:''};practices.push(p);selectOptions(p.id);$('#editTitle').focus();$('#editorStatus').textContent=U.newStatus;});
$('#exportContent').addEventListener('click',()=>{const blob=new Blob([JSON.stringify({version:1,language:lang,exportedAt:new Date().toISOString(),practices},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='swps-ai-practices-'+lang+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);$('#editorStatus').textContent=U.exported;});
$('#importContent').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>2000000)throw new Error(U.sizeError);let data;try{data=JSON.parse(await file.text());}catch(e){throw new Error(U.invalid);}if(data.version!==1)throw new Error(U.versionError);if((data.language||'pl')!==lang)throw new Error(U.languageError);practices=validData(data.practices);const saved=saveDraft();selectOptions();$('#editorStatus').textContent=saved?U.imported:U.importSession;}catch(error){$('#editorStatus').textContent=U.importError+error.message;}e.target.value='';});
$('#resetContent').addEventListener('click',()=>{if(!confirm(U.resetQuestion))return;practices=structuredClone(base);localDraft=false;try{localStorage.removeItem(storageKey);}catch(e){}render();selectOptions();$('#editorStatus').textContent=U.resetDone;});
let printOpen=[];window.addEventListener('beforeprint',()=>{printOpen=[...document.querySelectorAll('details')].map(el=>[el,el.open]);printOpen.forEach(([el])=>el.open=true);});window.addEventListener('afterprint',()=>printOpen.forEach(([el,open])=>el.open=open));
render();revealHash();
})();
