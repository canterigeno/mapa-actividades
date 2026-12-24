# E-056 v4.33 (2026-12-24, trabajador lanzador mapa): refugios y pernocta Pirineo francés + Portugal. Idempotente. Uso: python herramientas/pernocta_frpt.py <repo> [--aplica]; después, regenerar eu/sub.json y eu/nombres.json
import json,sys,os,math,re,collections,hashlib,unicodedata
sys.stdout.reconfigure(encoding='utf-8'); D=sys.argv[1]; AP='--aplica' in sys.argv
rd=lambda p:json.load(open(p,encoding='utf-8'))
def wr(p,d): open(p,'w',encoding='utf-8',newline='').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
C=rd(f'{D}/propuestas/datatourisme-pirineo.json')['rows']
G='g'; P='p'
# (trozo del nombre oficial, municipio, nombre en el mapa, pago, descripción propia, servicios)
SEL=[
('MAS DE SARAGOSSE','Millas','Camping à la ferme Mas de Saragosse',None,'Camping pequeño en una finca agrícola.',{}),
('DOMAINE COCCINELLE','Banyuls-dels-Aspres','Domaine Coccinelle',None,'Camping en una finca de fruta, verdura y vino ecológicos; parcelas para tienda o caravana y alojamientos de alquiler.',{}),
('VAL ROMA PARK','Maureillas-las-Illas','Camping Le Val Roma Park',None,'Camping arbolado junto a la D900, cerca de la frontera de Le Perthus.',{}),
('HAMEAU DES CANISSES','Gruissan','Camping Le Hameau des Canisses',None,'Camping en Gruissan.',{}),
('CAMPING INNATURE','Arques','Camping InNature',None,'Camping junto al lago de Arques.',{}),
('LA FERME BAPTISTOU','Franquevielle','Camping à la ferme Baptistou',None,'Camping en una granja, con vistas al Pirineo.',{}),
('LES PEUPLIERS','Ayguesvives','Camping Les Peupliers',None,'Parcelas de hierba con sombra para tienda, caravana o autocaravana, al sur de Toulouse.',{}),
('RIU PALAYS','Saint-Christaud','Camping Riu Palays',None,'Camping en la finca de un antiguo molino, con acceso al río Volp.',{}),
('EN MANAOU','Thil',"Asinerie d'en Manaou",None,'Camping de granja con sitio para tu tienda y alojamientos de alquiler.',{}),
('FERME DE VIGNAUT','Malvezie','Camping à la ferme de Vignaut',None,'Granja con 4 parcelas para tienda, caravana o autocaravana.',{}),
('MUNICIPAL LES OISEAUX','Saint-Martory','Camping municipal Les Oiseaux',None,'Camping municipal para tienda, caravana o autocaravana.',{}),
("LE NOMADE'S LAND",'Montbrun-Bocage',"Le Nomade's Land",None,'Camping familiar pequeño en el bosque, sobre una loma con vistas al Pirineo.',{}),
('Camping City Nature','Lescar','Camping City Nature',None,'Camping en Lescar, a las afueras de Pau.',{}),
('Camping Ospitalia','Hélette','Aire naturelle de camping Ospitalia',None,'Camping sencillo («aire naturelle») en una casa rural.',{}),
('Naturelle Donamartia','Saint-Pée-sur-Nivelle','Aire naturelle Donamartia',None,'Camping sencillo («aire naturelle») en el barrio de Amotz.',{}),
('Camping Poublan','Artigueloutan','Camping Poublan (Lo Casau)',None,'Camping en una explotación agrícola, cerca de Pau.',{}),
('Camping Zelaïa','Ascain','Camping Zelaïa',None,'Camping entre Ascain y Olhette.',{}),
('Moulin de Bellegarde','Lespielle','Camping du Moulin de Bellegarde',None,'Camping junto a un antiguo molino.',{}),
('Camping Domaine du Lac','Sames','Camping Domaine du Lac',None,'Camping junto al lago de Sames.',{}),
('Camping de Geteu','Louvie-Soubiron','Camping de Geteu',None,"Camping del valle de Ossau, en el barrio de Geteu.",{}),
('ANC des Coges','Lasseube','Aire naturelle des Coges',None,'Camping sencillo («aire naturelle») en el campo.',{}),
('château de Libarrenx','Gotein-Libarrenx','Camping du Château de Libarrenx',None,'Camping en la finca del castillo, al sur de Mauléon.',{}),
('Val Eveillé','Arudy','Aire naturelle du Val Éveillé',None,"Camping sencillo («aire naturelle») a la entrada del valle de Ossau.",{}),
('Camping paysan Erbin','Angous','Camping paysan Erbin',None,'Camping de granja.',{}),
('La Magdeleine','Saint-Jean-le-Vieux','Aire naturelle La Magdeleine',None,'Camping sencillo («aire naturelle») cerca de Saint-Jean-Pied-de-Port.',{}),
('CHÂTEAU ARMORIA','Laure-Minervois','Château Armoria',None,'Sitio para autocaravanas en una bodega.',{}),
("AIRE DE SERVICE D'AUTERIVE",'Auterive',"Aire d'Auterive",G,'Área municipal en el centro, con algo de sombra. Estancia máxima: 3 días seguidos.',{}),
('AIRE MUNICIPALE DE CAMPING-CARS','Saint-Lys','Aire municipale de Saint-Lys',G,'Área municipal pequeña: 2 plazas y vaciado.',{'v':'sí','cap':2}),
("AIRE DE SERVICE D'URAU",'Urau',"Aire d'Urau",G,'Área municipal junto al ayuntamiento, con servicios.',{'cap':4}),
('AIRE DE STATIONNEMENT POUR CAMPING CAR','Casteil','Aire de Casteil',G,'Aparcamiento municipal con sombra a la entrada del pueblo; agua y aseos cerca. Es el único sitio autorizado del municipio, por menos de 48 horas.',{}),
('LE TEMPS DES CERISES','Corneilla-la-Rivière','Le Temps des Cerises (France Passion)',None,'SOLO para socios de France Passion. Abierto todo el año.',{'cap':5}),
('FERME DU COULOMIER','Lagarde','Ferme du Coulomier',None,'Granja que acoge autocaravanas; servicios si se piden.',{}),
('AIRE DE STATIONNEMENT CAMPING CAR','Montréjeau','Aire de Montréjeau',G,'Aparcamiento para autocaravanas en el centro, junto a la plaza Verdun.',{}),
('MOULIN SAINT PIERRE','Millas','Moulin Saint-Pierre (France Passion)',None,'SOLO para socios de France Passion. Bajo plátanos, abierto todo el año.',{'cap':3}),
('CHÂTEAU WIALA','Tuchan','Château Wiala',None,'Sitio para autocaravanas en una bodega.',{}),
('TOUR DE RISSAC','Moussoulens','Château Tour de Rissac',None,'Sitio para autocaravanas en una bodega.',{}),
('DOMAINE FAURE',"La Digne-d'Aval",'Domaine Faure',None,'Sitio para autocaravanas en una bodega cerca de Limoux.',{}),
('AUDOTEL','Carcassonne','Audotel Carcassonne',None,'Aparcamiento para autocaravanas en un hotel de la carretera de Narbona.',{}),
('Clos Basté','Moncaup','Domaine du Clos Basté',None,'Sitio para autocaravanas en una bodega de Madiran.',{}),
('Château de Crouseilles','Crouseilles','Château de Crouseilles',None,'Aparcamiento para autocaravanas en la bodega del castillo.',{}),
('camping-cars de Crouseilles','Crouseilles','Aire de Crouseilles',None,'Área para autocaravanas en el pueblo, distinta de la del castillo.',{}),
('Aux Hirondelles','Piets-Plasence-Moustrou','Aux Hirondelles',None,'Área para autocaravanas en un bar, restaurante y tienda.',{}),
('Moulin de Sabathier','Conchez-de-Béarn','Moulin de Sabathier',None,'Área para autocaravanas junto a un molino.',{}),
('Stade Tissié','Pau','Aire du Stade Tissié',None,'Aparcamiento para autocaravanas junto al estadio Tissié.',{}),
('ferme Pessérré','Taron-Sadirac-Viellenave','Ferme Pessérré',None,'Aparcamiento para autocaravanas en una granja.',{}),
('Lestelle-Bétharram','Lestelle-Bétharram','Aire de Lestelle-Bétharram',None,'Área municipal para autocaravanas.',{}),
('Bruges-Capbis-Mifaget','Bruges-Capbis-Mifaget','Aire de Bruges',None,'Área para autocaravanas junto al estadio del pueblo.',{}),
('Domaine Latapy','Gan','Domaine Latapy',None,'Aparcamiento para autocaravanas en una bodega de Jurançon.',{}),
('Aire de stationnement de camping cars','Mauléon-Licharre','Aire de Mauléon',None,"Aparcamiento para autocaravanas en la calle del Pic d'Orhy.",{}),
('camping-cars du moulin','Garos','Aire du Moulin (Garos)',None,'Área para autocaravanas.',{}),
('Ferme Pakucha','Lucq-de-Béarn','Ferme Pakucha',None,'Granja que acoge autocaravanas.',{}),
('Aire de stationnement de camping-cars','Garindein','Aire de Garindein',None,'Aparcamiento para autocaravanas.',{}),
]
SUEL={13:['Casa da Lama Grande','Cabana da Tulha','Abrigo de Vergaças','Cabana do Rio Conho','Abrigo do Curral das Negras','Abrigo de Eido','Cabana de Soengas','Cabana de Entre Águas','Cabana Pradolã','Cabana do Prado Vidoeirinho','Cabana de Porto Covo','Casa Abrigo Branda da Murça','Abrigo da Lamalonga']}[13]
RUINA=('Abrigo de Eido','Casa Abrigo Branda da Murça')
def hav(a,b,c,d):
    p=math.pi/180;x=math.sin((c-a)*p/2)**2+math.cos(a*p)*math.cos(c*p)*math.sin((d-b)*p/2)**2
    return 12742000*math.asin(math.sqrt(x))
def web(o):
    for u in re.findall(r'https?://[^\s|#<>]+',o['con']):
        if not re.search(r'park4night|facebook|instagram|youtube|webcamp',u): return u
    return None
cel=lambda a,b:'%d_%d'%(math.floor(a),math.floor(b))
E={};GI={}; n0={}
def celda(k):
    if k not in E:
        E[k]=rd(f'{D}/eu/c/{k}.json'); GI[k]=rd(f'{D}/geo/c/{k}.json'); n0[k]=len(E[k]['rows']); assert n0[k]==len(GI[k]['i']),k
    return E[k],GI[k]
L=rd(f'{D}/geo/lugares-admin.json')
FRA=[i for i,p in enumerate(L['paises']) if p[0]=='FRA'][0]
DEP={'64':'Pyrénées-Atlantiques','65':'Hautes-Pyrénées','31':'Haute-Garonne','09':'Ariège','11':'Aude','66':'Pyrénées-Orientales'}
REG={d:[i for i,r in enumerate(L['regiones']) if r[0]==FRA and r[1]==n] for d,n in DEP.items()}
assert all(len(v)==1 for v in REG.values()),REG
MU={(m[0],m[1]):i for i,m in enumerate(L['municipios'])}
st=collections.Counter(); usados=set()
for frag,com,nom,pg,desc,sv in SEL:
    h=[o for o in C if frag in o['nom'] and o['com'].split('#')[1]==com]
    if len(h)>1: h=[o for o in h if o['nom']==frag] or h
    assert len(h)==1,(frag,com,[x['nom'] for x in h]); o=h[0]
    assert o['dcom'] is not None and o['dcom']<400 and o['fe']>='2025-06',(nom,o['dcom'],o['fe'])
    assert o['uri'] not in usados; usados.add(o['uri'])
    la,lo=round(o['la'],5),round(o['lo'],5); k=cel(la,lo); c,g=celda(k)
    cerca=[r for r in c['rows'] if r[2] in 'ak' and hav(la,lo,r[0],r[1])<=300]; idf='dta'+hashlib.sha1(o['uri'].encode()).hexdigest()[:10].upper()
    if any(r[4]==idf for r in c['rows']): st['ya']+=1; continue
    if cerca: print('OJO cerca',nom,[(r[3],round(hav(la,lo,r[0],r[1]))) for r in cerca])
    X={'dt':o['uri'],'df':o['fe']}
    if pg or any(s!='cap' for s in sv): X.update({'pz':1}); 
    if pg: X['f']=pg
    for s,v in sv.items():
        if s!='cap': X[s]=v
    c['rows'].append([la,lo,o['t'],nom,idf,None,sv.get('cap'),pg,web(o),None,None,None,None,desc,None,'dta',X])
    ri=REG[o['com'][:2]][0]; muni=o['com'].split('#')[1]; key=(ri,muni); 
    if key not in MU: MU[key]=len(L['municipios']); L['municipios'].append([ri,muni,0]); st['municipio nuevo']+=1
    g['i'].append(MU[key]); L['municipios'][MU[key]][2]+=1; L['regiones'][ri][2]+=1; L['paises'][FRA][2]+=1
    if k not in L['regiones'][ri][3]: L['regiones'][ri][3]=sorted(L['regiones'][ri][3]+[k]); st['celda en región']+=1
    st['alta '+o['t']]+=1
# nombre y web oficiales para filas de OSM que no los tienen (misma clase, ≤150 m, única)
for o in C:
    k=cel(o['la'],o['lo']); 
    if o['uri'] in usados or not os.path.exists(f'{D}/eu/c/{k}.json') or o['dcom'] is None or o['dcom']>400: continue
    c,g=celda(k); h=[r for r in c['rows'][:n0[k]] if r[2]==o['t'] and hav(o['la'],o['lo'],r[0],r[1])<=150]
    if len(h)!=1 or not re.match(r'[nwr]\d',h[0][4]): continue
    r=h[0]
    if r[3]: continue
    otros=[x for x in C if x is not o and x['t']==o['t'] and hav(x['la'],x['lo'],r[0],r[1])<=150]
    if otros: continue
    n=re.sub(r'\s+',' ',o['nom']).strip(); n=n if not n.isupper() else n.capitalize()
    print('NOMBRE',r[4],r[2],'→',n,'|',o['com'])
    while len(r)<17: r.append(None)
    r[3]=n; r[8]=r[8] or web(o); X=r[16] if isinstance(r[16],dict) else {}; X.update({'dt':o['uri'],'df':o['fe']}); r[16]=X; st['nombre puesto']+=1
# tanda 2: albergues de etapa y de peregrinos (tipo r)
AL=rd(f'{D}/propuestas/datatourisme-albergues.json')['rows']
for o in AL:
    la,lo=o['la'],o['lo']; k=cel(la,lo); c,g=celda(k); idf='dta'+hashlib.sha1(o['uri'].encode()).hexdigest()[:10].upper()
    if any(r[4]==idf for r in c['rows']): st['ya']+=1; continue
    cerca=[(r[3],r[2],round(hav(la,lo,r[0],r[1]))) for r in c['rows'] if r[2] in 'rl' and hav(la,lo,r[0],r[1])<=1000]
    if cerca: print('CERCA',o['n'],cerca)
    c['rows'].append([la,lo,'r',o['n'],idf,None,o['cap'],None,o['web'],None,None,None,None,o['d'],None,'dta',{'dt':o['uri'],'df':o['fe']}])
    ri=REG[o['com'][:2]][0]; muni=o['com'].split('#')[1]; key=(ri,muni)
    if key not in MU: MU[key]=len(L['municipios']); L['municipios'].append([ri,muni,0]); st['municipio nuevo']+=1
    g['i'].append(MU[key]); L['municipios'][MU[key]][2]+=1; L['regiones'][ri][2]+=1; L['paises'][FRA][2]+=1
    if k not in L['regiones'][ri][3]: L['regiones'][ri][3]=sorted(L['regiones'][ri][3]+[k])
    st['alta r']+=1
# web oficial para filas de OSM que no la tienen (única a ≤300 m y con el mismo nombre)
STOP=set("camping aire de des du la le les et en au aux stationnement service services pour car cars naturelle municipal municipale flower yelloh village domaine chateau ferme communale park parking accueil bivouac".split())
def tok(x):
    x=unicodedata.normalize('NFD',(x or '').lower()); x=''.join(q for q in x if not unicodedata.combining(q)); return {w for w in re.split(r'[^a-z0-9]+',x) if len(w)>2 and w not in STOP}
for o in C:
    k=cel(o['la'],o['lo'])
    if o['uri'] in usados or not web(o) or not os.path.exists(f'{D}/eu/c/{k}.json') or re.search('booking|airbnb|elloha|google|secureholiday',web(o)): continue
    c,g=celda(k); h=[r for r in c['rows'] if r[2]==o['t'] and re.match(r'[nwr]\d',r[4]) and hav(o['la'],o['lo'],r[0],r[1])<=300]
    if len(h)!=1 or (len(h[0])>8 and h[0][8]) or not tok(o['nom'])&tok(h[0][3]): continue
    r=h[0]
    while len(r)<17: r.append(None)
    r[8]=web(o); X=r[16] if isinstance(r[16],dict) else {}; X.update({'dt':o['uri'],'df':o['fe']}); r[16]=X; st['web puesta']+=1; print('WEB',r[3],'|',o['nom'],'|',r[8])
# Portugal: abrigos sin guarda que figuraban como refugio guardado
for k in ('41_-7','41_-8','41_-9'):
    c,g=celda(k)
    for r in c['rows']:
        if r[2]=='r' and r[3] in SUEL:
            r[2]='l'
            while len(r)<14: r.append(None)
            r[13]=('EN RUINAS según OpenStreetMap: no cuentes con él para dormir.' if r[3] in RUINA else 'Abrigo sin guarda, para resguardarse del mal tiempo. Sin plazas ni servicios confirmados; si está en un parque, mira antes sus normas para pernoctar.'); st['r→l PT']+=1
print(dict(st))
if AP:
    I=rd(f'{D}/eu/indice.json')
    for k,c in E.items():
        p=f'{D}/eu/c/{k}.json'; b0=os.path.getsize(p); wr(p,c); wr(f'{D}/geo/c/{k}.json',GI[k])
        assert len(c['rows'])==len(GI[k]['i'])
        n=dict(I['celdas'][k]['n']); cu=collections.Counter(r[2] for r in c['rows'])
        for t in set(n)|set(cu):
            if t in 'wh': continue
            if cu.get(t): n[t]=cu[t]
            else: n.pop(t,None)
        I['celdas'][k]={**I['celdas'][k],'n':n,'kb':round(I['celdas'][k].get('kb',0)+(os.path.getsize(p)-b0)/1024,1)}
    tot=collections.Counter()
    for v in I['celdas'].values():
        for t,x in v['n'].items(): tot[t]+=x
    I['total']=dict(sorted(tot.items())); s=' + DATAtourisme, ADN Tourisme (campings y áreas del Pirineo francés, datos del 2026-12-17)'
    if s not in I['fuente']: I['fuente']+=s
    s=' · Campings y áreas «dta»: DATAtourisme (ADN Tourisme), Licence Ouverte / Open Licence 2.0 — https://www.etalab.gouv.fr/licence-ouverte-open-licence/'
    if s not in I['licencia']: I['licencia']+=s
    wr(f'{D}/eu/indice.json',I); wr(f'{D}/geo/lugares-admin.json',L); print('APLICADO',{t:tot[t] for t in 'karl'})
