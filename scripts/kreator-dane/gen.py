import json,re,os
import unicodedata
NF=lambda x: unicodedata.normalize('NFC',x)
import os
REPO=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
KIER=os.environ.get('KIERUNEK','informatyka')
MAT=os.path.join(REPO,'materialy',KIER)
BUILD=os.path.join(MAT,'_build')
os.makedirs(BUILD,exist_ok=True)
K={NF(k['file']):k for k in json.load(open(os.path.join(BUILD,'karty.json')))}
# (pl, en, sem, spec, ects, forms, karta-file)
P=[
("Algebra liniowa","Linear Algebra",1,None,6,"W30 C30","Algebra liniowa, karta przedmiotu.docx"),
("Elementy logiki i teorii mnogości","Elements of Logic and Set Theory",1,None,6,"W30 C30","Elementy logiki i teorii mnogości, karta przedmiotu.docx"),
("Wprowadzenie do programowania","Introduction to Programming",1,None,6,"W30 L30","Wprowadzenie do programowania.docx"),
("Narzędzia programisty","Developer Tools",1,None,3,"L24","Narzędzia programisty.docx"),
("Procesy społeczne, grupowe i komunikacja w organizacjach","Social and Group Processes, Communication in Organizations",1,None,4,"W24 C24","Procesy społeczne, grupowe i komunikacja w organizacjach.docx"),
("Umiejętności akademickie","Academic Skills",1,None,2,"W24","Umiejętności akademickie.docx"),
("Język angielski 1","Foreign Language 1",1,None,3,"C30",None),
("Teoretyczne podstawy informatyki","Theoretical Foundations of Computer Science",2,None,5,"W24 C24","Teoretyczne podstawy informatyki.docx"),
("Matematyka dyskretna","Discrete Mathematics",2,None,6,"W30 C30","Matematyka dyskretna, karta przedmiotu.docx"),
("Analiza matematyczna 1","Mathematical Analysis 1",2,None,6,"W24 C24","Analiza matematyczna 1, karta przedmiotu.docx"),
("Programowanie w języku C","Programming in C",2,None,5,"W24 L24","Programowanie w jezyku C.docx"),
("Architektura i organizacja komputerów","Computer Architecture and Organization",2,None,5,"W24 L24","Architektura i organizacja komputerów.docx"),
("Język angielski 2","Foreign Language 2",2,None,3,"C30",None),
("Programowanie obiektowe","Object-Oriented Programming",3,None,7,"W30 L30","Programowanie obiektowe.docx"),
("Systemy operacyjne","Operating Systems",3,None,5,"W24 L24","Systemy operacyjne.docx"),
("Analiza matematyczna 2","Mathematical Analysis 2",3,None,6,"W24 C24","Analiza matematyczna 2, karta przedmiotu.docx"),
("Rachunek prawdopodobieństwa i statystyka","Probability and Statistics",3,None,6,"W24 C24","Rachunek prawdopodobieństwa i statystyka.docx"),
("Podstawy przedsiębiorczości i ochrona własności intelektualnej","Basics of Entrepreneurship and Intellectual Property Protection",3,None,3,"W24","Podstawy przedsiębiorczości i ochrona własności intelektualnej.docx"),
("Język angielski 3","Foreign Language 3",3,None,3,"C30",None),
("Algorytmy i struktury danych","Algorithms and Data Structures",4,None,6,"W30 L30","Algorytmy i struktury danych.docx"),
("Metody analizy danych","Data Analysis Techniques",4,None,5,"W24 L24","Metody analizy danych.docx"),
("Sieci komputerowe","Computer Networks",4,None,6,"W24 L24","Sieci komputerowe.docx"),
("Elementy kryptografii i teorii liczb","Elements of Cryptography and Number Theory",4,None,6,"W24 C24","Elementy kryptografii i teorii liczb, karta przedmiotu.docx"),
("Reprezentacje i procesy poznawcze oraz uczenie się","Representations, Cognitive Processes and Learning",4,None,4,"W24 C24","Reprezentacje i procesy poznawcze oraz uczenie się.docx"),
("Język angielski 4","Foreign Language 4",4,None,3,"C30",None),
("Bazy danych","Databases",5,None,6,"W24 L24","Bazy danych.docx"),
("Języki programowania","Programming Languages",5,None,6,"W24 L24","Języki programowania.docx"),
("Metody numeryczne","Numerical Methods",5,None,6,"W24 L12 C12","Metody numeryczne, karta przedmiotu.docx"),
("Inżynieria oprogramowania","Software Engineering",5,None,5,"W24 L12 P12","Inżynieria oprogramowania.docx"),
("Umiejętności miękkie w pracy informatyka","Soft Skills in the Work of an IT Specialist",5,None,3,"W24 C24","Umiejętności miękkie w pracy informatyka.docx"),
("Informatyka śledcza","Computer Forensics",5,"cyber",4,"W24 L24","Informatyka śledcza Karta przedmiotu.docx"),
("Zaawansowane metody analizy danych","Advanced Data Analysis Methods",5,"ai",4,"W24 L24","Zaawansowane metody analizy danych.docx"),
("Uczenie maszynowe w analizie danych","Machine Learning in Data Analysis",6,None,4,"W24 L24","Uczenie maszynowe w analizie danych.docx"),
("Projekt dyplomowy 1","Diploma Project 1",6,None,3,"S24","Projekt dyplomowy 1.docx"),
("Fakultet 1","Elective 1",6,None,3,"W24","Fakultet 1.docx"),
("Wykład humanistycznospołeczny","Humanities and Social Sciences",6,None,3,"W24","Wykład humanistycznospołeczny.docx"),
("Praktyka zawodowa 1","Internship 1",6,None,8,"PR240","Praktyka zawodowa 1.docx"),
("Metody i techniki kryptograficzne","Cryptographic Methods and Techniques",6,"cyber",3,"W24 L24","Metody kryptograficzne Karta przedmiotu.docx"),
("Bezpieczeństwo systemów komputerowych","Security of Computer Systems",6,"cyber",3,"W24 L24",None),
("Wprowadzenie do testów penetracyjnych","Introduction to Penetration Testing",6,"cyber",3,"W24 L24","Wprowadzenie do testów Karta przedmiotu.docx"),
("Wizja komputerowa","Computer Vision",6,"ai",3,"W24 L24","Wizja kompterowa.docx"),
("Chmura obliczeniowa","Cloud Computing",6,"ai",3,"W24 L24","Chmura obliczeniowa.docx"),
("Wyjaśnialność modeli SI","Explainability of AI Models",6,"ai",3,"W24 L24","Wyjaśnialność modeli _SI.docx"),
("Fakultet 2","Elective 2",7,None,3,"W24","Fakultet 2.docx"),
("Projekt dyplomowy 2","Diploma Project 2",7,None,3,"S24","Projekt dyplomowy 2.docx"),
("Praktyka zawodowa 2","Internship 2",7,None,18,"PR540","Praktyka zawodowa 2.docx"),
("Bezpieczeństwo aplikacji internetowych","Security of Web Applications",7,"cyber",3,"W24 L24","Bezpieczeństwo aplikacji Karta przedmiotu.docx"),
("Systemy ochrony danych","Data Protection Systems",7,"cyber",3,"W24 L24","Systemy ochrony Karta przedmiotu.docx"),
("Przetwarzanie języka naturalnego","Natural Language Processing",7,"ai",3,"W24 L24","Przetwarzanie języka naturalnego.docx"),
("Wybrane zaawansowane metody uczenia maszynowego w analizie danych","Selected Advanced Machine Learning Methods in Data Analysis",7,"ai",3,"W24 L24","Wybrane zaawansowane metody uczenia  maszynowego w analizie danych .docx"),
]
FM={ # form -> (task, en)
'Aktywność na zajęciach':('activity','Class participation'),'Aktywny udział w zajęciach':('activity','Active participation in class'),
'Blended learning: zadania':('hw','Blended-learning assignments'),'Dokumentacja projektu':('report','Project documentation'),
'Egzamin':('exam_w','Exam'),'Egzamin praktyczny':('test','Practical exam'),'Egzamin ustny':('exam_o','Oral exam'),
'Karta praktyk':('intern','Internship record'),'Kolokwium':('test','Test'),'Kolokwium x 2':('test','Two tests'),
'Praca domowa':('hw','Homework'),'Praca domowa - prezentacja grupowa':('pres','Homework – group presentation'),
'Prezentacja':('pres','Presentation'),'Prezentacja gotowego projektu':('pres','Presentation of the completed project'),
'Prezentacja śródsemestralnych postępów pracy':('pres','Mid-semester progress presentation'),'Projekt':('proj_i','Project'),
'Projekt + prezentacja':('proj_i','Project + presentation'),'Projekt bazy danych':('proj_i','Database project'),
'Projekt programistyczny':('proj_i','Programming project'),'Projekt sieci komputerowej':('proj_i','Computer network project'),
'Projekt zaliczeniowy':('proj_i','Final project'),'Projekt zespołowy':('proj_t','Team project'),'Raport':('report','Report'),
'Sprawdzian':('test','Written test'),'sprawdzian':('test','Written test'),'Sprawdzian pisemny':('test','Written test'),
'Sprawdzian testowy':('test','Multiple-choice test'),'Wejściówki':('test','Entry quizzes'),
'Zadania indywidualne i zespołowe':('lab','Individual and team tasks'),'Zadania praktyczne':('lab','Practical tasks'),
'Zadania praktyczne realizowane w trakcie laboratoriów':('lab','Practical tasks in lab classes'),
'Zadania zespołowe':('proj_t','Team tasks'),'Zespołowy projekt programistyczny':('proj_t','Team programming project'),'esej':('report','Essay'),
}
FLAG={}
def addf(name,pl,en): FLAG.setdefault(name,[]).append({"pl":pl,"en":en})
courses=[]
valid=re.compile(r'^INF1_[WUK]\d\d$')
sets={}
for i,(pl,en,sem,spec,ects,forms,kf) in enumerate(P):
    c={"id":"c%02d"%i,"pl":pl,"en":en,"sem":sem,"spec":spec,"ects":ects,"forms":forms,"karta":bool(kf),"outcomes":[],"methods":[],"flags":[]}
    if kf:
        k=K[NF(kf)]; om={}
        for o in k['outcomes']:
            if not valid.match(o['code']):
                c['flags'].append({"pl":f"Karta zawiera niepoprawny kod efektu „{o['code']}”.","en":f"The course card contains an invalid outcome code “{o['code']}”."}); continue
            e=om.setdefault(o['code'],{"code":o['code'],"desc":o['desc'].replace('\n',' ').strip(),"m":[]})
            for m in o['methods']:
                if m not in e['m']: e['m'].append(m)
            if not o['methods']: e.setdefault('nomethod',True)
        c['outcomes']=list(om.values())
        for o in c['outcomes']:
            if o.get('nomethod') and not o['m']:
                c['flags'].append({"pl":f"{o['code']}: karta nie wskazuje numeru metody weryfikacji.","en":f"{o['code']}: the course card does not give a verification method number."})
            o.pop('nomethod',None)
        for m in k['methods']:
            f=m['form'].replace('\n',' ').strip(); t=FM.get(f,('lab',f))
            cond=re.sub(r'\s+',' ',m['cond'])
            mx=re.search(r'maksymalna[^0-9]*(\d+)',cond); mn=re.search(r'minimalna[^0-9]*(\d+)',cond)
            c['methods'].append({"n":m['n'],"pl":f[:1].upper()+f[1:],"en":t[1],"task":t[0],"max":int(mx.group(1)) if mx else None,"min":int(mn.group(1)) if mn else None})
        if k['ects'] and k['ects']!=ects:
            c['flags'].append({"pl":f"Liczba ECTS w karcie ({k['ects']}) różni się od planu studiów ({ects}).","en":f"ECTS in the course card ({k['ects']}) differ from the study plan ({ects})."})
        if k['name'] and k['name'].strip().lower()!=pl.lower() and not pl.lower().startswith(k['name'].strip().lower()[:20]):
            c['flags'].append({"pl":f"W nagłówku karty wpisano nazwę „{k['name'].strip()}”.","en":f"The course card header gives the name “{k['name'].strip()}”."})
        hrs=sum(int(x) for x in re.findall(r'(\d+)\s*godz',k['components'] or ''))
        plan=sum(int(x) for x in re.findall(r'\d+',forms))
        if hrs and hrs!=plan:
            c['flags'].append({"pl":f"Liczba godzin w karcie ({hrs}) różni się od planu studiów ({plan}).","en":f"Contact hours in the course card ({hrs}) differ from the study plan ({plan})."})
        key=tuple(sorted(om)); sets.setdefault(key,[]).append(i)
    else:
        c['flags'].append({"pl":"Brak karty przedmiotu – efekty trzeba wskazać ręcznie.","en":"No course card – outcomes must be selected manually."})
        if pl.startswith("Język angielski"):
            c['outcomes']=[{"code":"INF1_U23","desc":"","m":[]}]
            c['flags'][-1]={"pl":"Brak karty przedmiotu – przypisano INF1_U23 na podstawie programu (do potwierdzenia).","en":"No course card – INF1_U23 assigned from the programme (to be confirmed)."}
    courses.append(c)
# identical sets
for key,idx in sets.items():
    if len(idx)>1 and len(key)>2:
        names=[P[i][0] for i in idx]
        if all(P[i][0].startswith(('Analiza matematyczna','Algebra','Elementy logiki','Matematyka dyskretna')) for i in idx): continue
        if all(P[i][0].startswith('Praktyka') for i in idx) or all(P[i][0].startswith('Projekt dyplomowy') for i in idx): continue
        for i in idx:
            others=[P[j] for j in idx if j!=i]
            courses[i]['flags'].append({"pl":"Identyczny zestaw efektów jak w: "+", ".join(o[0] for o in others)+". Możliwe skopiowanie szablonu karty.",
                                        "en":"Same set of outcomes as: "+", ".join(o[1] for o in others)+". The card template may have been copied."})
# NLP / Wizja small sets
for key,idx in sets.items():
    if len(idx)>1 and len(key)<=2:
        for i in idx:
            others=[P[j] for j in idx if j!=i]
            courses[i]['flags'].append({"pl":"Identyczny, bardzo krótki zestaw efektów jak w: "+", ".join(o[0] for o in others)+".","en":"Same, very short set of outcomes as: "+", ".join(o[1] for o in others)+"."})
covered={o['code'] for c in courses for o in c['outcomes']}
json.dump({"courses":courses,"uncovered":sorted(({f"INF1_W{i:02d}" for i in range(1,19)}|{f"INF1_U{i:02d}" for i in range(1,24)}|{f"INF1_K{i:02d}" for i in range(1,7)})-covered)},open(os.path.join(BUILD,'data.json'),'w'),ensure_ascii=False,separators=(',',':'))
print('uncovered',sorted(({f"INF1_W{i:02d}" for i in range(1,19)}|{f"INF1_U{i:02d}" for i in range(1,24)}|{f"INF1_K{i:02d}" for i in range(1,7)})-covered))
for c in courses:
    if c['flags']: print(c['pl'],'::',[f['pl'] for f in c['flags']])

# ---------------------------------------------------------------------------
# Efekty kierunkowe (PL z programu .docx, EN z tłumaczenia .pdf) i plik danych kreatora
# ---------------------------------------------------------------------------
import subprocess
EF_PL=os.path.join(MAT,'program','Efekty uczenia się z wniosku.docx')
EF_EN=os.path.join(MAT,'program','en_Efekty uczenia się z wniosku, 2023.pdf')
CODE=r'INF1_[WUK]\d\d'

def efekty_pl(path):
    t=subprocess.run(['pandoc',path,'-t','plain','--columns=3000'],capture_output=True,text=True,check=True).stdout
    out={}
    for m in re.finditer(r'('+CODE+r')\s+(.+)',t):
        out.setdefault(m.group(1),re.sub(r'\s+',' ',m.group(2).replace('|',' ')).strip().rstrip(';.').strip())
    return out

def efekty_en(path):
    t=subprocess.run(['pdftotext','-layout',path,'-'],capture_output=True,text=True,check=True).stdout
    out={};cur=None
    for line in t.splitlines():
        m=re.match(r'\s*('+CODE+r')\s+(.*)',line)
        if m: cur=m.group(1); out[cur]=m.group(2).strip(); continue
        if cur and re.match(r'\s{8,}\S',line) and not re.search(r'Study program|^\s+\d+\s*$|Knowledge:|Skills:|Social competences:|The field outcome',line):
            out[cur]+=' '+line.strip()
        elif cur and line.strip(): cur=None
    return {k:re.sub(r'\s+',' ',v.replace('​','')).strip().rstrip(';.').strip() for k,v in out.items()}

# Program podaje wspólny początek efektów raz, w nagłówku kategorii („Absolwent(ka) potrafi:”),
# a efekty są jego dokończeniem. Dopisujemy ten początek do każdego efektu (tekst ze źródła, bez podmiotu).
def wstepy(text,wzory):
    out={}
    for cat,rx in wzory.items():
        m=re.search(rx,text)
        if not m: raise SystemExit('Nie znaleziono nagłówka kategorii '+cat+' w źródle efektów')
        out[cat]=re.sub(r'\s+',' ',m.group(1)).strip()
    return out
WST_PL=wstepy(subprocess.run(['pandoc',EF_PL,'-t','plain','--columns=3000'],capture_output=True,text=True,check=True).stdout,
    {'W':r'Wiedza:\s*Absolwent\(ka\)\s+([^:|]+?):','U':r'Umiejętności:\s*Absolwent\(ka\)\s+([^:|]+?):','K':r'Kompetencje społeczne:\s*Absolwent\(ka\)\s+([^:|]+?):'})
WST_EN=wstepy(subprocess.run(['pdftotext','-layout',EF_EN,'-'],capture_output=True,text=True,check=True).stdout,
    {'W':r'Knowledge:\s*The graduate\s+([^:]+?):','U':r'Skills:\s*The graduate\s+([^:]+?):','K':r'Social competences:\s*The graduate\s+([^:]+?):'})
print('początki efektów PL:',WST_PL); print('początki efektów EN:',WST_EN)
epl=efekty_pl(EF_PL); een=efekty_en(EF_EN)
epl={k:NF(WST_PL[k[5]]+' '+v) for k,v in epl.items()}
een={k:WST_EN[k[5]]+' '+v for k,v in een.items()}
kody=sorted(epl,key=lambda k:('WUK'.index(k[5]),int(k[6:])))
brak=[k for k in kody if k not in een]
if brak: print('UWAGA: brak tłumaczenia EN dla',brak)
efekty=[{"id":k,"cat":k[5],"pl":epl[k],"en":een.get(k,"")} for k in kody]
OUTJS=os.path.join(REPO,'dist','kreator','dane','kierunki',KIER+'.js')
os.makedirs(os.path.dirname(OUTJS),exist_ok=True)
with open(OUTJS,'w',encoding='utf-8') as f:
    f.write('/* PLIK GENEROWANY przez scripts/kreator-dane/gen.py z materiałów w materialy/'+KIER+'/.\n'
            '   Nie edytuj ręcznie: zmiany zostaną nadpisane. Poziomy i uzasadnienia: '+KIER+'-podpowiedzi.js. */\n')
    f.write('(function(S){S.dane=S.dane||{};\n')
    f.write('S.dane['+json.dumps(KIER)+']={\n"efekty":'+json.dumps(efekty,ensure_ascii=False,indent=0)+',\n"przedmioty":'+json.dumps(courses,ensure_ascii=False,separators=(',',':'))+'\n};\n})(window.SYLLABAI=window.SYLLABAI||{});\n')
print('zapisano',os.path.relpath(OUTJS,REPO),len(efekty),'efektów,',len(courses),'przedmiotów')
