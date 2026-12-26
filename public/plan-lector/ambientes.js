// Un ambiente por cada dos cursos: de infantil (1.º y 2.º de primaria) a elegante (3.º y 4.º de la ESO). Lo usan escuela.js, objetos.js y carteles.js.
export const nivelDe=k=>({p1:0,p2:0,p3:1,p4:1,p5:2,p6:2,s1:3,s2:3,s3:4,s4:4,b1:4,b2:4})[k]??2;
const CORCHO=['#d9a566','#b97f42','#edc28a','#9c6632','#e3b071'],HAYA=['#ecc992','#d9ac6c2e','#fff0cf2e','#c993522a','#b67f4030'],RED='"Fredoka","Trebuchet MS",sans-serif';
// madera: fondo, tres vetas y motas · fondos: el segundo es el de las recomendaciones · rotulo: fondo, letra y filete
export const AMBIENTES=[
 {tit:RED,peso:700,cielo:'#d9f1ff',tierra:'#e6d3b8',luz:[2,2.1,'#fff6e6'],madera:['#f7e0b6','#e6c48a2e','#fff8e22e','#dcb0702a','#d0a06430'],canto:'#fffdf8',
  fondos:['#a5def6','#ffe39a','#ffc0cf','#c0e9b0','#d9c8f7','#ffd6ae'],dibujo:'nubes',lap:['#ffd24d','#ff8fa3','#66c5ef','#7fd38a','#b79af0','#ffab66'],poste:'cera',remate:'pompones',
  suelo:['#f5dfbb','#efd4a9','#f9e7c9','#eccfa0'],junta:'#c79b6470',pared:'#ffeaf1',corcho:CORCHO,marco:'#fffdf6',
  rotulo:{mural:['#ffb3c0','#5a1f2e','#fff'],reco:['#ffd24d','#4a2f00','#fff0bd'],clase:['#2b80b3','#fff','#d5efff']},
  carteles:[['abc','cuento'],['granja','cumple'],['carnaval','huerto'],['libro','normas']]},
 {tit:RED,peso:600,cielo:'#c9ecd6',tierra:'#c9b79a',luz:[1.9,2.1,'#fff3dc'],madera:['#f0cf98','#d9ac6c2e','#fff0cf2e','#c993522a','#b67f4030'],canto:'#fffaf0',
  fondos:['#46bfc8','#ffd34f','#ff9b6b','#86d06a','#f29cc6','#86aef0'],dibujo:'picos',lap:['#43b25d','#f58233','#1f9aa8','#ffc527','#d9549a','#3f74d1'],poste:'lapiz',remate:'banderines',
  suelo:['#e6be8c','#dfb580','#ecca9b','#dab078'],junta:'#8a5c2f80',pared:'#ddf2c6',corcho:CORCHO,marco:'#fffdf6',
  rotulo:{mural:['#d9541f','#fff','#ffdccb'],reco:['#ffd034','#4a2f00','#fff0bd'],clase:['#177a6e','#fff','#c9f1ea']},
  carteles:[['dinos','libro'],['huerto','club'],['carnaval','ajedrez'],['normas','teatro']]},
 {tit:RED,peso:600,cielo:'#bfe3ee',tierra:'#c9b79a',luz:[1.9,2.1,'#fff3dc'],madera:HAYA,canto:'#fffaf0',
  fondos:['#58b9dd','#ffcf4a','#f58a78','#7ccb7f','#b49be3','#ffac5c'],dibujo:'puntos',lap:['#ffc527','#ef5a4b','#2f9edb','#43b25d','#8b63cf','#f58233'],poste:'lapiz',remate:'banderines',
  suelo:['#e0b985','#d8ae78','#e7c493','#d3a76f'],junta:'#8a5c2f80',pared:'#bfe6d8',corcho:CORCHO,marco:'#fffdf6',
  rotulo:{mural:['#ef5a4b','#fff','#ffd9d3'],reco:['#ffc527','#4a2f00','#fff0bd'],clase:['#1f6fb2','#fff','#cfeaff']},
  carteles:[['viaje','libro'],['club','teatro'],['normas','ajedrez'],['carnaval','huerto']]},
 {tit:'"Nunito",Candara,sans-serif',peso:800,cielo:'#cdd9dd',tierra:'#a8987f',luz:[1.7,2.2,'#fff1dc'],madera:['#c3a27a','#a583592e','#dcc3a02e','#8f6c452a','#7d5c3830'],canto:'#f1ede4',
  fondos:['#6c9aa6','#dcae58','#b5746a','#869d7d','#877da0','#c0966a'],dibujo:'rayas',lap:['#d9a64a','#b5533f','#3d7286','#5f8563','#6c6290','#c07a42'],poste:'regla',remate:'bombillas',
  suelo:['#b99468','#ad875b','#c4a076','#a37d52'],junta:'#5c3f2580',pared:'#dbe3e1',corcho:['#c79a62','#a97640','#dbb482','#8d5f33','#d0a26a'],marco:'#f7f4ec',
  rotulo:{mural:['#a94a37','#fff','#f0cdc3'],reco:['#d9a64a','#2e2208','#f6e3b8'],clase:['#234b5a','#fff','#b7d3dc']},
  carteles:[['intercambio','ciencia'],['musica','club2'],['ajedrez','debate'],['poesia','teatro2']]},
 {tit:'"Literata",Georgia,serif',peso:600,cielo:'#3a291e',tierra:'#6b5038',luz:[1.75,2.7,'#ffe3b8'],madera:['#7d5435','#5a38202e','#a4754c38','#4a2c1830','#3d241430'],canto:'#4a2f1f',
  fondos:['#3d6153','#74363f','#3a5270','#5d4c72','#566641','#755a3b'],dibujo:'liso',lap:['#b8893b','#7a2e3a','#2c4a63','#3f5d47','#54406b','#9a5a33'],poste:'columna',remate:'moldura',
  suelo:['#6b452b','#5f3c25','#764e32','#573620'],junta:'#25150b90',pared:'#35564a',corcho:['#2a463b','#22392f','#35564a','#1d3129','#3b5f52'],marco:'#2e1d12',
  rotulo:{mural:['#74303b','#f8e9c8','#c9a05a'],reco:['#c39a4e','#2a1808','#f3dfae'],clase:['#20392f','#f5e6c3','#c9a05a']},
  carteles:[['poesia','roma'],['teatro2','musica'],['debate','ciencia'],['club2','ajedrez']]}];
