// Sección «Plan Premium» de la entrada, con el dossier y el recorrido guiado.
const PDF='dossier-plan-centro.pdf',CORREO='contactojuglar@gmail.com';
const mini=(k,t)=>`<img src="premium/${k}.webp" alt="${t}" width="560" height="443" loading="lazy">`;
const ico=d=>`<svg class="pi" viewBox="0 0 32 32" aria-hidden="true">${d}</svg>`;
const SI='<svg class="pv" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>',NO='<span class="pn" aria-hidden="true">–</span>';
const FILAS=[
  ['Bibliotecas','Una, la de un solo curso','Doce, una por curso','#b4472e'],
  ['Tablón de anuncios','Con carteles impersonales','Con el logotipo de tu centro','#8a5a00'],
  ['Títulos de las estanterías','Fijos','Los redactas tú (editables)','#3f6b3a'],
  ['Estadísticas e informe en PDF',NO+'No incluido','De todas las etapas y cursos (listas para adjuntar a la memoria anual del centro)','#1f6068'],
  ['Modo Pantalla TV',NO+'No incluido','Para proyectar en el hall o la biblioteca','#34508a'],
  ['Póster anuario',NO+'No incluido','Uno para cada curso','#7a3b66']];
const VENTAJAS=[
  ['cuadro','Cuadro de mando del Plan Lector','Consulta en tiempo real cuánto y qué se lee en cada curso.<br>Además, con un clic podrás descargar un informe completo en PDF, listo para la Memoria Anual y el Consejo Escolar.','<path d="M4 27h24M8 23v-7M14 23V9M20 23v-10M26 23V5"/>'],
  ['estantes','Estanterías editables','Los profes pueden editar los títulos de cada estantería y cambiarlos cuando quieran. Ejemplos:','<path d="M4 8h24v7H4zM8 19v8M13 19v8M18 19l3 8M4 27h24"/>'],
  ['diez','Una biblioteca virtual para cada curso','Cada septiembre estrenan escenario y avatares nuevos.','<path d="M4 28V11l12-7 12 7v17M4 28h24M10 28v-8h5v8M20 15v.01M20 21h3"/>'],
  ['marca','Modo Pantalla TV','Con el Modo Pantalla TV, podrás proyectar tus bibliotecas virtuales en el hall o en la biblioteca del colegio.','<rect x="3" y="6" width="26" height="17" rx="2.5"/><path d="M11 28h10M16 23v5M9 19h14M11 19v-8M15 19v-6M19 19l-1-8"/>'],
  ['poster','Póster anuario','Cierra el año escolar con un póster de todo lo que ha leído cada curso, listo para imprimir y colgar.','<path d="M7 3h18v26H7zM11 8h10M11 13h4v5h-4zM18 13h3v5h-3zM11 23h10"/>']];
// Gráficos de ejemplo: datos de Raulo; cada tono es de la paleta de la sección y va siempre con su rótulo
const LEIDOS=[['1.º de Primaria',120,'#b4472e',1],['2.º de Primaria',145,'#d99a2b'],['3.º de Primaria',160,'#34508a',1],['4.º de Primaria',180,'#8aa83f'],['5.º de Primaria',150,'#8a3a72',1],['6.º de Primaria',175,'#2a9fb8'],['1.º de la ESO',130,'#96600a',1],['2.º de la ESO',115,'#e0906a'],['3.º de la ESO',95,'#256f33',1],['4.º de la ESO',110,'#c47fae'],['1.º de Bachillerato',90,'#4a4a8f',1],['2.º de Bachillerato',85,'#b9a05a']];
const TOTAL=LEIDOS.reduce((a,l)=>a+l[1],0),miles=n=>String(n).replace(/(\d)(\d{3})$/,'$1.$2'),pct=n=>(n/TOTAL*100).toFixed(1).replace('.',',')+' %';
const barras=`<figure class="pfig"><figcaption><small>Plan Lector Colegio Montalbán</small><b>Libros leídos por curso</b><em>Total: ${miles(TOTAL)} libros leídos</em></figcaption><ul>${LEIDOS.map(([t,n,c])=>`<li title="${t}: ${n} libros (${pct(n)})"><span>${t}</span><i style="--v:${n/180};--c:${c}"></i><b>${n}<u> libros</u></b></li>`).join('')}</ul></figure>`;
// Series más leídas en 2.º (datos de Raulo): nombre partido en líneas, lecturas, y posición del rótulo respecto al centro
const SERIES=[['Policán',15,108,-168],['El Capitán|Calzoncillos',12,192,-18],['Isadora Moon',11,134,148],['Anna Kadabra',10,-2,198,'middle'],['Geronimo|Stilton',9,-132,146],['Superpatata',8,-188,40],['Bat Pat',6,-186,-50],['Las Princesas|Rebeldes',5,-166,-122],['Otros títulos',5,-102,-174],['Sapo y Sepo',4,-40,-214]];
const circulo=(()=>{let a=0;const X=320,Y=235,tot=SERIES.reduce((q,l)=>q+l[1],0),p=(r,g)=>[X+r*Math.sin(g),Y-r*Math.cos(g)].map(v=>v.toFixed(1)).join(' '),nom=t=>t.replace('|',' ');
  const g=SERIES.map(([t,n,dx,dy,an],k)=>{const c=LEIDOS[k][2],i=a,f=a+=n/tot*2*Math.PI,m=(i+f)/2,[cx,cy]=p(122,m).split(' '),lx=X+dx;
    return`<g><title>${nom(t)}: ${n} lecturas</title><path d="M${p(62,i)}L${p(172,i)}A172 172 0 0 1 ${p(172,f)}L${p(62,f)}A62 62 0 0 0 ${p(62,i)}Z" fill="${c}"/><text class="in" x="${cx}" y="${+cy+8}" fill="${LEIDOS[k][3]?'#fff':'#2c1810'}">${n}</text><g class="fu"><path d="M${p(175,m)}L${p(185,m)}" stroke="${c}"/><text y="${Y+dy}" text-anchor="${an||(dx>0?'start':'end')}">${t.split('|').map((l,j)=>`<tspan x="${lx}" dy="${j?19:0}">${l}</tspan>`).join('')}<tspan class="n" x="${lx}" dy="19">${n} lecturas</tspan></text></g></g>`}).join('');
  return`<figure class="pfig pcirc"><figcaption><small>Plan Lector Colegio Montalbán</small><b>Reparto de las lecturas en 2.º Primaria</b></figcaption><div><svg viewBox="12 2 616 460" role="img" aria-label="Reparto de las lecturas en 2.º de Primaria. ${SERIES.map(([t,n])=>`${nom(t)}: ${n}`).join('; ')}">${g}<text class="to" x="${X}" y="${Y+1}">2.º Primaria</text><text class="tl" x="${X}" y="${Y+22}">Lecturas</text></svg></div><ul class="pley" aria-hidden="true">${SERIES.map(([t,n],k)=>`<li><i style="background:${LEIDOS[k][2]}"></i>${nom(t)}<b>${n}</b></li>`).join('')}</ul></figure>`})();
const cuadro=`<div class="pgraf">${barras}${circulo}</div><small class="pej">Datos de ejemplo.</small>`;
const rotulos='<ul class="protulos"><li>Lecturas obligatorias del trimestre en 2.º ESO</li><li>Novedades en la biblioteca</li><li>Recomendaciones para las vacaciones de verano</li></ul>';

const hall='<img class="pposter" src="premium/escaparate-6.webp" alt="Entrada de un colegio con una pantalla que muestra la biblioteca virtual de 6.º de Primaria, un castillo medieval" width="1400" height="1050" loading="lazy">';
const poster='<img class="pposter" src="premium/poster-5b.webp" alt="Un grupo de niños sonríe en clase con un póster titulado «Lo que hemos leído en 5.º Primaria», con la biblioteca virtual llena de libros" width="1400" height="1050" loading="lazy">';
const escenas=`<ul class="pesc">${[['p1','1.º Primaria','Bosque y selva'],['p2','2.º Primaria','Fondo del mar'],['p3','3.º Primaria','Barco pirata'],['p4','4.º Primaria','Cocina de campo'],['p5','5.º Primaria','Nave espacial'],['p6','6.º Primaria','Castillo medieval'],['s1','1.º ESO','Nueva York'],['s2','2.º ESO','Videoclub de los 80'],['s3','3.º ESO','Orient Express'],['s4','4.º ESO','Calles de Tokio'],['b1','1.º Bach.','Café literario de París'],['b2','2.º Bach.','Biblioteca y observatorio']].map(([k,t,n])=>`<li>${mini(k,n)}<span>${t}</span></li>`).join('')}</ul>`;

export const cinta='<button class="pcinta" type="button" data-a="premium"><span><b>Plan Premium para todo el centro</b><small>Doce bibliotecas por 99 € al año</small></span><i>Ver el plan</i></button>';
export const seccion=`<section class="prem" id="premium" aria-labelledby="ptit"><div class="ptoldo" aria-hidden="true"></div><div class="pcaja">
  <div class="pcabe"><h2 id="ptit" tabindex="-1">Plan Premium <span>(99 €/año para TODO el centro)</span></h2>
    <p>Empieza gratis con tu clase. Si te funciona, llévalo a todo el colegio: sale a menos de 9 € al año por curso.</p></div>
  <table class="ptabla"><caption>Comparativa entre el Plan gratis y el Plan Premium</caption>
    <thead><tr><td></td>
      <th scope="col" class="g"><b>Plan gratis</b>${mini('p5','Biblioteca de 5.º de Primaria, ambientada en una nave espacial')}<span class="pque">Plan lector para un único curso (por ejemplo, para 5.º de Primaria).</span><span class="pprecio">0 €</span></th>
      <th scope="col" class="c"><em>Recomendado para colegios y AFAs</em><b>Plan Premium</b><span class="pfotos">${mini('p1','Bosque, 1.º de Primaria')}${mini('p3','Barco pirata, 3.º de Primaria')}${mini('p6','Castillo medieval, 6.º de Primaria')}${mini('s2','Videoclub de los 80, 2.º de ESO')}${mini('b1','Café literario de París, 1.º de Bachillerato')}</span><span class="pque">Doce planes lectores para todos los cursos (desde 1.º de Primaria hasta 2.º de Bachillerato).</span><span class="pprecio">99 € <small>al año, para todo el centro</small></span></th></tr></thead>
    <tbody>${FILAS.map(([a,g,c,k])=>`<tr style="--k:${k}"><th scope="row">${a}</th><td class="g"><span>${g}</span></td><td class="c"><span>${SI}<b>${c}</b></span></td></tr>`).join('')}</tbody></table>
  <h3 class="psub">Qué gana tu centro</h3>
  <div class="pventajas">${VENTAJAS.map(([k,t,p,d])=>`<article class="v-${k}"><div>${ico(d)}<h4>${t}</h4><p>${p}</p></div>${k==='cuadro'?cuadro:({marca:hall,estantes:rotulos,poster,diez:escenas})[k]||''}</article>`).join('')}</div>
  <div class="pcierre"><div><h3>¿Lo decide el equipo directivo o la AMPA?</h3><p>Te damos el dossier y un mensaje ya escrito para que solo tengas que reenviarlo.</p></div>
    <div class="pbot"><button class="pb1" type="button" data-a="dossier">Solicitar dossier para profesorado&nbsp;/&nbsp;AMPA</button><button class="pb2" type="button" data-a="tour">Ver videotutorial de la web</button></div></div>
  <p class="paviso">Estamos preparando el Plan Premium: todavía no se puede contratar y algunas funciones están en desarrollo. Hoy puedes probar la demostración de los doce cursos.</p>
</div></section>`;

// Dossier: se elige para quién es y se descarga; no se pide ningún dato
const WEB='https://bookata.es/plan-lector';
const PARA={
  profe:['Profesorado','Para el claustro',`Hola a todos:\n\nHe encontrado una web para el plan lector: cada curso tiene su propia biblioteca virtual, donde el alumnado añade los libros que lee y los recomienda a su clase. Se puede probar una demostración sin registrarse: ${WEB}\n\nOs adjunto el dossier. ¿Lo vemos en la próxima reunión?`],
  dire:['Equipo directivo','Para dirección',`Hola:\n\nTe propongo valorar Bookata - Plan Lector para el centro. Son doce bibliotecas virtuales, de 1.º de Primaria a 2.º de Bachillerato, por 99 € al año en total. El plan incluirá un informe en PDF para la Memoria Anual y el Consejo Escolar.\n\nTe adjunto el dossier. La demostración está aquí: ${WEB}`],
  ampa:['AMPA / AFA','Para las familias',`Hola:\n\nQueremos animar a leer a todo el alumnado con Bookata - Plan Lector: una biblioteca virtual para cada curso del centro. Cuesta 99 € al año para todo el colegio, no por alumno. ¿Podría la asociación valorar financiarlo?\n\nOs adjunto el dossier. La demostración está aquí: ${WEB}`]};
let quien='profe';
const TOUR=[['t1','Elige un curso','Cada curso tiene su biblioteca, con un escenario distinto. Pruébalos todos desde la entrada.'],
  ['t2','Recorre la biblioteca','Al principio están las recomendaciones de los profes. Después, lo que va leyendo la clase.'],
  ['t3','Busca el libro que has leído','Contesta unas preguntas sobre él y lo añades a la estantería de tu clase.'],
  ['t4','Valóralo','Una nota, un personaje y una frase para elegir. Sin nombres y sin escribir nada.'],
  ['t5','Revisa como profe','Te avisamos de los libros para más edad y puedes quitar los que quieras.']];
let paso=0,reloj=null;

export const acciones=({abre,toast,dlg})=>{
  const calma=matchMedia('(prefers-reduced-motion:reduce)').matches,para=()=>{clearInterval(reloj);reloj=null};
  dlg.addEventListener('close',para);
  const mensaje=()=>{dlg.querySelector('#pmsg').value=PARA[quien][2];dlg.querySelector('#pmail').href=`mailto:?subject=${encodeURIComponent('Bookata - Plan Lector para el centro')}&body=${encodeURIComponent(PARA[quien][2])}`};
  dlg.addEventListener('change',e=>{if(e.target.name==='pquien'){quien=e.target.value;mensaje()}});
  const pinta=()=>{const [k,t,d]=TOUR[paso];dlg.querySelector('#ptour').innerHTML=`<img src="premium/${k}.webp" alt="" width="1200" height="750"><div class="ptxt"><b>${paso+1}. ${t}</b><p>${d}</p></div>`;
    dlg.querySelectorAll('.ppuntos button').forEach((b,i)=>b.toggleAttribute('aria-current',i===paso));const p=dlg.querySelector('#pplay');p.textContent=reloj?'Pausar':'Reproducir'};
  const anda=()=>{para();reloj=setInterval(()=>{if(!dlg.open)return para();paso=(paso+1)%TOUR.length;if(!paso)para();pinta()},6000)};
  return{
    premium:()=>{const s=document.getElementById('premium');s.scrollIntoView({behavior:calma?'auto':'smooth'});s.querySelector('h2').focus({preventScroll:true})},
    dossier:()=>{para();abre(`<div class="pdlg"><h2>Dossier para tu centro</h2><p>Dos páginas con el precio, la comparativa y las ventajas. No te pedimos ningún dato.</p>
      <fieldset class="pquien"><legend class="lab">¿A quién se lo vas a enviar?</legend><div>${Object.entries(PARA).map(([k,[t,s]])=>`<label><input type="radio" name="pquien" value="${k}"${k===quien?' checked':''}><b>${t}</b><small>${s}</small></label>`).join('')}</div></fieldset>
      <a class="btn pdesc" href="${PDF}" download="Dossier Bookata Plan Premium.pdf">Descargar el dossier en PDF</a>
      <label class="lab" for="pmsg">Mensaje para acompañarlo</label><textarea class="field" id="pmsg" rows="8"></textarea>
      <div class="acts"><button class="sec" type="button" data-a="copiamsg">Copiar mensaje</button><a class="sec penl" id="pmail">Abrir en mi correo</a></div>
      <p class="ayuda" style="margin:18px 0 0">¿Tienes dudas? Escríbenos a <a href="mailto:${CORREO}">${CORREO}</a></p></div>`);mensaje()},
    copiamsg:async()=>{const t=dlg.querySelector('#pmsg');try{await navigator.clipboard.writeText(t.value);toast('Mensaje copiado.')}catch{t.select();toast('Pulsa Ctrl + C para copiarlo.')}},
    tour:()=>{paso=0;abre(`<div class="pdlg ptourd"><h2>Así funciona, en cinco pasos</h2><div id="ptour" aria-live="polite"></div>
      <div class="pmandos"><button class="btn" type="button" data-a="tourplay" id="pplay"></button><div class="ppuntos">${TOUR.map(([,t],i)=>`<button type="button" data-a="tourir" data-i="${i}" aria-label="Paso ${i+1}: ${t}"></button>`).join('')}</div><button class="sec" type="button" data-a="toursig">Siguiente</button></div></div>`);if(!calma)anda();pinta()},
    tourplay:()=>{reloj?para():anda();pinta()},tourir:d=>{para();paso=+d.i;pinta()},toursig:()=>{para();paso=(paso+1)%TOUR.length;pinta()}}};
