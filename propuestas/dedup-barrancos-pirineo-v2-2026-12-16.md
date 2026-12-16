# Dedup barrancos Pirineo v2 — corrige la auditoría de Dot (2026-12-16 18:12, SIN VISTO BUENO sobre 96ad499)

Rama de PRUEBAS `dedup-barrancos-pirineo-v2` (desde main ae251202e). Nada fusionado a main ni a estable; no se borra ninguna fila.

## 1. Bloqueante: alias anterior→canónico (hecho)
- `app.js` v4.24: `aliasDeFilas()`, `idCanonico()`, `puntoPorId()`; `abreDesdeEnlace()` (?id=), `vuelveDeGps()` y «Mis sitios» (`cuentas.js`) resuelven el id de una ficha ocultada por DUPLICADA a su canónica. Regla: «oculto» con «… enlace pasa a <ID>», o que empiece por «Duplicad…» y lleve «(<ID>)». Cadenas seguidas (máx. 8).
- Con carga por bloques: `trozos/indice.json` lleva `alias` (generado por `partir_datos.py` con la MISMA regla; solo si el destino se sirve). Sin bloques (datos.json entero): se calcula en el navegador de las filas ocultas.
- Hoy: 1602 alias publicados (B-IB-1640→B-IB-1320, P-OSM/R-OSM duplicados, 1591 cuevas OSM/Wikidata/Andalucía→Espeleoíndex u otra canónica). 46 ocultos «Duplicado…» sin id del destino en el texto (cuevas Matienzo E-126) quedan sin alias (no comprobable).

## 2. San Julián: fusión v1 DESHECHA y filas separadas (hecho, verificado con fuentes)
- **B-IB-0859 «Gorgas de San Julián»** — VISIBLE. Es el recorrido de las Gorgas: Infobarrancos `san_julian` (13 rápeles, máx. 20 m, acaba en la sala de La Palomera), OpenCanyon f681fda9 (inicio 42.28210,-0.45632; fin 42.27790,-0.45830), Descente 21538 «Gorgas de San Julian» (v3a1III), guara.info «Gorgas de San Julián». Se le pasan V/A/C y combinación de Descente 21538 (que es su ficha).
- **B-IB-0860 → «Barranco de San Julián (lateral de las Gorgas)»** — barranco lateral, seco y vertical, que cae a las Gorgas: Infobarrancos `san_julian2` (6 rápeles 8-12-18-23-21-55 m; máx. 55 m; aprox. 1-1,5 h por el camino de la ermita hacia el Fenés; retorno ~20 min) y guara.info «Barranco de San Julián» (rápel final de 55 m con péndulo). Se le quitaron los datos de las Gorgas que llevaba por error (graduación/tiempos Descente 21538, rm 18, inicio/fin y wikilocs de OpenCanyon f681fda9, enlace `san_julian`). INICIO: cabecera (sin coordenadas publicadas); FIN: en las Gorgas. Icono en su punto original del My Maps (aprox.). Parking: el de las Gorgas marcado [deducido] (mismo acceso por la ermita). Restricciones de Guara conservadas en las dos. No se infiere material.
- Script reproducible: `herramientas/dedup_v2_san_julian.py` (idempotente).

## 3. Causa de los IDs cruzados (corregida en el método; aplicada a TODOS los pares)
- Causa: fichas enriquecidas con la referencia de OTRO descenso; la v1 contaba «id de fuente compartido» como prueba fuerte y, además, coords/métricas copiadas de esa misma referencia parecían pruebas independientes.
- `dedup_barrancos.py` v2: un id compartido NUNCA prueba identidad y BLOQUEA la fusión automática; tipo de nombre distinto (Barranco ≠ Gorgas/foz/garganta/congost…) bloquea; la clase (a) exige además inicio y final oficiales de las dos fichas a ≤150 m y ninguna referencia compartida. Resultado: (a) = 0 en Pirineo y en el mundo (2820: 113 grupos, b 87, c 26).
- Lista exhaustiva de pares de la zona con referencia compartida (16, abajo). Ninguno se fusiona. Estado: San Julián corregido; Formiga (2798/2814 → separadas), Cot (21195, candidato fuerte: cotejar inicio/final), Hillette (22208), Haraska/Lekime (2992/2895) y Labach/Labatch (21926; sin referencia compartida en los datos, dudoso por proximidad) revisados contra la evidencia de Dot → se mantienen separados, sin tocar datos; los otros 12 pares: NO comprobados (separados, para revisión).

# Deduplicación de barrancos — 2026-12-16 (v2) (zona: pirineo)

Barrancos en la zona: **1112**. Grupos candidatos: **47** → (a) fusionar **0**, (b) dudosos **32**, (c) distintos **15**. Filas eliminadas al aplicar (a): **0**.

Umbrales: coords≤120m+métricas (a); id canónico+coords≤150m (a). Tolerancias {'rm': (6, 0.3), 'desn': (20, 0.3), 'lonm': (200, 0.4)}.


## (a) MISMO barranco casi seguro — SE COMBINA (0)


## (b) DUDOSOS — revisión humana (32)

- **B-IB-0029 «Barranco de Formiga» + B-DC-0017 «Formiga (superior)»** — d_min=785.6m — un_miembro_sin_tramo_otro_con_tramo
    - B-IB-0029 · Huesca (Aragón) · rm/desn/lonm={'rm': 8} · tramo=— · ids=['dc:2798', 'ib:barrancos:huesca:formiga', 'oc:ba5450fd-4056-407b-9fa0-dc3c291fdc17']
    - B-DC-0017 · Huesca (Aragón) · rm/desn/lonm={'rm': 8} · tramo=['superior'] · ids=['dc:2814', 'oc:ba5450fd-4056-407b-9fa0-dc3c291fdc17']
- **B-IB-0060 «Barranco Palomeras del Fornocal» + B-IB-0905 «Gargantas del Fornocal»** — d_min=479.8m — tipo_de_nombre_distinto_(p.ej._barranco_lateral_vs_gorgas)
    - B-IB-0060 · Huesca (Aragón) · rm/desn/lonm={'rm': 7} · tramo=— · ids=['dc:2803', 'ib:barrancos:huesca:palomeras_fornocal', 'oc:72748743-bd1f-4207-a68e-bf27983763c6']
    - B-IB-0905 · Huesca (Aragón) · rm/desn/lonm={} · tramo=— · ids=['dc:22587', 'ib:barrancos:huesca:garganta_fornocal', 'oc:72f5985f-48c1-4943-afe2-99874faff8db']
- **B-IB-0064 «Garganta de Mirabal» + B-DC-0031 «Miraval»** — d_min=3390.6m — comparten_id_externo_pero_nombres_distintos
    - B-IB-0064 · Huesca (Aragón) · rm/desn/lonm={'rm': 26} · tramo=— · ids=['dc:2961', 'ib:barrancos:huesca:mirabal', 'oc:a96ee32e-4949-40d5-8db0-73e7a3b17bf4']
    - B-DC-0031 · Huesca (Aragón) · rm/desn/lonm={'rm': 8} · tramo=— · ids=['dc:2961', 'oc:8a302c9d-b3f1-4ed6-aae7-0f568b6d903a']
- **B-IB-0326 «Ravin de Lekime» + B-IB-1237 «Barranco de Haraska»** — d_min=703.9m — comparten_id_externo_pero_nombres_distintos
    - B-IB-0326 · Pyrénées-Atlantiques (Francia) · rm/desn/lonm={'rm': 45, 'lonm': 1200} · tramo=— · ids=['dc:2992', 'ib:barrancosfra:pyreneesatlantiques:lekime', 'oc:54fafd19-78e2-4817-b690-2e84b1b37276']
    - B-IB-1237 · Pyrénées-Atlantiques (Francia) · rm/desn/lonm={'rm': 15, 'desn': 450, 'lonm': 1300} · tramo=— · ids=['dc:2895', 'dc:2992', 'ib:barrancosfra:pyreneesatlantiques:haraska', 'oc:214717d0-5609-4909-9527-7f0dc35205a4']
- **B-IB-0357 «Barranco de Althagneta» + B-IB-0706 «Canyon d Errekaltia»** — d_min=847.6m — comparten_id_externo_pero_nombres_distintos
    - B-IB-0357 · Pyrénées-Atlantiques (Francia) · rm/desn/lonm={'rm': 33, 'desn': 325} · tramo=— · ids=['dc:2957', 'ib:barrancosfra:pyreneesatlantiques:althagneta', 'oc:c95c4a5c-8c53-446d-baa2-20106fa2c96c']
    - B-IB-0706 · Pyrénées-Atlantiques (Francia) · rm/desn/lonm={'rm': 24, 'desn': 250, 'lonm': 500} · tramo=— · ids=['dc:2957', 'dc:2993', 'ib:barrancosfra:pyreneesatlantiques:errekaltia', 'oc:d3e08d60-f87e-403e-8407-b82c875a4bcc']
- **B-IB-0392 «Canyon de La HIllete» + B-DC-0082 «Hillette»** — d_min=753.2m — referencia_compartida_no_acredita_mismo_descenso_(cotejar_inicio/final_y_tramo_en_las_fichas)
    - B-IB-0392 · Ariège (Francia) · rm/desn/lonm={'rm': 115, 'desn': 230, 'lonm': 415} · tramo=— · ids=['dc:22208', 'ib:barrancosfra:ariege:la_hillette', 'oc:27ee4ee3-05d9-4c34-8c9e-cc4a3838f380']
    - B-DC-0082 · Ariège (Francia) · rm/desn/lonm={} · tramo=— · ids=['dc:22208']
- **B-IB-0434 «Cascada de la Torre de Marboré» + B-IB-0437 «Cascada del Casco de Marboré»** — d_min=0.0m — nombres_no_claramente_compatibles
    - B-IB-0434 · Hautes-Pyrénées (Francia) · rm/desn/lonm={'rm': 70, 'lonm': 70} · tramo=— · ids=['ib:barrancosfra:hautespyrenees:torre_marbore', 'oc:8520e486-500b-4985-ad29-e108ee3824b1']
    - B-IB-0437 · Hautes-Pyrénées (Francia) · rm/desn/lonm={'rm': 90, 'lonm': 80} · tramo=— · ids=['ib:barrancosfra:hautespyrenees:casco_marbore', 'oc:167ec819-0411-412d-b721-1cb6aed85ada']
- **B-IB-0445 «Canyon du Tech» + B-OC-0079 «Tech (supérieur)»** — d_min=455.1m — un_miembro_sin_tramo_otro_con_tramo
    - B-IB-0445 · Hautes-Pyrénées (Francia) · rm/desn/lonm={} · tramo=— · ids=['dc:21002', 'ib:barrancosfra:hautespyrenees:tech']
    - B-OC-0079 · Hautes-Pyrénées (Francia) · rm/desn/lonm={'rm': 9, 'desn': 20, 'lonm': 300} · tramo=['superieur'] · ids=['dc:21002', 'oc:15375fda-d091-43c6-a085-d5730c686d80']
- **B-IB-0585 «Barranc de la Vinyassa o Cérvoles» + B-OSMC-0002 «Barranc de la Vinyasa»** — d_min=361.9m — un_miembro_sin_tramo_otro_con_tramo
    - B-IB-0585 · Lleida (Cataluña) · rm/desn/lonm={'rm': 16} · tramo=['o'] · ids=['ib:barrancos:lleida:vinyassa', 'oc:601ea946-85f2-44de-bd89-728618bf6a89']
    - B-OSMC-0002 · Lleida (Cataluña) · rm/desn/lonm={} · tramo=— · ids=—
- **B-IB-0609 «Pas de l Escalell» + B-IB-1703 «Barranc de l Escalelló»** — d_min=94.7m — proximidad_y_nombre_sin_corroboracion_de_metricas
    - B-IB-0609 · Barcelona (Cataluña) · rm/desn/lonm={'rm': 27} · tramo=— · ids=['dc:2633', 'ib:barrancos:barcelona:pas_escalell', 'oc:10ea734b-f310-4a81-b9a6-22cd0e542466']
    - B-IB-1703 · Barcelona (Cataluña) · rm/desn/lonm={'rm': 25} · tramo=— · ids=['ib:barrancos:barcelona:escalello', 'oc:35e5576d-7d85-4b9b-beba-28218970741c']
- **B-IB-0676 «Gorges de Galamus» + B-OC-0427 «Coumo Daniel»** — d_min=168.0m — comparten_id_externo_pero_nombres_distintos
    - B-IB-0676 · Pyrénées-Orientales (Francia) · rm/desn/lonm={'rm': 5, 'desn': 65, 'lonm': 1700} · tramo=— · ids=['dc:21161', 'dc:231', 'ib:barrancosfra:pyreneesorientales:galamus', 'oc:4845f100-f882-45e5-bea7-e566f4b32f1b', 'oc:b2c27b09-e7ae-4e8f-bdb1-086e14316d64']
    - B-OC-0427 · Pyrénées-Orientales (Francia) · rm/desn/lonm={'rm': 20, 'desn': 100, 'lonm': 400} · tramo=— · ids=['oc:b2c27b09-e7ae-4e8f-bdb1-086e14316d64']
- **B-IB-0692 «Ruisseau du Cot» + B-OC-0048 «Cot»** — d_min=440.1m — referencia_compartida_no_acredita_mismo_descenso_(cotejar_inicio/final_y_tramo_en_las_fichas)
    - B-IB-0692 · Hautes-Pyrénées (Francia) · rm/desn/lonm={} · tramo=— · ids=['dc:21195', 'ib:barrancosfra:hautespyrenees:cot']
    - B-OC-0048 · Hautes-Pyrénées (Francia) · rm/desn/lonm={'rm': 60, 'desn': 200, 'lonm': 500} · tramo=— · ids=['dc:21195', 'oc:ec4b3a7f-7574-400c-ac06-48b427c76357']
- **B-IB-0730 «Ruisseau de Labach» + B-DES-0047 «Ruisseau de Labatch»** — d_min=82.2m — proximidad_y_nombre_sin_corroboracion_de_metricas
    - B-IB-0730 · Haute-Garonne (Francia) · rm/desn/lonm={'rm': 6, 'desn': 50, 'lonm': 300} · tramo=— · ids=['dc:21926', 'ib:barrancosfra:hautegaronne:labach', 'oc:2b35e8f6-a1d1-4063-b089-6915e3b1dc37']
    - B-DES-0047 · Haute-Garonne (Francia) · rm/desn/lonm={} · tramo=— · ids=—
- **B-IB-0745 «Ruisseau de Coume Sup e Inf» + B-IB-0746 «Ruisseau de Calahoure Sup e Inf» + B-OC-0021 «Calahoure (inferiore)»** — d_min=389.8m — comparten_id_externo_pero_nombres_distintos
    - B-IB-0745 · Haute-Garonne (Francia) · rm/desn/lonm={} · tramo=['inf', 'sup'] · ids=['dc:21571', 'ib:barrancosfra:hautegaronne:coume']
    - B-IB-0746 · Haute-Garonne (Francia) · rm/desn/lonm={'rm': 50, 'desn': 270} · tramo=['inf', 'sup'] · ids=['dc:21572', 'ib:barrancosfra:hautegaronne:calahoure', 'oc:889ce01a-7279-437b-94fc-e894d8eb3aaa']
    - B-OC-0021 · Haute-Garonne (Francia) · rm/desn/lonm={'rm': 46} · tramo=— · ids=['dc:21571', 'dc:21572', 'oc:8c0dd696-f786-4bce-9eba-95578940a3cf']
- **B-IB-0749 «Cascades de la Montagnette 1» + B-OC-0428 «Cascades d'Oô (supérieur)»** — d_min=765.9m — comparten_id_externo_pero_nombres_distintos
    - B-IB-0749 · Haute-Garonne (Francia) · rm/desn/lonm={'rm': 80, 'desn': 200, 'lonm': 200} · tramo=['1'] · ids=['dc:21632', 'ib:barrancosfra:hautegaronne:montagnette_1', 'oc:b9a98523-06de-4c86-8160-4d8a1a00b762', 'oc:fed1ac9b-3d93-4941-b5b0-4238735ad29c']
    - B-OC-0428 · Haute-Garonne (Francia) · rm/desn/lonm={'rm': 90, 'desn': 320, 'lonm': 350} · tramo=['superieur'] · ids=['oc:fed1ac9b-3d93-4941-b5b0-4238735ad29c']
- **B-IB-0757 «Cascades d Arizes» + B-DES-0079 «Canyon de l'Arise»** — d_min=8.8m — nombres_no_claramente_compatibles
    - B-IB-0757 · Hautes-Pyrénées (Francia) · rm/desn/lonm={'rm': 25, 'desn': 110, 'lonm': 450} · tramo=— · ids=['dc:22075', 'ib:barrancosfra:hautespyrenees:arizes', 'oc:f47c2cce-e7f4-47fa-9371-b4f2b032466a']
    - B-DES-0079 · Hautes-Pyrénées (Francia) · rm/desn/lonm={} · tramo=— · ids=—
- **B-IB-0760 «Gorge D Arraouges» + B-DC-0077 «Arrouges»** — d_min=790.5m — referencia_compartida_no_acredita_mismo_descenso_(cotejar_inicio/final_y_tramo_en_las_fichas)
    - B-IB-0760 · Pyrénées-Atlantiques (Francia) · rm/desn/lonm={'rm': 41, 'lonm': 400} · tramo=— · ids=['dc:21089', 'ib:barrancosfra:pyreneesatlantiques:arraouges', 'oc:339bf8b3-178b-4693-a1d8-9331d184b9c8']
    - B-DC-0077 · Pyrénées-Atlantiques (Francia) · rm/desn/lonm={} · tramo=— · ids=['dc:21089']
- **B-IB-0779 «Barranco de Trigás» + B-IB-1409 «Barranco de Trigás Superior»** — d_min=1307.2m — un_miembro_sin_tramo_otro_con_tramo
    - B-IB-0779 · Huesca (Aragón) · rm/desn/lonm={'rm': 27} · tramo=— · ids=['dc:22589', 'ib:barrancos:huesca:trigas', 'oc:32d134ce-8477-4aec-9691-22e24ce579ef', 'oc:9a578c7c-3d5d-4d5b-b2f1-096053980246']
    - B-IB-1409 · Huesca (Aragón) · rm/desn/lonm={} · tramo=['superior'] · ids=['ib:barrancos:huesca:trigas_sup']
- **B-IB-0830 «Barranco de Badiecho» + B-IB-0831 «Barranco de Coronazo»** — d_min=0.0m — nombres_no_claramente_compatibles
    - B-IB-0830 · Huesca (Aragón) · rm/desn/lonm={'rm': 30} · tramo=— · ids=['ib:barrancos:huesca:badiecho', 'oc:7a9b9b56-0ba3-4386-a3ee-58f9ea3d6382']
    - B-IB-0831 · Huesca (Aragón) · rm/desn/lonm={'rm': 26} · tramo=— · ids=['ib:barrancos:huesca:coronazo', 'oc:b4325ce0-251a-4eda-b3d3-f46959466f89']
- **B-IB-0839 «Barranco de Peña Yerma» + B-IB-0840 «Barranco de Torretones»** — d_min=111.2m — nombres_no_claramente_compatibles
    - B-IB-0839 · Huesca (Aragón) · rm/desn/lonm={'rm': 51} · tramo=— · ids=['ib:barrancos:huesca:penayerma', 'oc:3d0bcdf6-d205-4bc7-8a38-10d720901b01']
    - B-IB-0840 · Huesca (Aragón) · rm/desn/lonm={'rm': 51} · tramo=— · ids=['ib:barrancos:huesca:torretones', 'oc:2986d0f7-afe9-4915-8533-f2159bdb7719']
- **B-IB-0867 «Barranco de Lazas» + B-IB-0870 «Barranco del Rincón de Lazas»** — d_min=571.6m — metricas_contradictorias
    - B-IB-0867 · Huesca (Aragón) · rm/desn/lonm={'rm': 215} · tramo=— · ids=['dc:2783', 'ib:barrancos:huesca:lazas', 'oc:e82ad0a5-a088-4f7d-baee-ed3350d04ef6']
    - B-IB-0870 · Huesca (Aragón) · rm/desn/lonm={'rm': 40} · tramo=— · ids=['dc:2813', 'ib:barrancos:huesca:rincon_lazas', 'oc:f6549752-1491-4f76-bd3b-fec917ec0cd2']
- **B-IB-0871 «Barranco de las Cuevas de la Reina» + B-IB-0872 «Barranco de la Canaleta»** — d_min=64.6m — nombres_no_claramente_compatibles
    - B-IB-0871 · Huesca (Aragón) · rm/desn/lonm={'rm': 40} · tramo=— · ids=['dc:21541', 'ib:barrancos:huesca:cuevas_reina', 'oc:87f79fcd-e4d3-4a83-81e6-530e1c9aed97']
    - B-IB-0872 · Huesca (Aragón) · rm/desn/lonm={} · tramo=— · ids=['ib:barrancos:huesca:canaleta']
- **B-IB-0873 «Barranco de Nora y Naia» + B-IB-0874 «Barranco de las Cabras»** — d_min=71.1m — nombres_no_claramente_compatibles
    - B-IB-0873 · Huesca (Aragón) · rm/desn/lonm={} · tramo=— · ids=['ib:barrancos:huesca:nora_noia']
    - B-IB-0874 · Huesca (Aragón) · rm/desn/lonm={'rm': 50} · tramo=— · ids=['ib:barrancos:huesca:cabras', 'oc:b7376715-ee08-48c5-887a-b0d83d4b617f']
- **B-IB-0878 «Barranco Loma de Güerga» + B-OC-0030 «Loma de Guega»** — d_min=374.0m — referencia_compartida_no_acredita_mismo_descenso_(cotejar_inicio/final_y_tramo_en_las_fichas)
    - B-IB-0878 · Huesca (Aragón) · rm/desn/lonm={'rm': 15} · tramo=— · ids=['dc:21041', 'ib:barrancos:huesca:loma_guega', 'oc:90d05a43-7f17-46d2-b6c0-94a1dc7a34a7']
    - B-OC-0030 · Huesca (Aragón) · rm/desn/lonm={'rm': 15} · tramo=— · ids=['dc:21041', 'oc:f5cc0b84-c9c7-403e-96b3-4d3ab14c9ddb']
- **B-IB-0880 «Cañón del Pequeño Mascún» + B-OC-0019 «Mascun Ultimos Estrechos»** — d_min=538.8m — comparten_id_externo_pero_nombres_distintos
    - B-IB-0880 · Huesca (Aragón) · rm/desn/lonm={} · tramo=— · ids=['dc:2812', 'ib:barrancos:huesca:pequeno_mascun']
    - B-OC-0019 · Huesca (Aragón) · rm/desn/lonm={'rm': 10} · tramo=— · ids=['dc:2812', 'oc:32ca1918-5fdc-442e-9c3f-25a4c7ea0c19']
- **B-IB-0889 «Barranco Estrecho» + B-OC-0009 «Estrechos de Balces»** — d_min=996.6m — tipo_de_nombre_distinto_(p.ej._barranco_lateral_vs_gorgas), referencia_compartida_no_acredita_mismo_descenso
    - B-IB-0889 · Huesca (Aragón) · rm/desn/lonm={'rm': 14} · tramo=— · ids=['dc:2807', 'ib:barrancos:huesca:estrecho', 'oc:60e77fc4-7cf5-4a69-9ad9-5a7dac518f2a']
    - B-OC-0009 · Huesca (Aragón) · rm/desn/lonm={} · tramo=— · ids=['dc:2807', 'oc:a59c35d4-e96b-4f0b-9a06-31054a59e546']
- **B-IB-1475 «Barranco de Gabarri» + B-IB-1477 «Barranco de Paco Chacobo»** — d_min=0.0m — metricas_contradictorias
    - B-IB-1475 · Zaragoza (Aragón) · rm/desn/lonm={'rm': 8} · tramo=— · ids=['ib:barrancos:huesca:gabarri', 'oc:0807986a-bf44-4e36-bb8d-cbd6ba6fb604']
    - B-IB-1477 · Zaragoza (Aragón) · rm/desn/lonm={'rm': 25} · tramo=— · ids=['ib:barrancos:zaragoza:paco_chacobo', 'oc:4e3c496c-5c3e-4dbe-8864-92e3b5c48dbc']
- **B-IB-1598 «Barranco de la Múga Superior» + B-DC-0085 «Cingle de Migdia»** — d_min=793.0m — comparten_id_externo_pero_nombres_distintos
    - B-IB-1598 · Pyrénées-Orientales (Francia) · rm/desn/lonm={'rm': 10} · tramo=['superior'] · ids=['dc:22542', 'ib:barrancosfra:pyreneesorientales:barranco_de_la_muga_superior', 'oc:8cd9ee2f-3718-4c7c-9e0b-5859d4c72fa6']
    - B-DC-0085 · Pyrénées-Orientales (Francia) · rm/desn/lonm={} · tramo=— · ids=['dc:22542']
- **B-IB-1612 «Barranco de Arbanta» + B-IB-1613 «Barranco de Atxitarro»** — d_min=0.0m — metricas_contradictorias
    - B-IB-1612 · Navarra (Navarra) · rm/desn/lonm={'rm': 30} · tramo=— · ids=['ib:barrancos:navarra:arbanta', 'oc:f359b18c-336a-4954-b6b6-33282cb51492']
    - B-IB-1613 · Navarra (Navarra) · rm/desn/lonm={'rm': 20} · tramo=— · ids=['ib:barrancos:navarra:atxitarro', 'oc:2136533e-3062-473c-9c0e-dbd9556bf0b9']
- **B-OC-0054 «Escarran» + B-OC-0140 «Gorges d'Escarran»** — d_min=351.7m — metricas_contradictorias
    - B-OC-0054 · Haute-Garonne (Francia) · rm/desn/lonm={'rm': 30, 'desn': 300} · tramo=— · ids=['oc:20c71165-8311-4265-a6a4-f3eb1335692b']
    - B-OC-0140 · Haute-Garonne (Francia) · rm/desn/lonm={'rm': 61} · tramo=— · ids=['dc:21990', 'oc:caac36d0-94a8-4fa5-9ebe-6c0f7dcb524c']
- **B-OC-0217 «Sanaruelas» + B-OC-0287 «Plana Lopa»** — d_min=0.0m — metricas_contradictorias
    - B-OC-0217 · Huesca (Aragón) · rm/desn/lonm={'rm': 28} · tramo=— · ids=['oc:d2a5d3d2-d9c9-4f24-948d-013d061fda35']
    - B-OC-0287 · Huesca (Aragón) · rm/desn/lonm={'rm': 48} · tramo=— · ids=['oc:243c7c09-368b-4f3c-9670-e76b4cd2b7a5']
- **B-ARC-0003 «Barranco Torla» + B-ARC-0004 «Barranco Estrecho Balced»** — d_min=129.6m — nombres_no_claramente_compatibles
    - B-ARC-0003 · Huesca (Aragón) · rm/desn/lonm={} · tramo=— · ids=—
    - B-ARC-0004 · Huesca (Aragón) · rm/desn/lonm={} · tramo=— · ids=—

## (c) DISTINTOS — NO tocar (15)

- **B-IB-0063 «Barranco del Trasito Inf» + B-IB-0804 «Barranco de Trásito Sup»** — d_min=985.4m — tramos_superior_inferior_del_mismo_sistema
    - B-IB-0063 · Huesca (Aragón) · rm/desn/lonm={'rm': 30} · tramo=['inf'] · ids=['dc:2964', 'ib:barrancos:huesca:trasito_inferior', 'oc:391d97e4-557c-4e6b-ad6c-0ccdce174463']
    - B-IB-0804 · Huesca (Aragón) · rm/desn/lonm={'rm': 30} · tramo=['sup'] · ids=['dc:21905', 'ib:barrancos:huesca:trasito_sup', 'oc:06167836-9582-41e7-af2f-1750ff5a46cf']
- **B-IB-0188 «Barranco Bitet Superior» + B-IB-0189 «Barranco del Bitet Inferior»** — d_min=1042.5m — tramos_superior_inferior_del_mismo_sistema
    - B-IB-0188 · Pyrénées-Atlantiques (Francia) · rm/desn/lonm={'rm': 32} · tramo=['superior'] · ids=['dc:2987', 'ib:barrancosfra:pyreneesatlantiques:bitet_superior', 'oc:26b797bd-5ad9-4080-bfcb-7f80cb224a94', 'oc:fc0c205a-b257-49ac-b7a2-d83a0640fa94']
    - B-IB-0189 · Pyrénées-Atlantiques (Francia) · rm/desn/lonm={} · tramo=['inferior'] · ids=['dc:2725', 'ib:barrancosfra:pyreneesatlantiques:bitet_inferior']
- **B-IB-0231 «Barranco de Saugué Superior» + B-IB-0233 «Barranco de Saugué Inferior»** — d_min=943.6m — tramos_superior_inferior_del_mismo_sistema
    - B-IB-0231 · Hautes-Pyrénées (Francia) · rm/desn/lonm={'rm': 25, 'desn': 240, 'lonm': 1000} · tramo=['superior'] · ids=['dc:21191', 'ib:barrancosfra:hautespyrenees:saugue_sup', 'oc:171f6087-7b15-4264-94a6-81b1684dcf8f']
    - B-IB-0233 · Hautes-Pyrénées (Francia) · rm/desn/lonm={'rm': 52, 'desn': 165, 'lonm': 700} · tramo=['inferior'] · ids=['dc:2719', 'ib:barrancosfra:hautespyrenees:saugue_inf', 'oc:1b2dbad9-ac3b-4e30-a94d-1c1abf03ff7b']
- **B-IB-0369 «Barranco de Literola Inf» + B-IB-0370 «Barranco del Literola Superior»** — d_min=545.3m — tramos_superior_inferior_del_mismo_sistema
    - B-IB-0369 · Huesca (Aragón) · rm/desn/lonm={'rm': 20} · tramo=['inf'] · ids=['dc:22119', 'ib:barrancos:huesca:literola_inf', 'oc:e60dbddf-8430-43dc-9319-2894f596303e']
    - B-IB-0370 · Huesca (Aragón) · rm/desn/lonm={'rm': 25} · tramo=['superior'] · ids=['ib:barrancos:huesca:literola_sup', 'oc:11ed506a-428e-48d1-bfad-d177ed02f72e']
- **B-IB-0400 «Canyon de Ossèse Inférieur» + B-IB-0402 «Canyon de Ossèse Supérieur»** — d_min=1250.2m — tramos_superior_inferior_del_mismo_sistema
    - B-IB-0400 · Ariège (Francia) · rm/desn/lonm={'rm': 12, 'desn': 60, 'lonm': 300} · tramo=['inferieur'] · ids=['dc:21353', 'ib:barrancosfra:ariege:ossese_inf', 'oc:8ab5dc93-8eed-4894-8cf8-458c52a09b94']
    - B-IB-0402 · Ariège (Francia) · rm/desn/lonm={} · tramo=['superieur'] · ids=['dc:22445', 'ib:barrancosfra:ariege:ossese_sup']
- **B-IB-0426 «Barranco Rasa de Saltant Superior» + B-IB-0593 «Barranco Rasa de Saltant Inferior»** — d_min=442.9m — tramos_superior_inferior_del_mismo_sistema
    - B-IB-0426 · Lleida (Cataluña) · rm/desn/lonm={} · tramo=['superior'] · ids=['ib:barrancos:lleida:rasa_de_saltant_sup']
    - B-IB-0593 · Lleida (Cataluña) · rm/desn/lonm={'rm': 28} · tramo=['inferior'] · ids=['dc:21246', 'ib:barrancos:lleida:rasa_de_saltant_inf', 'oc:9b7de0fa-725a-4997-9ae2-71051ed1b640', 'oc:a5cb7959-b617-418e-9751-cb97d2447a90', 'oc:c9a46517-be42-4aee-9819-5bca6a6d0769']
- **B-IB-0431 «Barrancou des Tourettes Sup» + B-IB-0690 «Barrancou des Tourettes Inf»** — d_min=215.6m — tramos_superior_inferior_del_mismo_sistema
    - B-IB-0431 · Hautes-Pyrénées (Francia) · rm/desn/lonm={} · tramo=['sup'] · ids=['dc:2733', 'ib:barrancosfra:hautespyrenees:tourettes_sup']
    - B-IB-0690 · Hautes-Pyrénées (Francia) · rm/desn/lonm={'rm': 21, 'lonm': 1000} · tramo=['inf'] · ids=['dc:2734', 'ib:barrancosfra:hautespyrenees:tourettes_inf', 'oc:88d49174-6627-4813-8b68-51ec142e4b18', 'oc:c7b8e2c9-b1d4-4e5b-837e-ce78bcd60dd8']
- **B-IB-0580 «Barranco de Fenollet Este» + B-IB-0605 «Barranco de Fenollet Oeste»** — d_min=384.0m — tramos_superior_inferior_del_mismo_sistema
    - B-IB-0580 · Lleida (Cataluña) · rm/desn/lonm={'rm': 40} · tramo=['este'] · ids=['dc:2722', 'ib:barrancos:lleida:fenollet_este', 'oc:470e7b2c-7025-4cf1-911a-3d9bf52e17b7']
    - B-IB-0605 · Lleida (Cataluña) · rm/desn/lonm={'rm': 36} · tramo=['oeste'] · ids=['ib:barrancos:lleida:fenollet_oeste', 'oc:968d3a92-d815-497e-b5d0-357867be43c8']
- **B-IB-0592 «Barranc del Solà» + B-IB-1265 «Barranc de Forques Inferior» + B-IB-1281 «Barranc de Forques Superior»** — d_min=8.9m — tramos_opuestos_metricas_distintas
    - B-IB-0592 · Lleida (Cataluña) · rm/desn/lonm={'rm': 17} · tramo=— · ids=['ib:barrancos:lleida:sola', 'oc:a79451a1-419c-4ce1-9eea-9c72d9d05f26']
    - B-IB-1265 · Lleida (Cataluña) · rm/desn/lonm={'rm': 30} · tramo=['inferior'] · ids=['ib:barrancos:lleida:forques_inf', 'oc:5c3a90b7-a9d5-4d82-be48-f2b4a521ab8f', 'oc:723379fc-98fd-4c9f-9506-7a6a856587c0']
    - B-IB-1281 · Lleida (Cataluña) · rm/desn/lonm={} · tramo=['superior'] · ids=['ib:barrancos:lleida:forques_sup']
- **B-IB-0651 «Canyon Isard Supérieur» + B-IB-1389 «Canyon Isard Inf»** — d_min=1332.5m — tramos_superior_inferior_del_mismo_sistema
    - B-IB-0651 · Ariège (Francia) · rm/desn/lonm={'rm': 20, 'lonm': 1100} · tramo=['superieur'] · ids=['ib:barrancosfra:ariege:isard_sup', 'oc:ff1e839e-8945-4c1c-81d5-6f2d6673ae03']
    - B-IB-1389 · Ariège (Francia) · rm/desn/lonm={'rm': 28, 'lonm': 600} · tramo=['inf'] · ids=['ib:barrancosfra:ariege:isard_inf', 'oc:72373f99-3af6-47a2-9451-caee648c6fc9']
- **B-IB-0793 «Barranco Omprio Sup» + B-IB-0794 «Barranco Sante u Omprio inf»** — d_min=1138.6m — tramos_superior_inferior_del_mismo_sistema
    - B-IB-0793 · Huesca (Aragón) · rm/desn/lonm={} · tramo=['sup'] · ids=['dc:22907', 'ib:barrancos:huesca:omprio_sup']
    - B-IB-0794 · Huesca (Aragón) · rm/desn/lonm={'rm': 30} · tramo=['inf'] · ids=['dc:22930', 'ib:barrancos:huesca:sante', 'oc:015d25ff-c8f7-4a27-902d-a6922223dc0b', 'oc:28d785d9-33f4-46b0-9a61-cce445250612']
- **B-IB-0868 «Canal d O Ciego» + B-IB-0869 «Canal d O Ciego Sur»** — d_min=16.0m — tramos_superior_inferior_del_mismo_sistema
    - B-IB-0868 · Huesca (Aragón) · rm/desn/lonm={'rm': 41} · tramo=['o'] · ids=['ib:barrancos:huesca:o_ciego', 'oc:387a37a0-924f-4683-b0e9-e8d81ea470fd']
    - B-IB-0869 · Huesca (Aragón) · rm/desn/lonm={} · tramo=['o', 'sur'] · ids=['dc:22693', 'ib:barrancos:huesca:o_ciego_sur']
- **B-IB-0896 «Barranco Argatín Inferior» + B-IB-0898 «Barranco Argatín Sup» + B-ARC-0010 «Barranco Argantín»** — d_min=632.2m — tramos_opuestos_metricas_distintas
    - B-IB-0896 · Huesca (Aragón) · rm/desn/lonm={'rm': 7} · tramo=['inferior'] · ids=['ib:barrancos:huesca:argatin_inf', 'oc:40994f05-9a2d-4083-8623-61ac36fcef18']
    - B-IB-0898 · Huesca (Aragón) · rm/desn/lonm={'rm': 25} · tramo=['sup'] · ids=['dc:22694', 'ib:barrancos:huesca:argatin_sup', 'oc:d891615c-7c0a-47a6-b790-4475e403a259']
    - B-ARC-0010 · Huesca (Aragón) · rm/desn/lonm={} · tramo=— · ids=—
- **B-OC-0043 «Belcaire (amont)» + B-OC-0044 «Belcaire (Aval)»** — d_min=604.8m — tramos_superior_inferior_del_mismo_sistema
    - B-OC-0043 · Ariège (Francia) · rm/desn/lonm={'rm': 25, 'desn': 150, 'lonm': 400} · tramo=['amont'] · ids=['oc:b0565de2-5b75-40a9-b8c4-9f6994560b56']
    - B-OC-0044 · Ariège (Francia) · rm/desn/lonm={'rm': 35, 'desn': 250, 'lonm': 600} · tramo=['aval'] · ids=['dc:2438', 'dc:2487', 'oc:47fe7987-bdc3-45d2-8545-e0fb8656ff56']
- **B-OC-0409 «IP BARRANCO TRAMO MEDIO BESERA» + B-OC-0410 «IP Barranco Medio Solana» + B-OC-0411 «IP Barranco Inferior»** — d_min=1145.0m — tramos_opuestos
    - B-OC-0409 · Huesca (Aragón) · rm/desn/lonm={'rm': 16} · tramo=['medio', 'tramo'] · ids=['oc:89e6fe65-75b7-4040-b057-177a8a7e55b2']
    - B-OC-0410 · Huesca (Aragón) · rm/desn/lonm={'rm': 12} · tramo=['medio'] · ids=['oc:074588ff-3053-4a0f-9daa-1249f1f4932e']
    - B-OC-0411 · Huesca (Aragón) · rm/desn/lonm={'rm': 13} · tramo=['inferior'] · ids=['oc:a697e356-655f-4834-807c-ff30c596c45f']

## Pares con REFERENCIA DE FUENTE COMPARTIDA (16) — misma referencia ≠ mismo descenso; nunca se fusiona por esto

- B-IB-0029 «Barranco de Formiga» + B-DC-0017 «Formiga (superior)» — d=785.6m — refs=oc:ba5450fd-4056-407b-9fa0-dc3c291fdc17 — núcleo igual: sí — tipo: ['barranco', None]
- B-IB-0064 «Garganta de Mirabal» + B-DC-0031 «Miraval» — d=3390.6m — refs=dc:2961 — núcleo igual: no — tipo: ['gorga', None]
- B-IB-0326 «Ravin de Lekime» + B-IB-1237 «Barranco de Haraska» — d=703.9m — refs=dc:2992 — núcleo igual: no — tipo: ['barranco', 'barranco']
- B-IB-0357 «Barranco de Althagneta» + B-IB-0706 «Canyon d Errekaltia» — d=847.6m — refs=dc:2957 — núcleo igual: no — tipo: ['barranco', None]
- B-IB-0392 «Canyon de La HIllete» + B-DC-0082 «Hillette» — d=753.2m — refs=dc:22208 — núcleo igual: sí — tipo: [None, None]
- B-IB-0445 «Canyon du Tech» + B-OC-0079 «Tech (supérieur)» — d=455.1m — refs=dc:21002 — núcleo igual: sí — tipo: [None, None]
- B-IB-0676 «Gorges de Galamus» + B-OC-0427 «Coumo Daniel» — d=168.0m — refs=oc:b2c27b09-e7ae-4e8f-bdb1-086e14316d64 — núcleo igual: no — tipo: ['gorga', None]
- B-IB-0692 «Ruisseau du Cot» + B-OC-0048 «Cot» — d=440.1m — refs=dc:21195 — núcleo igual: sí — tipo: ['barranco', None]
- B-IB-0745 «Ruisseau de Coume Sup e Inf» + B-OC-0021 «Calahoure (inferiore)» — d=858.4m — refs=dc:21571 — núcleo igual: no — tipo: ['barranco', None]
- B-IB-0746 «Ruisseau de Calahoure Sup e Inf» + B-OC-0021 «Calahoure (inferiore)» — d=389.8m — refs=dc:21572 — núcleo igual: no — tipo: ['barranco', None]
- B-IB-0749 «Cascades de la Montagnette 1» + B-OC-0428 «Cascades d'Oô (supérieur)» — d=765.9m — refs=oc:fed1ac9b-3d93-4941-b5b0-4238735ad29c — núcleo igual: no — tipo: [None, None]
- B-IB-0760 «Gorge D Arraouges» + B-DC-0077 «Arrouges» — d=790.5m — refs=dc:21089 — núcleo igual: sí — tipo: ['gorga', None]
- B-IB-0878 «Barranco Loma de Güerga» + B-OC-0030 «Loma de Guega» — d=374.0m — refs=dc:21041 — núcleo igual: sí — tipo: ['barranco', None]
- B-IB-0880 «Cañón del Pequeño Mascún» + B-OC-0019 «Mascun Ultimos Estrechos» — d=538.8m — refs=dc:2812 — núcleo igual: no — tipo: [None, 'gorga']
- B-IB-0889 «Barranco Estrecho» + B-OC-0009 «Estrechos de Balces» — d=996.6m — refs=dc:2807 — núcleo igual: no — tipo: ['gorgabarranco', 'gorga']
- B-IB-1598 «Barranco de la Múga Superior» + B-DC-0085 «Cingle de Migdia» — d=793.0m — refs=dc:22542 — núcleo igual: no — tipo: ['barranco', None]
