import docx,re,json,sys,glob,os
def cells(r):
    out=[]
    for c in r.cells:
        tx=c.text.strip()
        if not out or out[-1]!=tx: out.append(tx)
    return out
def parse(f):
    d=docx.Document(f); res={"file":os.path.basename(f),"name":None,"ects":None,"lang":None,"components":None,"outcomes":[],"methods":[],"desc":None}
    for t in d.tables:
        rows=[cells(r) for r in t.rows]
        flat=" ".join(" ".join(r) for r in rows)
        for r in rows:
            for c in r:
                m=re.match(r'(Nazwa przedmiotu|Course name|Name of the course|Course title)\s*:?\s*(.*)',c,re.S|re.I)
                if m and m.group(2).strip() and not res["name"]: res["name"]=m.group(2).strip()
                m=re.search(r'(punktów ECTS|ECTS points|ECTS)\s*:?\s*(\d+)',c)
                if m and not res["ects"]: res["ects"]=int(m.group(2))
                m=re.match(r'(Język wykładowy|Language of instruction|Language)\s*:?\s*(.*)',c,re.S|re.I)
                if m and m.group(2).strip(): res["lang"]=m.group(2).strip()
        if rows and re.match(r'(Składowe przedmiotu|Course components)',rows[0][0],re.I) and len(rows)>1:
            res["components"]=rows[1][0]
        for r in rows:
            if r and len(r)>=2 and re.search(r'INF1_[WUK]\d+',r[0]) and len(r[0])<80:
                codes=re.findall(r'INF1_[WUK]\d+',r[0])
                meth=[int(x) for x in re.findall(r'(?:Metoda|Method)\s*(\d+)',r[-1],re.I)] if len(r)>2 else []
                for code in codes:
                    res["outcomes"].append({"code":code,"desc":r[1] if len(r)>1 else "","methods":meth})
            if r and re.match(r'(Metoda|Method)\s*\d+\s*$',r[0].strip(),re.I) and len(r)>=2:
                n=int(re.search(r'\d+',r[0]).group(0))
                res["methods"].append({"n":n,"form":r[1].strip(),"cond":r[2].strip() if len(r)>2 else ""})
            if r and re.match(r'Opis\s*:',r[0]) and not res["desc"]: res["desc"]=r[0][:400]
    return res
out=[parse(f) for f in sorted(sys.argv[1:])]
json.dump(out,open(os.environ.get('OUT','/dev/stdout'),'w'),ensure_ascii=False,indent=1)
