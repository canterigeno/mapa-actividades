import json, re, collections
R='D:/Trabajo-Claude/E-056-JUNTA/'
js=open('paises.js',encoding='utf-8').read(); D=json.loads(js[js.index('{'):js.rindex('}')+1])
LA0,LO0,ST,ny,nx=D['rej']
def dec(s):
    out=[];
    for m in re.finditer(r'([abc])(\d+)',s): out+= ['abc'.index(m.group(1))]*int(m.group(2))
    return out
G=[dec(r) for r in D['g']]
def pip(r,la,lo):
    inside=False; n=len(r)//2
    j=n-1
    for i in range(n):
        yi,xi,yj,xj=r[2*i],r[2*i+1],r[2*j],r[2*j+1]
        if (xi>lo)!=(xj>lo) and la<(yj-yi)*(lo-xi)/(xj-xi)+yi: inside=not inside
        j=i
    return inside
def vis(la,lo):
    if la<LA0 or lo<LO0 or la>=LA0+ny*ST or lo>=LO0+nx*ST: return 0
    c=G[int((la-LA0)/ST)][int((lo-LO0)/ST)]
    if c!=2: return c
    for p in D['p']:
        b=p['b']
        if b[0]<=la<=b[2] and b[1]<=lo<=b[3] and pip(p['e'],la,lo) and not any(pip(h,la,lo) for h in p['h']): return 1
    return 0
if __name__=='__main__':
    L=json.load(open(R+'geo/lugares-admin.json',encoding='utf-8'))
    reg=[r[0] for r in L['regiones']]; mun=[m[0] for m in L['municipios']]
    iso=lambda g: None if g is None else L['paises'][reg[mun[g]] if g>=0 else reg[-g-1]][0]
    T=json.load(open(R+'geo/T.json'))['i']
    d=json.load(open(R+'datos.json',encoding='utf-8'))
    ci=d['cols'].index('lat'); co=d['cols'].index('lon'); cid=d['cols'].index('id')
    cnt=collections.Counter(); dis=collections.Counter(); ej=[]
    for k,r in enumerate(d['rows']):
        if r[ci] is None: continue
        v=vis(r[ci],r[co]); i=iso(T[k]) if k<len(T) else None
        okiso = i in ('ESP','PRT','FRA')
        cnt[(i,v)]+=1
        if v!=okiso and i is not None: ej.append((r[cid],r[ci],r[co],i,v))
    for k,v in sorted(cnt.items(),key=lambda x:-x[1])[:25]: print(k,v)
    print('desacuerdos',len(ej)); print(ej[:15])
