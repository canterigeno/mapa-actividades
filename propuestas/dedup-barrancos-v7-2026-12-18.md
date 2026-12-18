# Dedup de barrancos v7 (2026-12-18)

Compartir un identificador externo NO basta. Hay FICHAS DISTINTAS si en alguna fuente (oc/dc/ib) las dos filas citan fichas y cada una tiene alguna que la otra no.

**Resumen:** {"a_fusionar": 6, "b_dudosos": 76, "c_distintos": 82, "grupos": 164, "filas_eliminadas_si_a": 6}

## Las 10 fusiones que conservaba v6, con la regla nueva

| Grupo | Fichas que comparten | ¿Fichas distintas en alguna fuente? | v6 | v7 |
|---|---|---|---|---|
| B-IB-0146 + B-FC-0012 | oc:dff65959-7f6b-4732-ae95-0c5c715582ec | no | fusionar | fusionar |
| B-IB-0392 + B-DC-0082 | dc:22208 | no | fusionar | fusionar |
| B-IB-0692 + B-OC-0048 | dc:21195 | no | fusionar | fusionar |
| B-IB-0724 + B-OC-0002 | oc:2c6bdcb1-92ee-4cc7-8738-740e73f18b31 | no | fusionar | fusionar |
| B-IB-0760 + B-DC-0077 | dc:21089 | no | fusionar | fusionar |
| B-IB-1704 + B-OC-0114 | dc:22192 | no | fusionar | fusionar |
| B-IB-0878 + B-OC-0030 | dc:21041 | oc | fusionar | dudoso |
| B-IB-1047 + B-IB-1048 | ib:barrancos:alicante:besso | no | fusionar | distinto |
| B-IB-1491 + B-OC-0108 | dc:22239 | oc | fusionar | dudoso |
| B-IB-0340 + B-IB-1130 | dc:21645 | ib, oc | fusionar | dudoso |

## Detalle por fusión (identificadores y fichas de cada fila)

- **B-IB-0146 «Cañada del Royo» tramo=— fichas={"ib": ["barrancos:cuenca:canada_royo"], "oc": ["1d8493bc-00d0-4460-b7e5-8ac419b1a5f3", "dff65959-7f6b-4732-ae95-0c5c715582ec"]} + B-FC-0012 «Cañada del Royo» tramo=— fichas={"oc": ["dff65959-7f6b-4732-ae95-0c5c715582ec"]}** → fusionar. Compartidas: oc:dff65959-7f6b-4732-ae95-0c5c715582ec. Distintas en: ninguna. Razón: misma_ficha_de_origen_(100_%)
- **B-IB-0392 «Canyon de La HIllete» tramo=— fichas={"dc": ["22208"], "ib": ["barrancosfra:ariege:la_hillette"], "oc": ["27ee4ee3-05d9-4c34-8c9e-cc4a3838f380"]} + B-DC-0082 «Hillette» tramo=— fichas={"dc": ["22208"]}** → fusionar. Compartidas: dc:22208. Distintas en: ninguna. Razón: misma_ficha_de_origen_(100_%)
- **B-IB-0692 «Ruisseau du Cot» tramo=— fichas={"dc": ["21195"], "ib": ["barrancosfra:hautespyrenees:cot"]} + B-OC-0048 «Cot» tramo=— fichas={"dc": ["21195"], "oc": ["ec4b3a7f-7574-400c-ac06-48b427c76357"]}** → fusionar. Compartidas: dc:21195. Distintas en: ninguna. Razón: misma_ficha_de_origen_(100_%)
- **B-IB-0724 «Barranco del Rio Teixeira» tramo=— fichas={"dc": ["21603"], "ib": ["portugal:viseu:texeira"], "oc": ["2c6bdcb1-92ee-4cc7-8738-740e73f18b31"]} + B-OC-0002 «Texeira» tramo=— fichas={"oc": ["2c6bdcb1-92ee-4cc7-8738-740e73f18b31"]}** → fusionar. Compartidas: oc:2c6bdcb1-92ee-4cc7-8738-740e73f18b31. Distintas en: ninguna. Razón: misma_ficha_de_origen_(100_%)
- **B-IB-0760 «Gorge D Arraouges» tramo=— fichas={"dc": ["21089"], "ib": ["barrancosfra:pyreneesatlantiques:arraouges"], "oc": ["339bf8b3-178b-4693-a1d8-9331d184b9c8"]} + B-DC-0077 «Arrouges» tramo=— fichas={"dc": ["21089"]}** → fusionar. Compartidas: dc:21089. Distintas en: ninguna. Razón: misma_ficha_de_origen_(100_%)
- **B-IB-1704 «Barranco de los Poleos» tramo=— fichas={"dc": ["22192"], "ib": ["barrancos:canarias:poleos"]} + B-OC-0114 «Poleo» tramo=— fichas={"dc": ["22192"], "oc": ["24406993-b8b8-415d-9c02-70fc236e67cf"]}** → fusionar. Compartidas: dc:22192. Distintas en: ninguna. Razón: misma_ficha_de_origen_(100_%)
- **B-IB-0878 «Barranco Loma de Güerga» tramo=— fichas={"dc": ["21041"], "ib": ["barrancos:huesca:loma_guega"], "oc": ["90d05a43-7f17-46d2-b6c0-94a1dc7a34a7"]} + B-OC-0030 «Loma de Guega» tramo=— fichas={"dc": ["21041"], "oc": ["f5cc0b84-c9c7-403e-96b3-4d3ab14c9ddb"]}** → dudoso. Compartidas: dc:21041. Distintas en: oc. Razón: v7:_FICHAS_DISTINTAS_EN_OC:_no_se_fusiona;_posible_duplicado,_tramo_o_variante:_DUDOSO
- **B-IB-1491 «Saltu el Caleyu y la Hoz de Miñances» tramo=— fichas={"dc": ["22239"], "ib": ["barrancos:asturias:caleyu"], "oc": ["d506d942-148e-4dcb-abd7-0b98c1f04095"]} + B-OC-0108 «Caleyu» tramo=— fichas={"dc": ["22239"], "oc": ["12b83f64-f48e-4647-83a2-adcf5efe6519"]}** → dudoso. Compartidas: dc:22239. Distintas en: oc. Razón: v7:_FICHAS_DISTINTAS_EN_OC:_no_se_fusiona;_posible_duplicado,_tramo_o_variante:_DUDOSO
- **B-IB-0340 «Barranco del río Xallas» tramo=— fichas={"dc": ["21645"], "ib": ["barrancos:acoruna:xallas"], "oc": ["1657869e-5ef1-4d27-adde-0e950660380c"]} + B-IB-1130 «Barranco Olimpo Vertical del Xallas» tramo=— fichas={"dc": ["21645"], "ib": ["barrancos:acoruna:vertical_xallas"], "oc": ["efab9a1a-15fb-46f3-b5bb-f40672b2fc10"]}** → dudoso. Compartidas: dc:21645. Distintas en: ib, oc. Razón: v7:_FICHAS_DISTINTAS_EN_IB+OC:_no_se_fusiona;_posible_duplicado,_tramo_o_variante:_DUDOSO
- **B-IB-1047 «Barranc del Bessó» tramo=— fichas={"ib": ["barrancos:alicante:besso"], "oc": ["568a7e9f-6745-4b42-9a89-931f22abfeca", "c6fabbcb-18ed-4f08-aa3f-7ac90b96966e"]} + B-IB-1048 «Barranc del Bessó (afluente)» tramo=['afluente'] fichas={"ib": ["barrancos:alicante:besso"]}** → distinto. Compartidas: ib:barrancos:alicante:besso. Distintas en: ninguna. Razón: tramos_distintos_(superior/inferior…)_=_barrancos_distintos

## Todos los grupos (164) — decisión antes (v6) y después (v7)

| Grupo | Compartidas | Distintas en | v6 | v7 |
|---|---|---|---|---|
| B-IB-0146 + B-FC-0012 | oc:dff65959-7f6b-4732-ae95-0c5c715582ec | — | fusionar | fusionar |
| B-IB-0392 + B-DC-0082 | dc:22208 | — | fusionar | fusionar |
| B-IB-0692 + B-OC-0048 | dc:21195 | — | fusionar | fusionar |
| B-IB-0724 + B-OC-0002 | oc:2c6bdcb1-92ee-4cc7-8738-740e73f18b31 | — | fusionar | fusionar |
| B-IB-0760 + B-DC-0077 | dc:21089 | — | fusionar | fusionar |
| B-IB-1704 + B-OC-0114 | dc:22192 | — | fusionar | fusionar |
| B-IB-0796 + B-OC-0029 | — | oc | distinto | distinto |
| B-IB-0590 + B-IB-1271 | — | dc, ib | distinto | distinto |
| B-IB-0982 + B-OC-0164 | — | — | dudoso | dudoso |
| B-IB-2019 + B-IB-2037 | — | ib, oc | dudoso | dudoso |
| B-IB-1428 + B-IB-1429 | — | ib, oc | distinto | distinto |
| B-IB-0609 + B-IB-1703 | — | ib, oc | dudoso | dudoso |
| B-IB-0878 + B-OC-0030 | dc:21041 | oc | fusionar | dudoso |
| B-IB-0273 + B-OC-0003 | — | — | dudoso | dudoso |
| B-IB-0885 + B-ARC-0008 | — | — | dudoso | dudoso |
| B-IB-0419 + B-IB-0639 | — | ib, oc | dudoso | dudoso |
| B-IB-1357 + B-OC-0338 | — | — | dudoso | dudoso |
| B-IB-0637 + B-IB-0638 | ib:barrancos:castellon:fou | oc | dudoso | dudoso |
| B-IB-0402 + B-OC-0024 | — | — | distinto | distinto |
| B-IB-1517 + B-IB-1518 | — | ib, oc | distinto | distinto |
| B-IB-0064 + B-DC-0031 | dc:2961 | oc | dudoso | dudoso |
| B-IB-0472 + B-OC-0340 | — | — | dudoso | dudoso |
| B-IB-0796 + B-IB-0797 | — | ib, oc | distinto | distinto |
| B-IB-1692 + B-OC-0311 | — | oc | dudoso | dudoso |
| B-IB-0231 + B-IB-0233 | — | dc, ib, oc | distinto | distinto |
| B-OC-0068 + B-OC-0197 | — | oc | dudoso | dudoso |
| B-IB-0580 + B-IB-0605 | — | ib, oc | distinto | distinto |
| B-IB-0751 + B-IB-0799 | — | ib | dudoso | dudoso |
| B-IB-0779 + B-IB-1409 | — | ib | distinto | distinto |
| B-IB-1952 + B-OC-0157 | — | oc | dudoso | dudoso |
| B-IB-0400 + B-OC-0024 | — | oc | distinto | distinto |
| B-IB-0793 + B-IB-0794 | — | dc, ib | distinto | distinto |
| B-IB-0290 + B-IB-1570 | — | ib | distinto | distinto |
| B-IB-0925 + B-IB-0926 | — | dc, ib | distinto | distinto |
| B-IB-1154 + B-OC-0189 | — | — | dudoso | dudoso |
| B-IB-1030 + B-IB-1635 | oc:446cf0cd-71c5-402d-951d-a129999ee498 | ib | distinto | distinto |
| B-IB-1049 + B-OC-0283 | — | — | dudoso | dudoso |
| B-IB-1125 + B-OC-0361 | — | — | dudoso | dudoso |
| B-IB-0853 + B-OC-0399 | — | — | dudoso | dudoso |
| B-IB-0896 + B-IB-0898 | — | ib, oc | distinto | distinto |
| B-IB-0445 + B-OC-0079 | dc:21002 | — | distinto | distinto |
| B-IB-0060 + B-IB-0905 | — | dc, ib, oc | dudoso | dudoso |
| B-IB-1707 + B-OC-0104 | — | — | dudoso | dudoso |
| B-OC-0410 + B-OC-0411 | — | oc | distinto | distinto |
| B-IB-0867 + B-IB-0870 | — | dc, ib, oc | dudoso | dudoso |
| B-IB-0431 + B-IB-0690 | — | dc, ib | distinto | distinto |
| B-IB-1250 + B-IB-1264 | — | ib, oc | dudoso | dudoso |
| B-IB-1337 + B-OC-0422 | — | — | dudoso | dudoso |
| B-IB-1211 + B-OC-0272 | — | oc | dudoso | dudoso |
| B-IB-0737 + B-IB-1567 | — | ib | distinto | distinto |
| B-DC-0109 + B-DC-0110 | — | dc | distinto | distinto |
| B-IB-1124 + B-OC-0369 | — | — | dudoso | dudoso |
| B-IB-1265 + B-IB-1281 | — | ib | distinto | distinto |
| B-IB-0774 + B-OC-0190 | — | — | dudoso | dudoso |
| B-IB-0797 + B-OC-0029 | — | oc | distinto | distinto |
| B-IB-0868 + B-IB-0869 | — | ib | distinto | distinto |
| B-IB-1866 + B-IB-1867 | — | dc, ib, oc | distinto | distinto |
| B-IB-0258 + B-OC-0220 | — | — | dudoso | dudoso |
| B-IB-0357 + B-IB-0706 | dc:2957 | ib, oc | dudoso | dudoso |
| B-IB-0468 + B-IB-0695 | ib:barrancos:cantabria:corvera | — | distinto | distinto |
| B-IB-0064 + B-IB-0792 | — | ib | —(grupo nuevo) | distinto |
| B-IB-1147 + B-DC-0007 | — | dc | distinto | distinto |
| B-DC-0107 + B-DC-0123 | — | dc | dudoso | dudoso |
| B-IB-0676 + B-OC-0427 | oc:b2c27b09-e7ae-4e8f-bdb1-086e14316d64 | — | dudoso | dudoso |
| B-OC-0255 + B-OC-0264 | — | oc | dudoso | dudoso |
| B-IB-0033 + B-DC-0036 | — | dc, oc | distinto | distinto |
| B-IB-0969 + B-OC-0208 | — | — | dudoso | dudoso |
| B-OC-0325 + B-ARC-0001 | — | — | dudoso | dudoso |
| B-IB-0745 + B-OC-0021 | dc:21571 | — | distinto | distinto |
| B-DES-0050 + B-DES-0110 | — | — | dudoso | dudoso |
| B-IB-1496 + B-OC-0357 | — | — | dudoso | dudoso |
| B-IB-0068 + B-IB-1399 | — | ib | distinto | distinto |
| B-IB-1506 + B-OC-0363 | — | — | dudoso | dudoso |
| B-IB-1020 + B-OC-0162 | — | — | dudoso | dudoso |
| B-IB-1598 + B-DC-0085 | dc:22542 | — | distinto | distinto |
| B-IB-1874 + B-IB-1875 | — | ib, oc | distinto | distinto |
| B-DC-0105 + B-DC-0136 | — | dc | distinto | distinto |
| B-IB-0512 + B-OC-0367 | — | — | dudoso | dudoso |
| B-IB-0958 + B-OC-0201 | — | — | dudoso | dudoso |
| B-IB-0063 + B-IB-0804 | — | dc, ib, oc | distinto | distinto |
| B-IB-1522 + B-IB-1688 | — | ib, oc | distinto | distinto |
| B-IB-1693 + B-OC-0383 | — | — | dudoso | dudoso |
| B-IB-0650 + B-DC-0084 | — | — | dudoso | dudoso |
| B-IB-0084 + B-OC-0347 | — | — | dudoso | dudoso |
| B-IB-0502 + B-OC-0227 | — | — | distinto | distinto |
| B-IB-0416 + B-OC-0028 | — | oc | distinto | distinto |
| B-IB-0730 + B-DES-0047 | — | — | dudoso | dudoso |
| B-IB-0400 + B-IB-0402 | — | dc, ib | distinto | distinto |
| B-IB-0029 + B-OC-0292 | — | oc | dudoso | dudoso |
| B-IB-0275 + B-IB-0277 | — | ib | dudoso | distinto |
| B-FC-0009 + B-FC-0010 | — | — | distinto | distinto |
| B-IB-0482 + B-OC-0171 | — | oc | distinto | distinto |
| B-IB-1047 + B-IB-1048 | ib:barrancos:alicante:besso | — | fusionar | distinto |
| B-IB-1290 + B-OC-0315 | — | oc | dudoso | dudoso |
| B-OC-0226 + B-OC-0246 | — | oc | distinto | distinto |
| B-IB-1363 + B-OC-0388 | — | — | dudoso | dudoso |
| B-IB-0005 + B-IB-0805 | — | dc, ib, oc | distinto | distinto |
| B-IB-0396 + B-DC-0052 | — | dc | distinto | distinto |
| B-IB-0059 + B-IB-0905 | — | dc, ib, oc | dudoso | dudoso |
| B-IB-0987 + B-OC-0182 | — | — | dudoso | dudoso |
| B-OC-0034 + B-OSMR-006 | — | — | dudoso | dudoso |
| B-IB-0188 + B-IB-0189 | — | dc, ib | distinto | distinto |
| B-OC-0409 + B-OC-0411 | — | oc | distinto | distinto |
| B-IB-1771 + B-IB-1772 | — | ib | distinto | distinto |
| B-IB-0898 + B-ARC-0010 | — | — | distinto | distinto |
| B-DC-0108 + B-DC-0110 | — | dc | distinto | distinto |
| B-IB-1248 + B-IB-1701 | — | ib | dudoso | dudoso |
| B-IB-1466 + B-IB-1468 | — | ib, oc | distinto | distinto |
| B-IB-0651 + B-IB-1389 | — | ib, oc | distinto | distinto |
| B-IB-1546 + B-OC-0368 | — | — | dudoso | dudoso |
| B-IB-0746 + B-OC-0021 | dc:21572 | oc | distinto | distinto |
| B-IB-0585 + B-OSMC-0002 | — | — | distinto | distinto |
| B-IB-1404 + B-OC-0342 | — | — | dudoso | dudoso |
| B-IB-0896 + B-ARC-0010 | — | — | distinto | distinto |
| B-IB-0937 + B-IB-2002 | — | ib, oc | dudoso | dudoso |
| B-IB-0279 + B-IB-0714 | — | ib, oc | distinto | distinto |
| B-IB-0749 + B-OC-0428 | oc:fed1ac9b-3d93-4941-b5b0-4238735ad29c | — | distinto | distinto |
| B-IB-0652 + B-IB-1484 | — | ib | distinto | distinto |
| B-IB-0722 + B-IB-0723 | — | ib, oc | distinto | distinto |
| B-IB-0435 + B-IB-1956 | — | ib, oc | dudoso | dudoso |
| B-DC-0113 + B-DC-0114 | — | dc | distinto | distinto |
| B-IB-1861 + B-IB-1862 | — | ib, oc | distinto | distinto |
| B-IB-0426 + B-IB-0593 | — | ib | distinto | distinto |
| B-IB-1832 + B-OC-0334 | — | — | dudoso | dudoso |
| B-DC-0017 + B-OC-0292 | — | oc | distinto | distinto |
| B-IB-0462 + B-IB-0480 | — | ib | distinto | distinto |
| B-OC-0408 + B-OC-0411 | — | oc | distinto | distinto |
| B-IB-0693 + B-OC-0071 | — | — | dudoso | dudoso |
| B-DC-0111 + B-DC-0112 | — | dc | distinto | distinto |
| B-IB-0893 + B-ARC-0002 | — | — | dudoso | dudoso |
| B-IB-1766 + B-IB-1777 | — | ib, oc | dudoso | dudoso |
| B-IB-0439 + B-OC-0046 | — | — | dudoso | dudoso |
| B-IB-0326 + B-IB-1237 | dc:2992 | ib, oc | dudoso | dudoso |
| B-OC-0054 + B-OC-0140 | — | oc | dudoso | dudoso |
| B-IB-0531 + B-OC-0253 | dc:24005 | oc | dudoso | dudoso |
| B-IB-0943 + B-IB-0944 | — | ib, oc | dudoso | dudoso |
| B-IB-1491 + B-OC-0108 | dc:22239 | oc | fusionar | dudoso |
| B-DC-0108 + B-DC-0109 | — | dc | distinto | distinto |
| B-IB-1447 + B-OC-0241 | — | oc | dudoso | dudoso |
| B-IB-1755 + B-OC-0010 | — | — | dudoso | dudoso |
| B-FC-0031 + B-FC-0034 | — | — | distinto | distinto |
| B-IB-0194 + B-IB-0199 | — | dc, ib | distinto | distinto |
| B-IB-1534 + B-OC-0370 | — | — | dudoso | dudoso |
| B-IB-0142 + B-IB-0143 | — | ib | distinto | distinto |
| B-IB-0999 + B-OC-0266 | — | — | dudoso | dudoso |
| B-OC-0214 + B-OC-0230 | — | oc | distinto | distinto |
| B-IB-0029 + B-DC-0017 | oc:ba5450fd-4056-407b-9fa0-dc3c291fdc17 | dc | distinto | distinto |
| B-IB-0173 + B-IB-1649 | — | ib, oc | distinto | distinto |
| B-IB-1407 + B-OC-0335 | — | — | dudoso | dudoso |
| B-IB-0036 + B-OC-0280 | — | oc | distinto | distinto |
| B-IB-0328 + B-IB-0715 | — | dc, ib, oc | distinto | distinto |
| B-IB-0889 + B-OC-0009 | dc:2807 | oc | dudoso | dudoso |
| B-IB-0340 + B-IB-1130 | dc:21645 | ib, oc | fusionar | dudoso |
| B-IB-1802 + B-OC-0102 | — | oc | dudoso | dudoso |
| B-IB-1424 + B-IB-1425 | — | ib, oc | distinto | distinto |
| B-OC-0043 + B-OC-0044 | — | oc | distinto | distinto |
| B-IB-1354 + B-IB-1355 | — | ib, oc | dudoso | dudoso |
| B-IB-1949 + B-IB-1950 | — | ib, oc | distinto | distinto |
| B-DES-0036 + B-DES-0038 | — | — | distinto | distinto |
| B-IB-0352 + B-IB-1142 | — | ib | distinto | distinto |
| B-IB-0080 + B-OC-0354 | — | — | dudoso | dudoso |
| B-IB-0369 + B-IB-0370 | — | ib, oc | distinto | distinto |
| B-IB-0880 + B-OC-0019 | dc:2812 | — | dudoso | dudoso |
| B-IB-0745 + B-OC-0049 | — | — | distinto | distinto |

## Cambian respecto a v6 (6)

- B-IB-0878 + B-OC-0030: fusionar → dudoso
- B-IB-0064 + B-IB-0792: —(grupo nuevo) → distinto
- B-IB-0275 + B-IB-0277: dudoso → distinto
- B-IB-1047 + B-IB-1048: fusionar → distinto
- B-IB-1491 + B-OC-0108: fusionar → dudoso
- B-IB-0340 + B-IB-1130: fusionar → dudoso
