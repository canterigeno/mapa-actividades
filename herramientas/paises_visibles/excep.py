# genera excepciones por coordenada (índice geo vs polígono) y recuento de ocultos por país
import json, os, sys, glob, collections
sys.path.insert(0,'.')
from comp import vis
R='D:/Trabajo-Claude/E-056-JUNTA/'
L=json.load(open(R+'geo/lugares-admin.json',encoding='utf-8'))
reg=[r[0] for r in L['regiones']]; mun=[m[0] for m in L['municipios']]
def iso(g):
    if g is None: return None
    try: return L['paises'][reg[mun[g]] if g>=0 else reg[-g-1]][0]
    except Exception: return None
OKISO={'ESP','PRT','FRA'}
def load(p): return json.load(open(p,encoding='utf-8'))
pares=[]  # (indice, datos, tipo)
pares.append(('geo/T.json','datos.json','cols'))
pares.append(('geo/X.json','capas.json','rows'))
for k,f in {'b':'cc-by-nc-sa/barrancos-opencanyon.json','k':'cc-by-sa/escuelas-camptocamp.json','m':'cc-by-sa/montana-camptocamp.json','n':'invierno.json','r':'cc-by-sa/refugios-refuges-info.json','z':'escalada.json'}.items():
    pares.append(('geo/%s.json'%k,f,'rows'))
pares.append(('geo/er.json','cc-by-sa/eu-refugios-refuges-info.json','rows'))
for f in glob.glob(R+'geo/em/*.json'): k=os.path.basename(f)[:-5]; pares.append(('geo/em/%s.json'%k,'cc-by-sa/eu-m-%s.json'%k,'rows'))
for f in glob.glob(R+'geo/ze/*.json'): k=os.path.basename(f)[:-5]; pares.append(('geo/ze/%s.json'%k,'escalada-eu/%s.json'%k,'rows'))
for sub in ('a','c'):
    for f in glob.glob(R+'geo/%s/*.json'%sub): k=os.path.basename(f)[:-5]; pares.append(('geo/%s/%s.json'%(sub,k),'eu/%s/%s.json'%(sub,k),'rows'))
key=lambda la,lo: '%.4f,%.4f'%(la,lo)
mostrar={}; ocultar={}; cnt=collections.Counter(); ocu=collections.Counter(); sin=collections.Counter(); tot=0; fal=[]
for gi,df,tp in pares:
    if not (os.path.exists(R+gi) and os.path.exists(R+df)): fal.append((gi,df)); continue
    I=load(R+gi)['i']; D=load(R+df); rows=D['rows']
    for n,r in enumerate(rows):
        if tp=='cols': la,lo=r[4],r[5]
        else: la,lo=r[0],r[1]
        if la is None or lo is None: continue
        tot+=1; v=vis(la,lo); i=iso(I[n]) if n<len(I) else None
        if i is None: sin[v]+=1
        if v: cnt['vis']+=1
        else: ocu[i]+=1
        if i is None: continue
        if i in OKISO and not v:
            if i!='FRA' or (la>40 and -6<lo<10): mostrar[key(la,lo)]=(i,df,n)
        elif i not in OKISO and v: ocultar[key(la,lo)]=(i,df,n)
# datos-extra (cuevas ocultas por defecto): trozos x-*.json, filas con 'gi' global (= posicion en geo/T.json) y columnas lat/lon
T=load(R+'geo/T.json')['i']; ixx=load(R+'trozos/indice.json')
for t in ixx['extra']:
    tz=load(R+'trozos/'+t['f']); la_=tz['c']['lat']; lo_=tz['c']['lon']
    for n in range(tz['n']):
        la,lo=la_[n],lo_[n]
        if la is None or lo is None: continue
        gi_=tz['gi'][n]; i=iso(T[gi_]) if gi_<len(T) else None
        tot+=1; v=vis(la,lo)
        if i is None: sin[v]+=1
        if v: cnt['vis']+=1
        else: ocu[i]+=1
        if i is None: continue
        if i in OKISO and not v:
            if i!='FRA' or (la>40 and -6<lo<10): mostrar[key(la,lo)]=(i,t['f'],n)
        elif i not in OKISO and v: ocultar[key(la,lo)]=(i,t['f'],n)
print('no encontrados',fal[:5],len(fal))
print('puntos',tot,'visibles',cnt['vis'],'sin país en índice',dict(sin))
print('mostrar forzado',len(mostrar),'ocultar forzado',len(ocultar))
print('ocultos por país (índice)',ocu.most_common(40))
json.dump({'mostrar':sorted(mostrar),'ocultar':sorted(ocultar),'det_mostrar':{k:v for k,v in mostrar.items()},'det_ocultar':ocultar,'ocultos_por_pais':ocu},open('excep.json','w'),ensure_ascii=False)
