#!/usr/bin/env python3
"""Dane kreatora z PROGRAMU STUDIÓW (bez kart przedmiotów).

Dla kierunków, dla których nie ma jeszcze kart przedmiotów: czyta z programu studiów (DOCX)
efekty kierunkowe i wykaz przedmiotów, opcjonalnie semestry i formy zajęć z harmonogramu (XLSX),
i zapisuje dist/kreator/dane/kierunki/<kierunek>.js. Przedmioty nie mają przypisanych efektów
(karta: false), więc taki kierunek obsługuje tylko tryb prosty.

Teksty są przenoszone dosłownie, z wyjątkiem poprawek z listy POPRAWKI poniżej (oczywiste usterki
źródła, opisane w docs/zrodla-uwagi.md). Źródeł nie zmieniamy. Każda poprawka jest wypisywana
przy uruchomieniu; poprawka, której nie da się zastosować, przerywa skrypt.

Uruchomienie (z katalogu repozytorium):
    python3 scripts/kreator-dane/program.py                 # wszystkie kierunki z KIERUNKI
    python3 scripts/kreator-dane/program.py wzornictwo-1st  # jeden kierunek
Wymagania: python-docx, openpyxl.
"""
import json, os, re, sys, unicodedata

import docx
from docx.oxml.ns import qn

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))

# Konfiguracja kierunków: pliki w materialy/<kierunek>/, prefiks kodów, specjalności (nazwa w programie → id).
KIERUNKI = {
    'wzornictwo-1st': {
        'program': 'program/PROGRAM STUDIÓW Warszawa_wzornictwo_1st_2026-2027_US 128_2025 zał.docx',
        'zrodlo': 'program studiów, załącznik do uchwały Senatu nr 128/2025',
        'prefiks': 'W_',
        'specs': {'Komunikat': 'komunikat', 'Obiekt': 'obiekt', 'Przestrzeń': 'przestrzen'},
    },
    'wzornictwo-2st': {
        'program': 'program/PROGRAM STUDIÓW Warszawa_Wzornictwo_2st_2026-2027_US 94_2026 załącznik.docx',
        'zrodlo': 'program studiów, załącznik do uchwały Senatu nr 94/2026',
        'prefiks': 'W2_',
        'specs': {},
    },
    'psychologia-i-informatyka': {
        'program': 'program/PROGRAM STUDIÓW_Warszawa_Psychologia i informatyka_1 st_2025-2026_US 27_2025 załącznik.docx',
        'harmonogram': 'plan/Harmonogram_2025-2026_Warszawa_Psychologia i informatyka_1st_ST_NST.xlsx',
        'arkusz': 'Psychologia i informatyka_ST',
        'zrodlo': 'program studiów, załącznik do uchwały Senatu nr 27/2025; harmonogram 2025/2026 (ST)',
        'prefiks': 'PI1_',
        'specs': {'Badania doświadczeń użytkownika': 'ux', 'Sztuczna inteligencja': 'ai', 'E-zdrowie': 'ezdrowie'},
    },
}

# Poprawki oczywistych usterek źródła: (kierunek, kod efektu w źródle) → (nowy kod lub None, [(stary tekst, nowy tekst)]).
POPRAWKI = {
    ('wzornictwo-1st', 'W_U010'): ('W_U10', []),
    ('wzornictwo-1st', 'W_U011'): ('W_U11', []),
    ('wzornictwo-1st', 'W_U012'): ('W_U12', []),
    ('wzornictwo-1st', 'W_K03'): (None, [('adoptowania się', 'adaptowania się')]),
    ('wzornictwo-2st', 'W2_K09'): (None, [('gotów(owa)', 'gotów(-owa)')]),
    ('psychologia-i-informatyka', 'PI1_U13'): (None, [('wdrażających i ewoluujących', 'wdrażających i ewaluujących')]),
}

def tabele(path):
    """Tabele dokumentu jako listy wierszy (komórki scalone poziomo liczone raz)."""
    d = docx.Document(path)
    out = []
    for el in d.element.body.iterchildren():
        if el.tag != qn('w:tbl'):
            continue
        rows = []
        for r in docx.table.Table(el, d).rows:
            cells, prev = [], None
            for c in r.cells:
                if c._tc is prev:
                    continue
                prev = c._tc
                cells.append(re.sub(r'\s+', ' ', unicodedata.normalize('NFC', c.text)).strip())  # źródła mają znaki rozłożone (e + ogonek)
            rows.append(cells)
        out.append(rows)
    return out


def czysc(t):
    t = re.sub(r'\s+', ' ', t).strip()
    t = re.sub(r'^Absolwent\(ka\)\s+', '', t)  # wzornictwo II st. powtarza podmiot w każdym efekcie
    return t.rstrip(' /;.').strip()


def efekty(tabs, kier, cfg, log):
    pat = re.compile('^' + re.escape(cfg['prefiks']) + r'([WUK])(\d+)\s*/?$')
    out = []
    for t in tabs:
        for r in t:
            if len(r) < 2:
                continue
            m = pat.match(r[0])
            if not m:
                continue
            kod, tekst = r[0].rstrip(' /'), czysc(r[1])
            pop = POPRAWKI.get((kier, kod))
            if pop:
                nowy, zam = pop
                for a, b in zam:
                    if a not in tekst:
                        sys.exit(f'Poprawka {kier} {kod}: nie znaleziono „{a}”')
                    tekst = tekst.replace(a, b)
                    log.append(f'{kod}: „{a}” → „{b}”')
                if nowy:
                    log.append(f'kod {kod} → {nowy}')
                    kod = nowy
            out.append({'id': kod, 'cat': m.group(1), 'pl': tekst, 'en': ''})
    nieuzyte = [k for (kk, k) in POPRAWKI if kk == kier and not any(
        e['id'] == k or e['id'] == (POPRAWKI[(kk, k)][0] or '') for e in out)]
    if nieuzyte:
        sys.exit(f'Niezastosowane poprawki {kier}: {nieuzyte}')
    ids = [e['id'] for e in out]
    if len(set(ids)) != len(ids):
        sys.exit(f'Powtórzone kody efektów: {kier}')
    for cat in 'WUK':
        nums = [int(e['id'][-2:]) for e in out if e['cat'] == cat]
        if nums != list(range(1, len(nums) + 1)):
            sys.exit(f'Nieciągła numeracja {cat} ({kier}): {nums}')
    return out


def harmonogram(path, arkusz, specs):
    """Nazwa przedmiotu (i specjalność) → (semestr, formy)."""
    import openpyxl
    ws = openpyxl.load_workbook(path, data_only=True)[arkusz]
    sem, spec, out = None, None, {}
    for r in ws.iter_rows(values_only=True):
        txt = [str(c).strip() for c in r if c not in (None, '')]
        if not txt:
            continue
        j = ' '.join(txt)
        m = re.match(r'SEMESTR (\d+)', j)
        if m:
            sem, spec = int(m.group(1)), None
            continue
        if j.startswith('Specjalność:'):
            spec = next(v for k, v in specs.items() if k in j)
            continue
        if re.fullmatch(r'\d+(\.0)?', txt[0]) and len(txt) > 3:
            nazwa = re.sub(r'\*+$', '', txt[1]).strip()
            # godziny w kolejności kolumn: ogółem, wykład, ćwiczenia, e-learning, warsztaty, konwersatorium, seminarium, praktyka
            vals = list(r)
            godz = vals[4:11] if len(vals) > 10 else []
            kody = ['W', 'C', 'E', 'WS', 'K', 'S', 'PR']  # E, WS, K nie mają jeszcze nazw w teksty.js (formNames)
            forms = ' '.join(f'{k}{int(float(g))}' for k, g in zip(kody, godz) if g not in (None, '') and float(g) > 0)
            out[(nazwa, spec)] = (sem, forms)
    return out


def przedmioty(tabs, kier, cfg, harm, log):
    out, n = [], 0
    def dodaj(pl, en, ects, spec):
        nonlocal n
        sem, forms = (None, '')
        if harm is not None:
            if (pl, spec) not in harm:
                sys.exit(f'Brak przedmiotu w harmonogramie: {pl} ({spec})')
            sem, forms = harm[(pl, spec)]
        out.append({'id': 'c%02d' % n, 'pl': pl, 'en': en, 'sem': sem, 'spec': spec, 'ects': ects,
                    'forms': forms, 'karta': False, 'outcomes': [], 'methods': [], 'flags': []})
        n += 1
    wykaz = next(t for t in tabs if any('3.1. WYKAZ ZAJĘĆ' in c for r in t for c in r))
    for r in wykaz:
        if len(r) < 2 or r[0].startswith(('RAZEM', 'Nazwa', '3.', 'W programie', 'Wychowanie')) or r[0] == 'Przedmioty specjalnościowe':
            continue
        if len(r) >= 4 and re.fullmatch(r'\d+', r[2]):      # PL | EN | ECTS | ECTS praktyczne
            dodaj(r[0], r[1], int(r[2]), None)
        elif re.fullmatch(r'\d+', r[1]):                      # PL | ECTS | ECTS praktyczne
            dodaj(r[0], None, int(r[1]), None)
    for t in tabs:
        if not t or not t[0] or t[0][0] != 'Specjalność' and not (len(t) > 1 and t[1] and t[1][0] == 'Specjalność'):
            continue
        for r in t:
            if len(r) < 3 or r[0] == 'Specjalność' or any(c.startswith('RAZEM') for c in r):
                continue
            spec = next((v for k, v in cfg['specs'].items() if r[0].startswith(k)), None)
            if spec is None:
                continue
            if len(r) >= 4:                                   # spec | PL | EN | ECTS
                dodaj(r[1], r[2], int(r[3]), spec)
            else:                                             # spec | PL | ECTS
                dodaj(r[1], None, int(r[2]), spec)
    return out


def generuj(kier):
    cfg = KIERUNKI[kier]
    base = os.path.join(ROOT, 'materialy', kier)
    tabs = tabele(os.path.join(base, cfg['program']))
    log = []
    ef = efekty(tabs, kier, cfg, log)
    harm = harmonogram(os.path.join(base, cfg['harmonogram']), cfg['arkusz'], cfg['specs']) if cfg.get('harmonogram') else None
    pr = przedmioty(tabs, kier, cfg, harm, log)
    dane = {'efekty': ef, 'przedmioty': pr}
    js = ('/* PLIK GENEROWANY przez scripts/kreator-dane/program.py z materiałów w materialy/' + kier + '/\n'
          '   (' + cfg['zrodlo'] + '). Nie edytuj ręcznie: zmiany zostaną nadpisane.\n'
          '   Kierunek bez kart przedmiotów: przedmioty nie mają przypisanych efektów. Poziomy i uzasadnienia: '
          + kier + '-podpowiedzi.js. */\n'
          '(function(S){S.dane=S.dane||{};\nS.dane["' + kier + '"]=' + json.dumps(dane, ensure_ascii=False, indent=0)
          + ';\n})(window.SYLLABAI=window.SYLLABAI||{});\n')
    out = os.path.join(ROOT, 'dist', 'kreator', 'dane', 'kierunki', kier + '.js')
    with open(out, 'w', encoding='utf-8') as f:
        f.write(js)
    cats = {c: sum(1 for e in ef if e['cat'] == c) for c in 'WUK'}
    print(f'{kier}: efekty W{cats["W"]} U{cats["U"]} K{cats["K"]}, przedmioty {len(pr)} '
          f'(ECTS razem bez wyboru specjalności: {sum(p["ects"] for p in pr if not p["spec"])}) → {os.path.relpath(out, ROOT)}')
    for l in log:
        print('  poprawka:', l)


if __name__ == '__main__':
    for k in (sys.argv[1:] or KIERUNKI):
        generuj(k)
