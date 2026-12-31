/* Testy kreatora wpisów (dist/kreator/). Uruchamiaj po każdej zmianie kreatora lub jego danych.
   Sprawdza w wersji PL i EN:
   - scenariusz: format wpisu, wpis z zielonym, deklaracja, komunikat po dodaniu, tryb zaawansowany;
   - brak błędów w konsoli i brak przewijania w poziomie (1366 px i 390 px);
   - obsługę klawiaturą (pola wyboru efektów, karty metod, fokus po przebudowie);
   - wyszukiwanie efektów (kod, słowa, bez polskich znaków, filtry W/U/K, klawiatura) w obu trybach;
   - kierunki tylko dla trybu prostego (bez kart, tylko PL): lista kierunków, efekty, podpowiedzi;
   - brak przeskoku ekranu po „Dodaj do listy przedmiotu” i ukryte etykiety „3.1” (widoczne z ?kreator-pkt=1);
   - dostępność: axe-core, reguły WCAG 2.0/2.1/2.2 A i AA, oba tryby, 1366 px i 390 px.
   Wynik: lista OK/BŁĄD i kod wyjścia 0 (wszystko zaliczone) lub 1.

   Uruchomienie (zależności tylko do testów, poza repozytorium):
     mkdir -p /tmp/syllabai-testy && cd /tmp/syllabai-testy
     npm install playwright axe-core && npx playwright install chromium
     NODE_PATH=/tmp/syllabai-testy/node_modules node <repo>/review/tools/kreator-testy.js
   Skrypt sam uruchamia serwer `python3 -m http.server` dla dist/ na porcie 8765 (zmienna PORT). */
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');
const { chromium } = require('playwright');

const PORT = process.env.PORT || '8765';
const BASE = `http://localhost:${PORT}`;
const DIST = path.resolve(__dirname, '..', '..', 'dist');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

let failed = 0;
function check(name, ok, detail) {
  if (!ok) failed++;
  console.log((ok ? 'OK    ' : 'BŁĄD  ') + name + (ok || detail === undefined ? '' : '  →  ' + JSON.stringify(detail).slice(0, 400)));
}

async function waitForServer() {
  for (let i = 0; i < 50; i++) {
    try { const r = await fetch(BASE + '/'); if (r.ok) return; } catch (e) { /* jeszcze nie działa */ }
    await new Promise(r => setTimeout(r, 200));
  }
  throw new Error('Serwer podglądu nie wystartował na ' + BASE);
}

async function openPage(browser, url, width, height) {
  const p = await browser.newPage({ viewport: { width, height } });
  p._errs = [];
  p.on('pageerror', e => p._errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') p._errs.push(m.text()); });
  await p.goto(url + '#sylabusy');
  await p.waitForSelector('#kreator [data-m16="1"]', { timeout: 10000 });
  return p;
}

const text = (p, sel) => p.textContent(sel);
const scrollW = p => p.evaluate(() => document.documentElement.scrollWidth);

async function axeRun(p) {
  await p.addScriptTag({ content: AXE });
  return p.evaluate(async tags => {
    const r = await axe.run(document.getElementById('kreator'), { runOnly: { type: 'tag', values: tags } });
    return r.violations.map(v => v.id + ' (' + v.nodes.length + ')');
  }, TAGS);
}

async function scenario(browser, lang) {
  const url = BASE + (lang === 'en' ? '/en/' : '/');
  const L = lang === 'en'
    ? { yr: '[••][•] AMBER / RED', gyr: '[•••][••][•] GREEN / AMBER / RED', toast: 'Entry added to the list', canva: 'Canva', course: 'Object-Oriented Programming', adv: '[••] AMBER', src: 'Non-existent sources must be explained' }
    : { yr: '[••][•] ŻÓŁTE / CZERWONE', gyr: '[•••][••][•] ZIELONE / ŻÓŁTE / CZERWONE', toast: 'Dodano wpis do listy', canva: 'Canvie', course: 'Programowanie obiektowe', adv: '[••] ŻÓŁTE', src: 'Nieistniejące źródła wymagają wyjaśnienia' };
  const p = await openPage(browser, url, 1366, 900);
  const tag = lang.toUpperCase() + ': ';

  await p.click('[data-m16="5"]');
  const e5 = await text(p, '#kr-sText');
  check(tag + 'metoda 5 – format „Nazwa: ' + L.yr + ' >> …”', e5.includes(': ' + L.yr + ' >> '), e5.slice(0, 120));

  await p.click('[data-m16="4"]');
  check(tag + 'metoda 4 z wyszukiwaniem źródeł – zdanie o lekturze źródeł', (await text(p, '#kr-sText')).includes(L.src));
  await p.click('#kr-syu-research');
  check(tag + 'bez wyszukiwania źródeł – brak zdania o lekturze', !(await text(p, '#kr-sText')).includes(L.src));

  await p.click('[data-m16="6"]');
  await p.click('#kreator [data-slevel="g"]');
  const e6 = await text(p, '#kr-sText');
  check(tag + 'metoda 6 z zielonym – poziomy od najwyższego', e6.includes(L.gyr), e6.slice(0, 120));

  await p.click('[data-stab="decl"]');
  const decl = await text(p, '#kr-sText');
  check(tag + 'deklaracja zawiera klauzulę pkt 2.3 (Canva)', decl.includes(L.canva) && decl.includes('2.3'));
  await p.click('[data-stab="entry"]');

  const pos = () => p.evaluate(() => { const o = document.querySelector('#kr-simpleMain .kr-out'), sc = o.querySelector('.kr-scroll'), b = document.querySelector('#kr-sAdd').getBoundingClientRect(); return { pos: getComputedStyle(o).position, scrolls: sc.scrollHeight > sc.clientHeight + 1, btnIn: b.bottom <= innerHeight && b.top >= 0, panelFits: o.getBoundingClientRect().height <= innerHeight }; });
  await p.click('[data-m16="7"]'); await p.waitForTimeout(150);
  await p.evaluate(() => document.querySelector('#kr-sStep3').scrollIntoView({ block: 'start', behavior: 'instant' })); await p.waitForTimeout(150);
  const tall = await pos();
  check(tag + 'długi wpis – panel pływa, przewija się tylko treść, przycisk „Dodaj” widoczny', tall.pos === 'sticky' && tall.panelFits && tall.btnIn, tall);

  await p.fill('#kr-sCourse', L.course);
  await p.click('[data-m16="7"]');
  await p.click('#kr-sAdd');
  await p.waitForTimeout(200);
  check(tag + 'komunikat po dodaniu wpisu', (await text(p, '#toast')).includes(L.toast));

  await p.click('#kr-mode-adv');
  await p.waitForTimeout(200);
  const adv = await text(p, '#kr-textout');
  check(tag + 'tryb zaawansowany generuje wpisy w nowym formacie', adv.includes(L.adv + ' >> '), adv.slice(0, 160));

  check(tag + 'atrybut lang strony bez zmian', (await p.evaluate(() => document.documentElement.lang)).startsWith(lang));
  check(tag + 'brak przewijania w poziomie (1366 px)', (await scrollW(p)) <= 1366);
  check(tag + 'brak błędów w konsoli', p._errs.length === 0, p._errs);
  await p.close();

  const m = await openPage(browser, url, 390, 844);
  await m.click('[data-m16="9"]');
  check(tag + 'brak przewijania w poziomie (390 px)', (await scrollW(m)) <= 390);
  check(tag + 'brak błędów w konsoli (390 px)', m._errs.length === 0, m._errs);
  await m.close();
}

async function keyboard(browser) {
  const p = await openPage(browser, BASE + '/', 1366, 900);
  await p.click('#kr-mode-adv');
  const before = await text(p, '#kr-selrow');
  await p.click('[data-oid="INF1_W04"] .kr-otext');
  check('Klawiatura: kliknięcie tekstu efektu przełącza wybór', before !== await text(p, '#kr-selrow'));
  await p.focus('#kr-cb-INF1_U04');
  const s1 = await text(p, '#kr-selrow');
  await p.keyboard.press('Space');
  check('Klawiatura: spacja na polu efektu przełącza wybór', s1 !== await text(p, '#kr-selrow'));
  const labelled = await p.evaluate(() => document.getElementById('kr-cb-INF1_U04').getAttribute('aria-labelledby').split(' ').every(i => document.getElementById(i)));
  check('Klawiatura: etykiety pól efektów istnieją (aria-labelledby)', labelled);
  await p.click('#kr-mode-simple');
  await p.focus('[data-m16="4"]');
  await p.keyboard.press('Enter');
  check('Klawiatura: po Enter na karcie metody fokus zostaje na karcie', (await p.evaluate(() => document.activeElement.dataset.m16)) === '4');
  check('Klawiatura: Enter wybiera metodę', (await text(p, '#kr-sText')).length > 20);
  check('Klawiatura: brak błędów w konsoli', p._errs.length === 0, p._errs);
  await p.close();
}

async function addStable(browser) {
  /* Po dodaniu wpisu ekran nie przeskakuje (przycisk zostaje w miejscu przy 390 px; przy 1366 px panel
     wyniku jest przyklejony, więc sprawdzamy tylko zmianę przewinięcia) i fokus trafia na nagłówek listy. */
  for (const [url, lang] of [[BASE + '/', 'PL'], [BASE + '/en/', 'EN']]) {
    for (const w of [1366, 390]) {
      for (const mode of ['simple', 'adv']) {
        const p = await openPage(browser, url, w, 900);
        let id = '#kr-sAdd';
        if (mode === 'simple') await p.click('[data-m16="7"]');
        else { await p.click('#kr-mode-adv'); id = '#kr-addBtn'; }
        await p.evaluate(id => { const r = document.querySelector(id).getBoundingClientRect(); window.scrollTo({ top: scrollY + r.top - 600, behavior: 'instant' }); }, id);
        await p.waitForTimeout(400);
        const st = () => p.evaluate(id => ({ y: scrollY, b: document.querySelector(id).getBoundingClientRect().top }), id);
        const n0 = await p.locator('#kr-entries .kr-entry').count();
        const a = await st();
        await p.click(id);
        await p.waitForTimeout(600);
        const c = await st();
        const t = `Dodawanie ${lang} ${w} px, ${mode === 'simple' ? 'tryb prosty' : 'tryb zaawansowany'}: `;
        if (w === 390) check(t + 'przycisk zostaje w miejscu', Math.abs(c.b - a.b) < 5, [a, c]);
        else check(t + 'ekran nie przeskakuje w dół', c.y <= a.y + 5 && c.b > 0 && c.b < 900, [a, c]);
        check(t + 'fokus na nagłówku listy', (await p.evaluate(() => document.activeElement.id)) === 'kr-t-list');
        check(t + 'wpis jest na liście', (await p.locator('#kr-entries .kr-entry').count()) === n0 + 1);
        await p.close();
      }
    }
  }
  const p = await openPage(browser, BASE + '/', 1366, 900);
  await p.click('[data-m16="7"]');
  check('Etykiety „3.1” domyślnie ukryte (tryb prosty)', (await p.locator('#kreator .kr-pol').count()) === 0);
  await p.click('#kr-mode-adv');
  check('Etykiety „3.1” i notka domyślnie ukryte (tryb zaawansowany)', (await p.locator('#kreator .kr-pol').count()) === 0 && !(await p.isVisible('#kr-t-usesNote')));
  await p.close();
  const d = await openPage(browser, BASE + '/?kreator-pkt=1', 1366, 900);
  await d.click('[data-m16="7"]');
  check('Etykiety „3.1” widoczne z ?kreator-pkt=1', (await d.locator('#kreator .kr-pol').count()) > 0);
  await d.close();
}

/* Kierunki tylko dla trybu prostego (bez kart przedmiotów, tylko wersja PL): wzornictwo I i II st., psychologia i informatyka. */
async function simpleOnlyPrograms(browser) {
  const opts = (p, sel) => p.$$eval(sel + ' option', o => o.map(x => x.value));
  const p = await openPage(browser, BASE + '/', 1366, 900);
  await p.click('[data-m16="5"]');  // metoda bez zielonego w propozycji: efekt z zielonym podpowiada „Dodaj Zielone”
  await p.click('#kr-sOutDetails summary');
  const sp = await opts(p, '#kr-sProg');
  check('Kierunki PL: tryb prosty ma wzornictwo I i II st. oraz psychologię i informatykę', ['wzr1-pl', 'wzr2-pl', 'pi1-pl'].every(x => sp.includes(x)), sp);
  const ap = await opts(p, '#kr-program');
  check('Kierunki PL: tryb zaawansowany tylko z kierunkami z kartami', ap.join() === 'inf1-pl,cs1-en', ap);
  for (const [id, n, code] of [['wzr1-pl', 47, 'W_U11'], ['wzr2-pl', 34, 'W2_K01'], ['pi1-pl', 55, 'PI1_U03']]) {
    await p.selectOption('#kr-sProg', id);
    const outs = await p.locator('#kr-sOlist [data-soid]').count();
    check(`Kierunki PL: ${id} ma ${n} efektów kierunkowych`, outs === n, outs);
    await p.check(`#kr-scb-${code}`);
    const e = await text(p, '#kr-sText');
    check(`Kierunki PL: ${id} – kod ${code} we wpisie i podpowiedź zielonego`, e.includes('(' + code + ')') && (await p.isVisible('#kreator [data-addgreen]')), e.slice(0, 120));
    await p.click(`#kreator [data-sunout="${code}"]`);
  }
  check('Kierunki PL: poprawione kody W_U10–W_U12 (bez W_U010)', (await p.locator('#kr-sOlist [data-soid="W_U010"]').count()) === 0 && (await p.locator('#kr-sProg').inputValue()) === 'pi1-pl');
  await p.selectOption('#kr-sProg', 'wzr1-pl');
  check('Kierunki PL: kod W_U10 dostępny', (await p.locator('#kr-sOlist [data-soid="W_U10"]').count()) === 1);
  await p.click('#kr-mode-adv');
  check('Kierunki PL: w trybie zaawansowanym nadal wybrany kierunek z kartami', ['inf1-pl', 'cs1-en'].includes(await p.locator('#kr-program').inputValue()));
  await p.reload();
  await p.waitForSelector('#kr-mode-simple');
  await p.click('#kr-mode-simple');
  check('Kierunki PL: wybór kierunku w trybie prostym zostaje po przeładowaniu', (await p.locator('#kr-sProg').inputValue()) === 'wzr1-pl');
  check('Kierunki PL: brak błędów w konsoli', p._errs.length === 0, p._errs);
  await p.close();
  const en = await openPage(browser, BASE + '/en/', 1366, 900);
  await en.click('[data-m16="7"]');
  const se = await opts(en, '#kr-sProg');
  check('Kierunki EN: bez kierunków, które nie mają wersji angielskiej', se.join() === 'inf1-pl,cs1-en', se);
  check('Kierunki EN: brak błędów w konsoli', en._errs.length === 0, en._errs);
  await en.close();
}

async function outcomeSearch(browser) {
  const p = await openPage(browser, BASE + '/', 1366, 900);
  await p.click('[data-m16="5"]');
  await p.click('#kr-sOutDetails summary');
  await p.selectOption('#kr-sProg', 'wzr1-pl');
  const n = () => p.locator('#kr-sOlist [data-soid]').count();
  const all = await n();
  await p.fill('#kr-sOsearch', 'W_U11');
  check('Wyszukiwanie efektów (prosty): po kodzie', (await n()) === 1 && (await p.locator('#kr-scb-W_U11').count()) === 1, await n());
  await p.fill('#kr-sOsearch', 'narzedzi');
  const plain = await n();
  await p.fill('#kr-sOsearch', 'narzędzi');
  check('Wyszukiwanie efektów (prosty): bez polskich znaków jak z nimi', plain > 0 && plain === (await n()), [plain, await n()]);
  check('Wyszukiwanie efektów (prosty): komunikat o liczbie wyników (aria-live)', (await text(p, '#kr-sOcount')).includes(String(plain)) && (await p.getAttribute('#kr-sOcount', 'aria-live')) === 'polite');
  await p.fill('#kr-sOsearch', 'projekt zna');
  const multi = await p.$$eval('#kr-sOlist .kr-otext', o => o.map(x => x.textContent.toLowerCase()));
  check('Wyszukiwanie efektów (prosty): kilka słów naraz', multi.length > 0 && multi.every(x => x.includes('projekt') && x.includes('zna')), multi.length);
  await p.fill('#kr-sOsearch', 'xyzxyz');
  check('Wyszukiwanie efektów (prosty): brak wyników – komunikat', (await n()) === 0 && (await text(p, '#kr-sOlist')).length > 5);
  await p.fill('#kr-sOsearch', '');
  await p.click('#kreator [data-scat="U"]');
  const ids = await p.$$eval('#kr-sOlist [data-soid]', o => o.map(x => x.dataset.soid));
  check('Wyszukiwanie efektów (prosty): filtr Umiejętności', ids.length > 0 && ids.length < all && ids.every(x => x.startsWith('W_U')), ids.slice(0, 5));
  check('Wyszukiwanie efektów (prosty): fokus zostaje na filtrze', (await p.evaluate(() => document.activeElement.dataset.scat)) === 'U');
  await p.click('#kreator [data-scat=""]');
  await p.focus('#kr-scb-W_U11');
  await p.keyboard.press('Space');
  check('Wyszukiwanie efektów (prosty): spacja zaznacza efekt, fokus zostaje', (await text(p, '#kr-sText')).includes('(W_U11)') && (await p.evaluate(() => document.activeElement.id)) === 'kr-scb-W_U11');
  await p.keyboard.press('Enter');
  check('Wyszukiwanie efektów (prosty): Enter odznacza efekt', !(await text(p, '#kr-sText')).includes('W_U11'));
  await p.click('#kr-sOlist label[for="kr-scb-W_U12"] .kr-otext');
  check('Wyszukiwanie efektów (prosty): kliknięcie treści zaznacza efekt', (await text(p, '#kr-sText')).includes('(W_U12)'));
  const h = await p.$eval('#kr-sOlist label[for="kr-scb-W_U12"]', e => e.getBoundingClientRect().height);
  check('Wyszukiwanie efektów (prosty): wiersz ma co najmniej 44 px', h >= 44, h);
  await p.click('#kr-mode-adv');
  const advN = () => p.locator('#kr-olist .kr-oitem').count();
  await p.check('#kr-allOut').catch(() => {});
  const advAll = await advN();
  await p.click('#kreator #kr-catfilters [data-cat="K"]');
  check('Wyszukiwanie efektów (zaawansowany): filtr kategorii działa', (await advN()) > 0 && (await advN()) < advAll, [await advN(), advAll]);
  await p.click('#kreator #kr-catfilters [data-cat=""]');
  await p.fill('#kr-osearch', 'narzedzi');
  const a1 = await advN();
  await p.fill('#kr-osearch', 'narzędzi');
  check('Wyszukiwanie efektów (zaawansowany): bez polskich znaków jak z nimi', a1 === (await advN()), [a1, await advN()]);
  check('Wyszukiwanie efektów: brak błędów w konsoli', p._errs.length === 0, p._errs);
  await p.close();
}

async function step3Fields(browser) {
  for (const [url, lang] of [[BASE + '/', 'PL'], [BASE + '/en/', 'EN']]) {
    const p = await openPage(browser, url, 1366, 900);
    await p.click('[data-m16="16"]');
    const tops = await p.evaluate(() => ['kr-sName', 'kr-sStage'].map(id => Math.round(document.getElementById(id).getBoundingClientRect().top)));
    check(`Krok 3 ${lang}: pola nazwy i etapu na jednej wysokości`, Math.abs(tops[0] - tops[1]) <= 1, tops);
    check(`Krok 3 ${lang}: podpowiedź pod polem etapu`, (await text(p, '#kr-t-sStageHint')).length > 5 && (await p.getAttribute('#kr-sStage', 'aria-describedby')) === 'kr-t-sStageHint');
    const ex = await p.locator('#kr-sNameList option').count();
    check(`Krok 3 ${lang}: podpowiedź pod nazwą zadania tylko, gdy są propozycje nazw`, (await p.isVisible('#kr-t-sNameHint')) === (ex > 0), ex);
    await p.close();
  }
}

async function methodLevels(browser) {
  const p = await openPage(browser, BASE + '/', 1366, 900);
  const lvs = () => p.locator('#kr-mcards .kr-lvs').count();
  check('Karty metod: poziomy domyślnie ukryte', (await lvs()) === 0 && !(await p.isChecked('#kr-sShowLv')));
  await p.check('#kr-sShowLv');
  check('Karty metod: przełącznik pokazuje poziomy przy 16 metodach', (await lvs()) === 16, await lvs());
  await p.reload(); await p.waitForSelector('#kr-mcards [data-m16="1"]');
  check('Karty metod: ustawienie zapamiętane po przeładowaniu', (await p.isChecked('#kr-sShowLv')) && (await lvs()) === 16);
  await p.uncheck('#kr-sShowLv');
  await p.click('[data-m16="7"]');
  check('Karty metod: krok 2 nadal pokazuje proponowany poziom', (await text(p, '#kr-sSuggest')).length > 10);
  check('Karty metod: brak błędów w konsoli', p._errs.length === 0, p._errs);
  await p.close();
}

async function accessibility(browser) {
  for (const [url, lang] of [[BASE + '/', 'PL'], [BASE + '/en/', 'EN']]) {
    for (const w of [1366, 390]) {
      const p = await openPage(browser, url, w, 900);
      await p.click('[data-m16="7"]');
      await p.click('#kr-sOutDetails summary');
      check(`axe ${lang} ${w} px, tryb prosty: 0 naruszeń`, (await axeRun(p)).length === 0, await axeRun(p));
      await p.click('#kr-mode-adv');
      const v = await axeRun(p);
      check(`axe ${lang} ${w} px, tryb zaawansowany: 0 naruszeń`, v.length === 0, v);
      await p.close();
    }
  }
}

(async () => {
  const server = spawn('python3', ['-m', 'http.server', PORT, '--directory', DIST], { stdio: 'ignore' });
  let browser;
  try {
    await waitForServer();
    browser = await chromium.launch();
    await scenario(browser, 'pl');
    await scenario(browser, 'en');
    await keyboard(browser);
    await addStable(browser);
    await simpleOnlyPrograms(browser);
    await outcomeSearch(browser);
    await step3Fields(browser);
    await methodLevels(browser);
    await accessibility(browser);
  } catch (e) {
    failed++;
    console.log('BŁĄD  przerwano testy: ' + e.message);
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
  console.log(failed ? `\n${failed} test(ów) niezaliczonych.` : '\nWszystkie testy zaliczone.');
  process.exit(failed ? 1 : 0);
})();
