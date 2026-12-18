# Dedup de barrancos v8 (2026-12-18) — Bessó y su afluente: cada ficha de OpenCanyon con su fila
Rama dedup-barrancos-v8 sobre v7 a7288175. Solo PRUEBAS; main no se toca. Corrige lo que Dot rechazó a las 11:17 (el GPS de la ficha principal del Bessó era el del afluente).

## 1. Qué pasaba
`opencanyon_puntos.py` toma como ficha de origen PRINCIPAL la primera ficha del enlace con puntos. En B-IB-1047 era 568a7e9f («Bessos (Tributary) / Afluente»), así que el inicio y el parking oficiales de la ficha del Bessó eran los del afluente.

## 2. Tabla (id, ficha de origen principal antes/después, título en la fuente, botón GPS y destino)
| id | ficha principal antes | ficha principal después | título de esa ficha (según el encargo) | botón GPS «inicio» antes → después |
|---|---|---|---|---|
| B-IB-1047 Barranc del Bessó | 568a7e9f | **c6fabbcb** | «Bessó» | 38.44398,-0.71836 (afluente) → **38.4469,-0.7205** |
| B-IB-1048 Barranc del Bessó (afluente) | (ninguna; sin enlace OC) | **568a7e9f** | «Bessos (Tributary) / Afluente» | (sin botón de fuente) → **38.44398,-0.71836** + parking 38.42838,-0.71591 de SU ficha |

Detalle: el pin de B-IB-1047 pasa a 38.4469,-0.7205 (el de su ficha); el de B-IB-1048 se conserva (Infobarrancos, 38.4394,-0.7197). El parking 38.428382,-0.715908 que tenía B-IB-1047 es el de la ficha del afluente: se conserva (no se quita nada) pero rotulado «del AFLUENTE; SIN COMPROBAR para este tramo» con su fuente; B-IB-1048 recibe el mismo parking como suyo. NO se decide qué coordenada es la buena en el terreno.

## 3. Resto de filas restauradas o combinadas en v5–v7 con más de una ficha de una misma fuente
De las 8 de v7 (Bessó/afluente, Xallas/Olimpo, Loma de Güerga/B-OC-0030, Caleyu/B-OC-0108), las 6 de v6 (Cañada del Royo, Goteras, Angostura, Palos Blancos, Chorreones Inferior, Zalama…) y las 6 fusiones conservadas (Cañada del Royo, Hillette, Cot, Teixeira, Arraouges, Poleos), solo tienen DOS fichas de OpenCanyon en la fila: **Bessó (corregido)** y **Cañada del Royo B-IB-0146** (1d8493bc principal, inicio 40.40167,-2.21694; dff65959 inicio 40.4298,-2.1883 ya rotulado «zona alternativa» desde v6; no cambia). Xallas, Olimpo, Loma, Caleyu, Chorreones y Chorreones Inferior tienen UNA ficha cada una: sin riesgo de herencia. Los títulos de OpenCanyon de esas fichas NO se han podido leer (el hook del PC bloquea opencanyon.org), por eso no se reasigna nada más.

## 4. Otras 94 filas del mapa con más de una ficha de OpenCanyon (informativo, NO tocado)
Fuera del alcance de v8 (no son filas restauradas/combinadas). Comprobación de cercanía (ficha principal frente a la otra respecto al pin de la fila): en 30 la ficha principal NO es la más cercana al pin; no prueba error (muchas son tramos Sup+Inf), pero conviene que Dot o Rafael lo miren con los títulos a la vista:

- B-IB-0008 Mascún Superior: principal 4adec061; distancias al pin (m) [('4adec061', 1472), ('da6e2456', 152)]
- B-IB-0031 Barranco de Palomeras del Flumen: principal e2039964; distancias al pin (m) [('e2039964', 437), ('388e76fb', 307)]
- B-IB-0033 Cañón de la Peonera Inferior: principal c86844e5; distancias al pin (m) [('c86844e5', 2939), ('0bd48a7e', 1032)]
- B-IB-0045 Garganta de Aguas Limpias: principal ee07e1f4; distancias al pin (m) [('ee07e1f4', 1364), ('8865084e', 1254)]
- B-IB-0055 Garganta de Escuaín: principal 7f138f2b; distancias al pin (m) [('7f138f2b', 568), ('ecb03961', 312)]
- B-IB-0067 Garganta de Irués: principal cc7964f8; distancias al pin (m) [('cc7964f8', 1940), ('9e97752d', 1071)]
- B-IB-0262 Ravin de la Sourde: principal 3fe6f45a; distancias al pin (m) [('3fe6f45a', 169), ('2b7eed3e', 151)]
- B-IB-0397 Barranco del Caldarés: principal e0de87b5; distancias al pin (m) [('e0de87b5', 511), ('b5aa6a54', 196)]
- B-IB-0462 Yera 2: principal 3de7e009; distancias al pin (m) [('3de7e009', 2614), ('c9404e57', 0)]
- B-IB-0482 Barranco de Malmarrui Sup e Inf: principal 2160f2a1; distancias al pin (m) [('2160f2a1', 231), ('aa0ec1fb', 0)]
- B-IB-0559 Barranco Riera de Mas Claver: principal 5f1767a5; distancias al pin (m) [('5f1767a5', 602), ('398a8e52', 5)]
- B-IB-0676 Gorges de Galamus: principal 4845f100; distancias al pin (m) [('4845f100', 691), ('b2c27b09', 168)]
- B-IB-0690 Barrancou des Tourettes Inf: principal c7b8e2c9; distancias al pin (m) [('c7b8e2c9', 462), ('88d49174', 4)]
- B-IB-0705 Arrec du Gourzy: principal 1b3feff6; distancias al pin (m) [('1b3feff6', 282), ('e4708925', 25)]
- B-IB-0739 Barranco de Pena Amarela Sup e Inf: principal 49bd4d60; distancias al pin (m) [('49bd4d60', 1904), ('ce9136b0', 264)]
- B-IB-0779 Barranco de Trigás: principal 9a578c7c; distancias al pin (m) [('9a578c7c', 97), ('32d134ce', 63)]
- B-IB-0826 Barranco del Infierno: principal d9ba11fe; distancias al pin (m) [('d9ba11fe', 3279), ('e18d6059', 4)]
- B-IB-0865 Barranco de San Chinés: principal a2ce967d; distancias al pin (m) [('a2ce967d', 247), ('6b86b662', 199)]
- B-IB-0965 Salt y Canal del Mas de Lluvia: principal eb4afbbf; distancias al pin (m) [('eb4afbbf', 102), ('10a31311', 98), ('bd613bf2', 1)]
- B-IB-1021 Barranco del Río Fraile: principal faeef542; distancias al pin (m) [('faeef542', 10), ('0e0a1985', 0)]
- B-IB-1091 Falla del Moraig: principal e2e50a1b; distancias al pin (m) [('e2e50a1b', 607), ('6c138b1e', 44)]
- B-IB-1101 Barranco del Bolbo Negro: principal 03078ea8; distancias al pin (m) [('03078ea8', 5169), ('b584226f', 499)]
- B-IB-1207 Canal de la Aruna Chala: principal 3e48987d; distancias al pin (m) [('3e48987d', 379), ('3e7ef482', 35)]
- B-IB-1484 Barranco del Calera Inferior: principal 482136be; distancias al pin (m) [('482136be', 420), ('7b2db4f2', 40)]
- B-IB-1494 Estrechos de Crispín: principal 1f5486fd; distancias al pin (m) [('1f5486fd', 1123), ('e1231783', 809)]
- B-IB-1644 Foz de Séu Espina y Sorbeyu: principal 21d5871e; distancias al pin (m) [('21d5871e', 233), ('5b46f7ab', 98)]
- B-IB-1670 Barranco de Dílar: principal 02caac04; distancias al pin (m) [('02caac04', 705), ('8d68915b', 362)]
- B-IB-1767 Barranco de Las Vigas: principal ccba657c; distancias al pin (m) [('ccba657c', 1377), ('35e30966', 1291)]
- B-IB-1774 Barranco de Los Porqueros: principal 0bd8fcb7; distancias al pin (m) [('0bd8fcb7', 267), ('4882ae93', 263)]
- B-IB-2030 Torrente Comellar d En Corso: principal 91901257; distancias al pin (m) [('91901257', 1672), ('63bc9a04', 1647)]
