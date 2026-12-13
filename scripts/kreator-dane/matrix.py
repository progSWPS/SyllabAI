import json,os,openpyxl,re,subprocess
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.utils import get_column_letter
import os
REPO=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
KIER=os.environ.get('KIERUNEK','informatyka')
MAT=os.path.join(REPO,'materialy',KIER)
BUILD=os.path.join(MAT,'_build')
os.makedirs(BUILD,exist_ok=True)
D=json.load(open(os.path.join(BUILD,'data.json')))
C=D['courses']
# outcome texts from program (docx wniosek)
t=subprocess.run(['pandoc',os.path.join(MAT,'program','Efekty uczenia się z wniosku.docx'),'-t','plain','--columns=2000'],capture_output=True,text=True).stdout
OT={}
for m in re.finditer(r'(INF1_[WUK]\d\d)\s+(.+)',t): OT.setdefault(m.group(1),m.group(2).strip().rstrip(';.'))
codes=[f"INF1_W{i:02d}" for i in range(1,19)]+[f"INF1_U{i:02d}" for i in range(1,24)]+[f"INF1_K{i:02d}" for i in range(1,7)]
wb=openpyxl.Workbook(); ws=wb.active; ws.title="Matryca 2024-25"
thin=Side(style='thin',color='BBBBBB'); B=Border(left=thin,right=thin,top=thin,bottom=thin)
H=Font(bold=True); fillY=PatternFill('solid',fgColor='FFF2CC'); fillR=PatternFill('solid',fgColor='F8CBAD'); fillG=PatternFill('solid',fgColor='E2EFDA'); fillH=PatternFill('solid',fgColor='DDEBF7')
SP={None:'',"cyber":"spec. Cyberbezpieczeństwo","ai":"spec. SI i UM"}
ws.cell(1,1,"Matryca pokrycia efektów kierunkowych – Informatyka I st., program 2024/25. Odtworzona automatycznie z kart przedmiotów; komórka = numery metod weryfikacji z karty (x = efekt przypisany bez numeru metody).").font=H
hdr=["Symbol","Treść efektu (program 2024/25)"]
r0=3
for j,h in enumerate(hdr,1): c=ws.cell(r0+2,j,h); c.font=H; c.fill=fillH; c.border=B
for k,c in enumerate(C):
    col=3+k
    ws.cell(r0,col,f"sem. {c['sem']}").alignment=Alignment(horizontal='center')
    ws.cell(r0+1,col,SP[c['spec']]).alignment=Alignment(text_rotation=90,horizontal='center')
    h=ws.cell(r0+2,col,c['pl']+("" if c['karta'] else " (brak karty)")); h.font=H; h.alignment=Alignment(text_rotation=90,vertical='bottom',horizontal='center',wrap_text=True); h.border=B
    h.fill=fillR if not c['karta'] else (fillY if c['flags'] else fillH)
    ws.column_dimensions[get_column_letter(col)].width=5
sumcol=3+len(C)
ws.cell(r0+2,sumcol,"Liczba przedmiotów").font=H; ws.cell(r0+2,sumcol).alignment=Alignment(text_rotation=90); ws.cell(r0+2,sumcol).border=B
ws.row_dimensions[r0+2].height=230; ws.row_dimensions[r0+1].height=120
ws.column_dimensions['A'].width=11; ws.column_dimensions['B'].width=60
for i,code in enumerate(codes):
    r=r0+3+i
    ws.cell(r,1,code).border=B; tc=ws.cell(r,2,OT.get(code,'')); tc.alignment=Alignment(wrap_text=True,vertical='top'); tc.border=B
    n=0
    for k,c in enumerate(C):
        o=next((o for o in c['outcomes'] if o['code']==code),None)
        cell=ws.cell(r,3+k); cell.border=B; cell.alignment=Alignment(horizontal='center',vertical='center')
        if o:
            n+=1; cell.value=",".join(map(str,o['m'])) if o['m'] else "x"; cell.fill=fillG
    s=ws.cell(r,sumcol,n); s.border=B; s.alignment=Alignment(horizontal='center')
    if n==0:
        for cc in (1,2,sumcol): ws.cell(r,cc).fill=fillR
ws.freeze_panes=ws.cell(r0+3,3)
# legend
lr=r0+3+len(codes)+1
for txt,f in [("Efekt bez żadnego przedmiotu (luka w programie)",fillR),("Przedmiot z uwagami (arkusz „Uwagi”)",fillY),("Przedmiot bez karty",fillR)]:
    ws.cell(lr,2,txt).fill=f; lr+=1
# courses sheet
w2=wb.create_sheet("Przedmioty i metody")
cols=["Semestr","Specjalność","Przedmiot","Subject name","ECTS (plan)","Formy zajęć (plan)","Karta","Metoda","Forma weryfikacji (karta)","Pkt min","Pkt max","Efekty weryfikowane tą metodą"]
for j,h in enumerate(cols,1): c=w2.cell(1,j,h); c.font=H; c.fill=fillH
r=2
for c in C:
    ms=c['methods'] or [None]
    for m in ms:
        vals=[c['sem'],SP[c['spec']],c['pl'],c['en'],c['ects'],c['forms'],"tak" if c['karta'] else "brak"]
        if m: vals+=[m['n'],m['pl'],m['min'],m['max'],", ".join(o['code'] for o in c['outcomes'] if m['n'] in o['m'])]
        for j,v in enumerate(vals,1): w2.cell(r,j,v)
        r+=1
for j,wd in enumerate([8,24,45,45,10,16,7,8,40,8,8,60],1): w2.column_dimensions[get_column_letter(j)].width=wd
w2.freeze_panes='A2'
# notes
w3=wb.create_sheet("Uwagi")
for j,h in enumerate(["Przedmiot","Semestr","Uwaga"],1): c=w3.cell(1,j,h); c.font=H; c.fill=fillH
r=2
for code in D['uncovered']:
    w3.cell(r,1,"— cały program —"); w3.cell(r,3,f"Efekt {code} nie jest przypisany do żadnego przedmiotu: {OT.get(code,'')}"); r+=1
for c in C:
    for f in c['flags']:
        w3.cell(r,1,c['pl']); w3.cell(r,2,c['sem']); w3.cell(r,3,f['pl']); r+=1
w3.cell(r+1,1,"Źródła: karty przedmiotów (folder „Karty przedmiotów”), plan studiów stacjonarnych 2024/25 (17.10.2023), program studiów 2024/25. Nie uwzględniono: How Modern Artificial Intelligence Works (sylabus 2026/27, przedmiot spoza planu 2024/25), Wychowanie fizyczne.")
w3.column_dimensions['A'].width=45; w3.column_dimensions['B'].width=9; w3.column_dimensions['C'].width=120
out=os.path.join(MAT,'matryca','Matryca efektów 2024-25 – odtworzona z kart przedmiotów.xlsx')
wb.save(out); print('saved',out)
print(len(OT))
