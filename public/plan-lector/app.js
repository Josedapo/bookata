// Plan Lector - Bookatas. Prototipo: todo se guarda en este navegador y no se envía nada de lo que escriben los niños.
import {CATALOGO,plano,enCatalogo,edadSerie,propuestas} from './libros.js?v=4';
import {busca as buscaLibros,detalla,apto,urlPortada} from './buscador.js?v=1';
import {preguntas,supera} from './verifica.js?v=1';
import {TONOS,frasesDe,tonoDe,esFrase} from './frases.js?v=1';
import {ejemplo} from './ejemplo.js?v=6';
import {personajesDe,nombrePj,caraPj} from './personajes.js?v=1';
import {nivelDe,escenarioDe} from './escenarios.js?v=3';
import {crearEscena} from './escena.js?v=7';
import {seccion,acciones} from './premium.js?v=21';
import {presenta} from './presenta.js?v=8';
import {escuela} from './escuela.js?v=15';

const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=n=>String(n).replace('.',','),CABE=15;
const CURSOS=[1,2,3,4,5,6].map(n=>({k:'p'+n,t:`${n}.º de primaria`,c:`${n}.º`,e:n+5})).concat([1,2,3,4].map(n=>({k:'s'+n,t:`${n}.º de la ESO`,c:`${n}.º ESO`,e:n+11})),[1,2].map(n=>({k:'b'+n,t:`${n}.º de Bachillerato`,c:`${n}.º Bach.`,e:n+15})));

// Datos
let st;try{st=JSON.parse(localStorage.bookatasClase)}catch{}
st??={clases:[]};
// Las clases de ejemplo de la versión anterior tenían textos libres: se vuelven a crear
st.clases=st.clases.filter(c=>!c.ejemplo||c.v===2);for(const c of st.clases)for(const r of c.resp){delete r.qs;if(!esFrase(r.op))r.op=''}
const keep=()=>{try{localStorage.bookatasClase=JSON.stringify(st)}catch{toast('No se ha podido guardar en este navegador.')}};
let ses=null;try{ses=JSON.parse(sessionStorage.bookatasClase)}catch{}
const C=()=>st.clases.find(c=>c.id===ses?.clase),es=r=>ses?.rol===r;
const curso=c=>CURSOS.find(x=>x.k===c.curso),nomClase=c=>`${curso(c).c} ${c.grupo}`.trim();
// Nadie se identifica: cada ficha la firma el personaje que se eligió para ella
const cursoEscolar=()=>{const d=new Date(),y=d.getFullYear()-(d.getMonth()<7?1:0);return`${y}/${String(y+1).slice(2)}`};
const azar=n=>[...crypto.getRandomValues(new Uint32Array(n))].map(x=>x%10).join('');
const igual=s=>plano(s).replace(/ /g,'').toUpperCase();
const base=c=>{const p=plano(c.cole).split(' ').filter(w=>!/^(colegio|escuela|instituto|ceip|cp|ies|cpr|cra|ceipso|publico|concertado|de|del|la|el|los|las|y)$/.test(w));return(p.join('').slice(0,12)||'COLE').toUpperCase()+'-'+c.curso[1]+({s:'ESO',b:'BACH'}[c.curso[0]]||'')};
const nuevoCodigo=(c,pre='')=>{let k;do k=`${base(c)}-${pre}${azar(pre?8:3)}`;while(busca(k));return k};
// Enlace de muestra: todavía no abre nada, hace falta la base de datos
const enlaceDe=c=>`www.bookata.es/plan-lector/${c.codigo.replace(/-/g,'').toLowerCase()}`;
const mensaje=c=>['Hola, familias:',`En ${curso(c).t.replace('primaria','Primaria')} hemos creado nuestra propia biblioteca virtual, donde iremos reuniendo todos los libros que leamos durante el curso.`,
  'Os paso el enlace y el código para que vuestros hijos e hijas puedan entrar, añadir los libros que vayan leyendo y descubrir qué recomiendan sus compañeros y compañeras.',
  `Enlace directo: ${enlaceDe(c)}\nCódigo: ${c.codigo}`,'No hace falta registrarse ni dar ningún dato personal: cada alumno/a firma con un personaje, nunca con su nombre.','Para cualquier duda, estoy a vuestra disposición.','Un saludo'];
const busca=k=>{k=igual(k);if(!k)return null;for(const c of st.clases){if(igual(c.codigo||'')===k)return{clase:c.id,rol:'alumno'};if(igual(c.profe||'')===k)return{clase:c.id,rol:'profe'}}return null};

const HUECOS=[0,1,2,3,5,6,7,9,10,11,4,8,12,13,14]; // las recomendaciones no llegan llenas: quedan sitios libres repartidos
const creaClase=d=>{
  const c={id:'k'+Date.now().toString(36)+azar(4),anio:cursoEscolar(),...d,fichas:{},reco:Array(CABE*2).fill(null),libros:[],resp:[]};
  st.clases.push(c);c.codigo=nuevoCodigo(c);c.profe=nuevoCodigo(c,'PROFE-');
  propuestas(c.min).forEach((id,i)=>{const b=CATALOGO.find(x=>x.id===id);ficha(c,b);c.reco[(i%2)*CABE+HUECOS[i>>1]]=id});return c};
const ficha=(c,b)=>{const f=c.fichas[b.id];if(!f)return c.fichas[b.id]=fichaDe(b);for(const [k,v] of Object.entries(fichaDe(b)))if((f[k]==null||f[k]===''||Array.isArray(f[k])&&!f[k].length)&&v!=null)f[k]=v;return f};
const fichaDe=b=>({id:b.id,title:b.title,author:b.author||'',cover:b.cover||null,edad:b.edad??null,isbn:b.isbn||'',cats:(b.cats||[]).slice(0,40),autores:b.autores||[],paginas:b.paginas||null,sinopsis:(b.sinopsis||'').slice(0,1500),fecha:b.fecha||''});
// Un mismo libro llega con distintas ediciones: se reconoce por el catálogo o por título y autoría
const canon=b=>{const k=enCatalogo(b);if(k)return k;const f=Object.values(C().fichas).find(f=>f.id===b.id||plano(f.title)===plano(b.title)&&(!b.author||!f.author||plano(f.author)===plano(b.author)));if(f)return f;const e=b.edad?null:edadSerie(b);return e?{...b,edad:e}:b};

const enReco=id=>C().reco.includes(id),libro=id=>C().libros.find(l=>l.id===id);
const publico=id=>enReco(id)||libro(id)?.estado==='ok';
const voces=id=>C().resp.filter(r=>r.libro===id&&(publico(id)||es('profe')));
const media=id=>{const v=voces(id);return v.length?Math.round(v.reduce((a,r)=>a+r.nota,0)/v.length*10)/10:null};
const opina=id=>voces(id).filter(r=>r.op),lectores=n=>n===1?'1 lector':`${n} lectores`;
// Esperan al profe los libros para más edad que la clase; los de edad desconocida ya se ven, pero se le avisa
const avisosLibros=()=>C().libros.filter(l=>(l.estado==='pend'||l.estado==='ok'&&l.rev)&&!enReco(l.id)),nAvisos=()=>avisosLibros().length;
const motivo=f=>f.edad?`Recomendado a partir de ${f.edad} años`:'No sabemos para qué edad es';

// Piezas de pantalla
const TINT=['#c23a31','#1b629e','#24743f','#7046b5','#b2560e','#b02f69'];
const cover=b=>{const t=`style="background:${TINT[[...b.title].reduce((a,c)=>a+c.charCodeAt(0),0)%6]}"`,m=`<span class="cover made" ${t}>${esc(b.title)}</span>`;const u=urlPortada(b.cover);return u?`<img class="cover" ${t} src="${esc(u)}" alt="" data-t="${esc(b.title)}">`:m};
// Si una portada no llega, se dibuja
document.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&i.dataset.t)i.outerHTML=cover({title:i.dataset.t})},true);
const dlg=$('dlg'),abre=h=>{dlg.innerHTML=h+'<button class="cerrar" type="button" data-a="cerrar" aria-label="Cerrar">×</button>';if(!dlg.open)dlg.showModal();dlg.querySelector('.cerrar').focus({preventScroll:true});dlg.scrollTop=0};
let tt;const toast=s=>{clearTimeout(tt);$('toast').textContent=s;if(dlg.open)dlg.append($('toast'));else document.body.append($('toast'));tt=setTimeout(()=>$('toast').textContent='',5000)};
const cab=(b,extra='')=>`<div class="cab">${cover(b)}<div><h2>${esc(b.title)}</h2><p>${esc(b.author||'Autoría sin indicar')}</p>${extra}</div></div>`;

// Hasta el lanzamiento, el público solo ve la entrada. Se abre con el enlace privado #acceso=… (aquí solo está su huella) y en el ordenador de trabajo.
// Es una cortina para las visitas, no una protección: no hay datos detrás. En local, ?publico enseña lo que ve el público.
const HUELLA='a89df654ce36395268abf6cd08ca014fea78235146846d1bd5bab72df44435bb';
const ABIERTO=await(async()=>{
  const local=['localhost','127.0.0.1'].includes(location.hostname),k=new URLSearchParams(location.hash.slice(1)).get('acceso');
  if(k)history.replaceState(null,'',location.pathname+location.search);
  if(local&&!k)return!new URLSearchParams(location.search).has('publico');
  let guardada='';try{guardada=localStorage.bookatasAcceso||''}catch{}
  const c=k||guardada;if(!c||!crypto.subtle)return false;
  const x=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(c)))].map(b=>b.toString(16).padStart(2,'0')).join('');
  if(x!==HUELLA)return false;try{localStorage.bookatasAcceso=c}catch{}return true})();

// Entrada
let ejCurso='p5';const SALAS=[['Primaria',[['p1','1.º','Bosque y selva','#5fae4a'],['p2','2.º','Fondo del mar','#25a5c8'],['p3','3.º','Barco pirata','#8a5a2c'],['p4','4.º','Cocina de campo','#c8443a'],['p5','5.º','Nave espacial','#2b3f8a'],['p6','6.º','Castillo medieval','#8f1f2c']]],['ESO',[['s1','1.º ESO','Nueva York','#f6b81c'],['s2','2.º ESO','Videoclub de los 80','#ff2fb0'],['s3','3.º ESO','Orient Express','#6e1d2b'],['s4','4.º ESO','Calles de Tokio','#c22a26']]],['Bachillerato',[['b1','1.º Bach.','Café de París','#23495f'],['b2','2.º Bach.','Biblioteca y observatorio','#b98a34']]]];
const entrada=(v='inicio')=>{
  $('panel').hidden=true;const e=$('entrada');e.hidden=false;e.scrollTop=0;
  const volver='<button class="quiet" type="button" data-a="inicio">Volver al principio</button>';
  e.innerHTML=`<div class="centro">${v==='inicio'?`
    <div class="titular"><img class="libro" src="bookata-libro.png" alt=""><div><h1><img src="bookata-letras.png" alt="Bookata"><span><i>-</i> Plan Lector</span></h1><p>Para colegios e institutos</p></div></div>
    <div class="puertas"><button class="puerta p" type="button" data-a="${ABIERTO?'soyprofe':'pronto'}"><b>¿Eres profe?</b><span>Crea la biblioteca de tu curso</span></button>
    <button class="puerta a" type="button" data-a="${ABIERTO?'soyalumno':'pronto'}"><b>¿Eres alumno o alumna?</b><span>Entra con la contraseña de tu curso</span></button></div>
    ${ABIERTO?`${presenta}<div class="ej"><p>Es una demostración. Elige un curso y entra en una clase inventada:</p>${SALAS.map(([g,l])=>`<fieldset class="salas s${l.length}"><legend>${g}</legend>${l.map(([k,t,n,c])=>`<label style="--c:${c}"><input type="radio" name="sala" value="${k}"${k===ejCurso?' checked':''}><b>${t}</b><small>${n}</small></label>`).join('')}</fieldset>`).join('')}<button class="sec" type="button" data-a="ej" data-r="profe">Como profe</button><button class="sec" type="button" data-a="ej" data-r="alumno">Como alumno</button></div><p class="abookata">Lo que pruebes se queda en tu navegador. No escribas datos reales de alumnos.</p>`:''}<p class="abookata"><a href="/">Volver a Bookata</a></p>`
  :v==='alumno'?`<form class="hoja" id="fcod"><h2>Escribe la contraseña de la biblioteca de tu curso</h2><p>Te la tiene que pasar tu profe.</p><label class="lab" for="cod">Contraseña</label><input class="field codigo" id="cod" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Ej.: MONTALBAN-5-189"><p class="err" role="alert"></p><div class="acts"><button class="btn">Entrar</button>${volver}</div></form>`
  :v==='profe'?`<div class="hoja"><button class="btn" type="button" data-a="crear">Crear la biblioteca virtual de mi curso</button><hr><form id="fcod"><label class="lab" for="cod">¿Ya la has creado? Escribe tu código de profe</label><input class="field codigo" id="cod" autocomplete="off" spellcheck="false"><p class="err" role="alert"></p><div class="acts"><button class="btn">Entrar</button>${volver}</div></form></div>`
  :`<form class="hoja" id="fclase"><h2>Crea la biblioteca de tu curso</h2><p>Con estos datos preparamos las recomendaciones y la contraseña para tu alumnado.</p>
    <label class="lab" for="ncole">Nombre del cole o instituto</label><input class="field" id="ncole" maxlength="60" placeholder="Colegio Montalbán" required>
    <div class="dos"><div><label class="lab" for="ncurso">Curso</label><select class="field" id="ncurso">${CURSOS.map(c=>`<option value="${c.k}"${c.k==='p5'?' selected':''}>${c.t}</option>`).join('')}</select></div><div><label class="lab" for="ngrupo">Grupo</label><input class="field" id="ngrupo" maxlength="3" value="A"></div>
    <div><label class="lab" for="nmin">Edad de los más pequeños</label><input class="field" id="nmin" type="number" min="5" max="18" value="10" required></div><div><label class="lab" for="nmax">Edad de los mayores</label><input class="field" id="nmax" type="number" min="5" max="18" value="11" required></div></div>
    <span class="ayuda">Si un libro es para más edad que la de los más pequeños, te avisaremos antes de enseñarlo a la clase.</span>
    <p class="err" role="alert"></p><div class="acts"><button class="btn">Crear la biblioteca</button>${volver}</div></form>`}</div>${v==='inicio'&&ABIERTO?seccion:''}`;
  e.querySelector('#cod,#ncole')?.focus()};

document.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target,err=t=>f.querySelector('.err').textContent=t;
  if(f.id==='fcod'){const s=busca($('cod').value);if(!s)return err(f.querySelector('[placeholder]')?'No encontramos esa contraseña. Revísala letra por letra.':'No encontramos ese código. Revísalo letra por letra.');return entra(s)}
  if(f.id==='fclase'){
    const cole=$('ncole').value.trim(),min=+$('nmin').value,max=+$('nmax').value;
    if(!cole)return err('Escribe el nombre del centro.');if(min>max)return err('Revisa las edades: la primera debe ser la menor.');
    const c=creaClase({cole,curso:$('ncurso').value,grupo:$('ngrupo').value.trim().toUpperCase(),min,max});keep();return entra({clase:c.id,rol:'profe'},'codigos')}
  if(f.id==='fmano'){const t=$('mt').value.trim(),a=$('ma').value.trim();if(!t||!a)return err('Escribe el título y quién lo ha escrito.');return elige({id:'m'+Date.now(),title:t,author:a,cover:null})}
  if(f.id==='fvalora')return publica(f)});
document.addEventListener('change',e=>{if(e.target.id==='ncurso'){const c=CURSOS.find(x=>x.k===e.target.value);$('nmin').value=c.e;$('nmax').value=c.e+1}});

// Biblioteca
let sala=null,ambiente=null,tarda;
// Logo del centro en el tablón (versión premium). Las clases de ejemplo llevan uno de muestra.
const logoDe=c=>c.ejemplo?'logo-montalban.png':c.logo||'',salaDe=c=>escenarioDe(c.curso)+'|'+logoDe(c);
const estantes=()=>{
  const c=C(),b=id=>{const f=c.fichas[id],m=media(id),o=opina(id).at(-1);return{...f,rating:m,nube:o?`${o.per}|${num(m)} · ${lectores(voces(id).length)}|${o.op}`:'',pend:!publico(id)}};
  const suyos=c.libros.filter(l=>!enReco(l.id)&&l.estado==='ok').map(l=>b(l.id)),n=Math.max(3,Math.floor(suyos.length/CABE)+1);
  const d=[0,1].map(i=>({name:'Recomendaciones de los profes',reco:true,puestos:c.reco.slice(i*CABE,i*CABE+CABE).map(id=>id&&b(id))}));let m=0;d.push({name:'Tablón de anuncios',mural:m++});
  for(let i=0;i<n;i++){d.push({name:`Lecturas de ${nomClase(c).replace(/ /g,'\u00a0')} del curso ${c.anio}`,puestos:suyos.slice(i*CABE,i*CABE+CABE)});if(i%3===2)d.push({name:'Tablón de anuncios',mural:m++})}
  return d};
const techo=()=>$('cabe').offsetHeight+4;
const draw=()=>{const d=estantes();sala?.datos(d);$('lista').innerHTML=d.filter(x=>x.puestos).map(x=>`<h3>${esc(x.name)}</h3>${x.puestos.filter(Boolean).map(b=>`<button type="button" data-a="ver" data-id="${esc(b.id)}">${esc(b.title)}${b.rating?`, ${num(b.rating)}`:''}</button>`).join('')||'<p>Todavía vacía</p>'}`).join('');cabecera()};
const cabecera=()=>{const c=C(),n=es('profe')?nAvisos():0;$('tclase').textContent=`Biblioteca de ${nomClase(c)}`;$('tcole').textContent=c.cole;
  $('q').placeholder=es('profe')?'Busca un libro para recomendarlo':'¿Qué libro has leído?';
  $('yo').innerHTML=(es('profe')?`<button class="btn sol" type="button" data-a="panel">Mi clase${n?`<span class="globo" aria-label="${n} avisos">${n}</span>`:''}</button>`:'')+'<button class="sec" type="button" data-a="salir">Salir</button>'};
const entra=async(s,p)=>{
  ses=s;sessionStorage.bookatasClase=JSON.stringify(s);$('entrada').hidden=true;$('entrada').innerHTML='';$('q').value='';$('res').hidden=true;cabecera();if(p)panel(p);else $('panel').hidden=true;
  const nv=salaDe(C());document.body.dataset.nivel=nivelDe(C().curso);
  if(sala&&ambiente!==nv){sala.cierra();const n=$('sala').cloneNode(false);$('sala').replaceWith(n);sala=window.sala=null}
  if(!sala){
    $('espera').classList.remove('fin');await Promise.race([Promise.all(['600 40px Fredoka','700 40px Fredoka','500 40px Fredoka','800 40px Nunito','600 40px Literata','700 40px Literata','400 40px Righteous'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,4000))]).catch(()=>{});
    if(!C()||sala)return;ambiente=salaDe(C());
    try{sala??=window.sala=crearEscena($('sala'),{onLibro:b=>ver(b.id),onVista:l=>{$('todo').hidden=l},onLista:()=>$('espera').classList.add('fin'),onNota:nube},escuela(escenarioDe(C().curso),{logo:logoDe(C())}));clearTimeout(tarda);tarda=setTimeout(()=>$('espera').classList.add('fin'),2500)}
    catch(e){console.error(e);$('espera').textContent='Este dispositivo no puede mostrar la biblioteca en 3D.';return}}
  sala.margen(techo());draw();sala.lejos()};
const nube=(t,a,b)=>{const n=$('nube');n.classList.toggle('si',!!t);if(!t)return;if(n.dataset.t!==t){const [p,m,...o]=t.split('|');n.dataset.t=t;n.innerHTML=caraPj(p)+`<span><small>${esc(m)}</small>${esc(o.join('|'))}</span>`}
  const w=n.offsetWidth,h=n.offsetHeight,sube=a[1]+18-h-24>techo(),x=Math.max(16,Math.min(innerWidth-w-16,a[0]-w/2)),y=sube?a[1]-h-6:Math.min(innerHeight-h-90,(a[1]+b[1])/2+24);
  n.classList.toggle('abajo',!sube);n.style.setProperty('--p',Math.max(30,Math.min(w-30,a[0]-x))+'px');n.style.transform=`translate(${x}px,${y}px)`};
addEventListener('resize',()=>sala?.margen(techo()));
const salir=()=>{ses=null;delete document.body.dataset.nivel;sessionStorage.removeItem('bookatasClase');nube(null);dlg.close();$('toast').textContent='';entrada()};

// Buscador: mientras llegan Google Books y Open Library se enseñan los títulos del catálogo propio (en español y con edad)
let ctl=null,espera,found=[];
const estadoDe=b=>{const k=canon(b).id;return es('profe')?enReco(k)?'Ya recomendado':'Recomendar':publico(k)?'Valorar':'Añadir'};
const pinta=(l,pie)=>{const v=new Set();found=l.map(b=>canon(b)).filter(b=>{const k=plano(b.title+b.author);return!v.has(k)&&v.add(k)}).slice(0,15);$('res').hidden=false;
  $('res').innerHTML=found.map((b,i)=>`<button type="button" data-a="elige" data-i="${i}">${cover(b).replace('-L.jpg','-M.jpg')}<span><b>${esc(b.title)}</b><small>${esc(b.author||'Autoría sin indicar')}</small></span><i>${estadoDe(b)}</i></button>`).join('')+(pie==='busca'?'<p>Buscando más…</p>':`${found.length?'':`<p>${pie||'No lo encontramos. Prueba con el título completo.'}</p>`}${es('profe')?'<button type="button" data-a="mano" style="display:block"><b>¿No lo encuentras?</b><small>Escribe tú el título y el autor</small></button>':'<p>¿No lo encuentras? Pídele a tu profe que lo añada.</p>'}<p class="fuentes">Datos de libros: Google Books y Open Library.</p>`)};
const search=async q=>{ctl?.abort();const c=ctl=new AbortController(),k=plano(q),t=setTimeout(()=>c.abort('tarde'),14000);
  const l=[...CATALOGO,...Object.values(C().fichas).filter(f=>publico(f.id))].filter(b=>plano(b.title).includes(k)||plano(b.author).includes(k)).sort((a,b)=>plano(b.title).startsWith(k)-plano(a.title).startsWith(k)).slice(0,13);
  pinta(l,'busca');try{const o=await buscaLibros(q,c.signal,g=>{if(c===ctl)pinta([...l,...g],'busca')});if(c===ctl)pinta([...l,...o])}catch{if(c===ctl&&(!c.signal.aborted||c.signal.reason==='tarde'))pinta(l,'El buscador no responde ahora mismo.')}finally{clearTimeout(t)}};
$('q').oninput=()=>{clearTimeout(espera);const q=$('q').value.trim();if(q.length<3){ctl?.abort();ctl=null;$('res').hidden=true;return}espera=setTimeout(()=>search(q),500)};
const cierraRes=()=>{clearTimeout(espera);ctl?.abort();ctl=null;$('q').value='';$('res').hidden=true};
const elige=b0=>{const b=canon(b0);cierraRes();
  if(es('alumno'))return publico(b.id)?ver(b.id):lee(b);
  if(enReco(b.id))return ver(b.id);
  const c=C(),i=c.reco.indexOf(null);if(i<0){dlg.close();return toast('Las recomendaciones están completas: 30 de 30. Quita antes un libro.')}
  ficha(c,b);c.reco[i]=b.id;const l=libro(b.id);if(l)l.estado='ok';keep();dlg.close();draw();toast(`«${b.title}» ya está en las recomendaciones.${b.edad>c.min?` Ojo: es a partir de ${b.edad} años.`:''}`);sala.libro(b.id,i<CABE?0:1)};

// Ficha de un libro
const ver=id=>{
  const c=C(),b=c.fichas[id],m=media(id),v=voces(id),o=opina(id);nube(null);
  const linea=m?`<div class="media"><b>${num(m)}</b><span>${lectores(v.length)}</span></div>`:'<p>Todavía no tiene nota.</p>';
  abre(cab(b,linea)
   +(es('profe')?`<p class="info">${esc(motivo(b))}.</p>`:'')
   +(es('alumno')?`<div class="acts" style="margin-bottom:20px"><button class="btn" type="button" data-a="puntua" data-id="${esc(id)}">Lo he leído: valorarlo</button></div>`:'')
   +(o.length?`<h3>Opiniones</h3><ul class="voz">${o.map(x=>`<li>${caraPj(x.per)}<p>${esc(x.op)}<br><small>${esc(nombrePj(x.per))}, ${num(x.nota)}</small></p></li>`).join('')}</ul>`:'')
   +(es('profe')?`<div class="acts" style="margin-top:20px"><button class="quiet mal" type="button" data-a="quita" data-id="${esc(id)}">${enReco(id)?'Quitar de las recomendaciones':'Quitar de la biblioteca'}</button></div>`:''))};

// Añadir o valorar un libro: 1) preguntas de comprobación con respuesta cerrada, 2) nota, personaje y frase. Aquí no se escribe nada.
let act=null;
const cabSolo=b=>`<div class="cab chica">${cover(b)}<div><h2>${esc(b.title)}</h2></div></div>`;
const lee=async b0=>{
  const yo=act={b:b0,nota:null,per:'',op:'',tono:''};abre(cabSolo(b0)+'<p class="paso" role="status">Preparando las preguntas…</p>');
  const d=await detalla({...C().fichas[b0.id],...b0});if(act!==yo||!dlg.open)return;
  if(!apto(d)){act=null;dlg.close();return toast('Este libro no es para la biblioteca de clase. Elige otro.')}
  act.b=d;act.qs=preguntas(d,C().curso);if(!act.qs.length){act=null;return abre(cabSolo(d)+'<h3 class="preg">No podemos comprobar este libro</h3><p>No hemos encontrado sus datos. Busca otra edición o pídele a tu profe que lo añada.</p>')}
  act.i=act.bien=0;pregunta()};
const pregunta=()=>{const q=act.qs[act.i],n=act.qs.length;
  abre(cabSolo(act.b)+`<p class="paso">Demuestra que lo conoces · Pregunta ${act.i+1} de ${n}</p><div class="hechas" aria-hidden="true">${act.qs.map((_,i)=>`<i class="${i<=act.i?'si':''}"></i>`).join('')}</div><h3 class="preg">${esc(q.q)}</h3><div class="ops">${q.ops.map(([t],i)=>`<button type="button" data-a="contesta" data-i="${i}">${esc(t)}</button>`).join('')}</div>`)};
const contesta=i=>{const q=act?.qs?.[act.i];if(!q)return;act.bien+=q.ops[i]?.[1]?1:0;act.i++;if(act.i<act.qs.length)return pregunta();
  if(supera(act.bien,act.qs.length)){valora(true);return confeti()}
  const n=act.qs.length,yo=act;let s=10;act.i=0;
  abre(cabSolo(act.b)+`<h3 class="preg">Casi. Has acertado ${act.bien} de ${n}.</h3><p>Echa un vistazo al libro y vuelve a intentarlo.</p><div class="acts"><button class="btn" type="button" data-a="reintenta" id="rein" disabled></button></div>`);
  const pinta=()=>{const r=$('rein');if(act!==yo||!r)return clearInterval(t);r.disabled=s>0;r.textContent=s>0?`Podrás repetir en ${s} s`:'Intentarlo otra vez';if(s--<=0)clearInterval(t)},t=setInterval(pinta,1000);pinta()};
const confeti=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=document.createElement('div');c.className='confeti';c.setAttribute('aria-hidden','true');
  c.innerHTML=Array.from({length:46},(_,i)=>`<i style="left:${Math.random()*100}%;background:${TINT[i%6]};animation-delay:${(Math.random()*.5).toFixed(2)}s;--x:${Math.round(Math.random()*160-80)}px;--g:${Math.round(Math.random()*900)}deg"></i>`).join('');dlg.append(c);setTimeout(()=>c.remove(),3200)};

// Tarjeta de valoración
const valora=ok=>{const f=frasesDe(C().curso),nuevo=!publico(act.b.id);
  abre(cabSolo(act.b)+(ok?'<p class="bravo" role="status">¡Muy bien! Conoces el libro. Ahora, valóralo.</p>':'')+`<form id="fvalora">
   <fieldset class="bloque"><legend>1. Tu nota</legend><div class="puntos">${Array.from({length:10},(_,i)=>`<button type="button" data-a="pon" data-n="${i+1}" aria-pressed="false">${i+1}</button>`).join('')}</div>
    <div class="fina"><button type="button" data-a="afina" data-d="-1" aria-label="Bajar una décima" disabled>−</button><output id="nt" aria-live="polite">Toca un número</output><button type="button" data-a="afina" data-d="1" aria-label="Subir una décima" disabled>+</button></div></fieldset>
   <fieldset class="bloque caras"><legend>2. Tu personaje</legend><p>Firma por ti. No hace falta tu nombre.</p><div>${personajesDe(C().curso).map(([k,n])=>`<label><input type="radio" name="per" value="${k}">${caraPj(k)}<span>${esc(n)}</span></label>`).join('')}</div></fieldset>
   <fieldset class="bloque"><legend>3. Tu opinión</legend><div class="tonos">${TONOS.map(([k,t])=>`<button type="button" class="${k}" data-a="tono" data-t="${k}" aria-pressed="false">${t}</button>`).join('')}</div>${TONOS.map(([k])=>`<div class="frases" data-tono="${k}" hidden>${f[k].map(x=>`<label><input type="radio" name="fr" value="${esc(x)}"><span>${esc(x)}</span></label>`).join('')}</div>`).join('')}<p class="ayuda" id="eligetono" style="margin:10px 0 0">Elige primero cuánto te ha gustado.</p></fieldset>
   <div class="pie"><p class="err" role="alert"></p><button class="btn si">${nuevo?'Añadir a la biblioteca':'Publicar mi valoración'}</button></div></form>`)};
const ponNota=n=>{act.nota=Math.round(Math.min(10,Math.max(1,n))*10)/10;$('nt').textContent=num(act.nota);$('nt').className='ya';dlg.querySelectorAll('.puntos button').forEach(b=>{const v=+b.dataset.n;b.setAttribute('aria-pressed',v===Math.floor(act.nota));b.classList.toggle('hasta',v<=act.nota)});
  const [a,z]=dlg.querySelectorAll('.fina button');a.disabled=act.nota<=1;z.disabled=act.nota>=10;if(!act.op&&!act.mio)ponTono(tonoDe(act.nota))};
const ponTono=t=>{if(act.tono===t)return;act.tono=t;act.op='';$('eligetono').hidden=true;dlg.querySelectorAll('.tonos button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));dlg.querySelectorAll('.frases').forEach(d=>{d.hidden=d.dataset.tono!==t;d.querySelectorAll('input').forEach(i=>i.checked=false)})};
dlg.addEventListener('change',e=>{if(!act)return;if(e.target.name==='per')act.per=e.target.value;if(e.target.name==='fr')act.op=e.target.value;const p=dlg.querySelector('.err');if(p)p.textContent=''});
dlg.addEventListener('close',()=>{act=null});
const publica=f=>{
  const falta=!act.nota?['Elige tu nota.','.puntos']:!act.per?['Elige tu personaje.','.caras']:!esFrase(act.op)?['Elige una frase.','.tonos']:null;
  if(falta){f.querySelector('.err').textContent=falta[0];return f.querySelector(falta[1]).scrollIntoView({block:'center',behavior:'smooth'})}
  const c=C(),b=act.b,espera=b.edad>c.max;ficha(c,b);
  if(!publico(b.id)&&!libro(b.id))c.libros.push({id:b.id,estado:espera?'pend':'ok',rev:!b.edad});
  c.resp.push({id:'r'+Date.now()+azar(3),per:act.per,libro:b.id,nota:act.nota,op:act.op,f:Date.now()});
  keep();dlg.close();draw();const i=estantes().findIndex(d=>d.puestos?.some(x=>x?.id===b.id));if(i>=0)sala?.libro(b.id,i);
  toast(publico(b.id)?'¡Ya está en la biblioteca!':'Enviado. Es para lectores mayores: tu profe decidirá si se coloca.')};

// Panel del profe
let tab='avisos',duda=null;const abiertos=new Set();
document.addEventListener('toggle',e=>{const k=e.target.dataset?.libro;if(k)abiertos[e.target.open?'add':'delete'](k)},true);
const panel=t=>{tab=t||tab;const c=C(),p=$('panel');p.hidden=false;nube(null);
  const T={avisos:'Avisos',codigos:'Códigos',respuestas:'Lecturas',reco:'Recomendaciones',datos:'Datos'};
  const seg=(a,id,txt,q='¿Seguro? Pulsa otra vez')=>`<button class="quiet mal" type="button" data-a="${a}" data-id="${esc(id)}">${duda===a+id?q:txt}</button>`;
  const H={
   avisos:()=>{const l=avisosLibros();return`<h2>Libros por revisar</h2>${l.length?`<ul class="filas">${l.map(x=>{const b=c.fichas[x.id];return`<li>${cover(b)}<div class="t"><h3>${esc(b.title)}</h3><p>${esc(b.author)}</p><p>${esc(motivo(b))}. ${x.estado==='pend'?'La clase aún no lo puede ver':'La clase ya lo puede ver'}.</p></div><div class="acts"><button class="btn si" type="button" data-a="valida" data-id="${esc(x.id)}">Aprobar libro</button><button class="btn no" type="button" data-a="noval" data-id="${esc(x.id)}">Rechazar libro</button></div></li>`}).join('')}</ul>`:'<p class="vacio">No hay libros pendientes.</p>'}`},
   codigos:()=>`<h2>Códigos de ${esc(curso(c).c)}</h2><div class="claves"><div><h3>Contraseña de la biblioteca (para el alumnado)</h3><p>Copia este texto y envíaselo a tu alumnado (o a sus familias) para que puedan acceder a su biblioteca virtual.</p><div class="mensaje">${mensaje(c).map(p=>`<p>${esc(p).replace(/^(Enlace directo|Código): (.+)$/gm,"$1: <b>$2</b>").replace("\n","<br>")}</p>`).join('')}</div><div class="acts"><button class="quiet" type="button" data-a="copia" data-t="${esc(mensaje(c).join('\n\n'))}">Copiar texto</button>${seg('renueva',c.id,'Cambiar contraseña','El actual dejará de servir. Pulsa otra vez')}</div></div><div><h3>Tu código de profe</h3><p>Guárdalo y no lo compartas: sirve para volver a entrar aquí.</p><span class="clave">${c.profe}</span><div class="acts"><button class="quiet" type="button" data-a="copia" data-t="${c.profe}">Copiar</button></div></div></div>
     <button class="btn" type="button" data-a="imprime">Imprimir tarjetas con la contraseña</button>`,
   respuestas:()=>{const l=Object.values(c.fichas).map(b=>[b,c.resp.filter(r=>r.libro===b.id)]).filter(x=>x[1].length);return`<h2>Lecturas de la clase</h2><p>Si alguien se equivoca, borra su valoración y podrá hacerla de nuevo.</p>${l.map(([b,q])=>`<details${abiertos.has(b.id)?' open':''} data-libro="${esc(b.id)}"><summary>${esc(b.title)}: ${lectores(q.length)}</summary>${publico(b.id)?'':`<p>La clase no ve este libro. <button class="quiet" type="button" data-a="valida" data-id="${esc(b.id)}">Aprobar libro</button></p>`}${q.map(r=>`<div class="fichita">${caraPj(r.per)}<div><h3>${esc(nombrePj(r.per))}, ${num(r.nota)}</h3>${r.op?`<p>${esc(r.op)}</p>`:''}<div class="acts">${seg('borraficha',r.id,'Borrar valoración','¿Seguro? Pulsa otra vez')}</div></div></div>`).join('')}</details>`).join('')||'<p class="vacio">Todavía no hay ninguna.</p>'}`},
   reco:()=>`<h2>Recomendaciones de los profes</h2><p>${c.reco.filter(Boolean).length} de 30 libros. Para añadir uno, búscalo desde la biblioteca.</p><button class="btn" type="button" data-a="busca">Buscar un libro</button><ul class="filas">${c.reco.filter(Boolean).map(id=>{const b=c.fichas[id];return`<li>${cover(b)}<div class="t"><h3>${esc(b.title)}</h3><p>${esc(b.author)}</p><p>${esc(motivo(b))}</p></div>${seg('quita',id,'Quitar')}</li>`}).join('')}</ul>`,
   datos:()=>`<h2>${esc(nomClase(c))}, ${esc(c.cole)}</h2><p>${esc(curso(c).t)}, de ${c.min} a ${c.max} años. Curso ${c.anio}.</p><hr><h3>Eliminar la clase</h3><p>Se borran la biblioteca, los códigos y todas las valoraciones. No se puede deshacer.</p>${seg('elimina',c.id,'Eliminar esta clase','Se borrará todo. Pulsa otra vez para confirmar')}`};
  const n=nAvisos();p.innerHTML=`<div class="barra"><div><div class="logo"><img src="bookata-libro.png" alt=""><span><b>Mi clase</b><small>${esc(nomClase(c))}, ${esc(c.cole)}</small></span></div><button class="btn" type="button" data-a="biblio">Ir a la biblioteca</button><div class="tabs" role="tablist">${Object.entries(T).map(([k,t])=>`<button type="button" role="tab" aria-selected="${k===tab}" data-a="tab" data-t="${k}">${t}${k==='avisos'&&n?`<span class="globo">${n}</span>`:''}</button>`).join('')}</div></div></div><div class="centro">${H[tab]()}</div>`;p.querySelector('.tabs [aria-selected=true]').scrollIntoView({block:'nearest',inline:'nearest'})};
const refresca=()=>{keep();draw();if(!$('panel').hidden)panel()};
const segura=(a,id)=>{if(duda===a+id){duda=null;return true}duda=a+id;const y=$('panel').scrollTop;panel();$('panel').scrollTop=y;return false};

// Entrar en la clase inventada de un curso
const demo=(k0,rol)=>{const k=CURSOS.find(x=>x.k===k0);ejCurso=k0;let c=st.clases.find(c=>c.ejemplo&&c.curso===k.k);if(!c){c=creaClase({cole:(k.k[0]==='p'?'Colegio':'Instituto')+' Montalbán',curso:k.k,grupo:'A',min:k.e,max:k.e+1});c.ejemplo=true;c.v=2;ejemplo.llena(c,{personajes:personajesDe(k.k),ficha,CATALOGO,frases:frasesDe(k.k),tonoDe,nivel:nivelDe(k.k),bach:k.k[0]==='b'});keep()}if(!/-\d(ESO|BACH)?-\d{3}$/.test(c.codigo)||!/-\d(ESO|BACH)?-PROFE-/.test(c.profe)){c.codigo=nuevoCodigo(c);c.profe=nuevoCodigo(c,'PROFE-');keep()}entra({clase:c.id,rol})};

// Botones
const A={
  ...acciones({abre,toast,dlg}),
  pronto:()=>abre('<div class="cartel"><h2>Próximamente</h2><p>Estamos preparando esta parte de Bookata.</p><button class="btn" type="button" data-a="cerrar">Volver</button></div>'),
  inicio:()=>entrada(),soyprofe:()=>entrada('profe'),soyalumno:()=>entrada('alumno'),crear:()=>entrada('crear'),salir,
  ej:d=>demo(document.querySelector('[name=sala]:checked').value,d.r),
  izq:()=>sala?.mover(-1),der:()=>sala?.mover(1),mas:()=>sala?.acercar(.6),menos:()=>sala?.acercar(1.65),lejos:()=>sala?.lejos(),
  cerrar:()=>dlg.close(),ver:d=>ver(d.id),elige:d=>elige(found[d.i]),
  mano:()=>{const q=$('q').value.trim();cierraRes();abre(`<form id="fmano"><h2 style="margin:0 44px 16px 0">Escribe los datos del libro</h2><label class="lab" for="mt">Título</label><input class="field" id="mt" maxlength="90" value="${esc(q)}"><label class="lab" for="ma">Autor o autora</label><input class="field" id="ma" maxlength="60"><p class="err" role="alert"></p><button class="btn">Continuar</button></form>`)},
  puntua:d=>lee(C().fichas[d.id]),contesta:d=>contesta(+d.i),reintenta:()=>{act.qs=preguntas(act.b,C().curso);act.i=act.bien=0;pregunta()},
  pon:d=>ponNota(+d.n),afina:d=>ponNota(act.nota+d.d/10),tono:d=>{act.mio=1;ponTono(d.t)},
  panel:()=>{duda=null;panel('avisos')},biblio:()=>{$('panel').hidden=true;draw()},tab:d=>{duda=null;panel(d.t);$('panel').scrollTop=0},busca:()=>{$('panel').hidden=true;$('q').focus()},
  valida:d=>{const l=libro(d.id);l.estado='ok';delete l.rev;refresca();toast('Libro aprobado: toda la clase puede verlo.')},noval:d=>{libro(d.id).estado='no';refresca();toast('Libro rechazado: la clase no lo verá.')},
  copia:async d=>{try{await navigator.clipboard.writeText(d.t);toast('Copiado.')}catch{toast(`Cópialo a mano: ${d.t}`)}},
  renueva:d=>{if(segura('renueva',d.id)){C().codigo=nuevoCodigo(C());refresca();toast('Contraseña nueva creada. La anterior ya no sirve.')}},
  borraficha:d=>{if(!segura('borraficha',d.id))return;const c=C();c.resp=c.resp.filter(r=>r.id!==d.id);c.libros=c.libros.filter(l=>c.resp.some(r=>r.libro===l.id));const y=$('panel').scrollTop;refresca();$('panel').scrollTop=y;toast('Valoración borrada.')},
  quita:d=>{const c=C(),i=c.reco.indexOf(d.id),lo=c.resp.some(r=>r.libro===d.id);if(!dlg.open&&!segura('quita',d.id))return;
    if(i>=0){c.reco[i]=null;if(lo&&!libro(d.id))c.libros.push({id:d.id,estado:'ok'})}else if(libro(d.id))libro(d.id).estado='no';
    dlg.close();refresca();toast(i<0?'Retirado de la biblioteca de la clase.':lo?'Quitado. Como ya lo han leído, pasa a las lecturas de la clase.':'Quitado de las recomendaciones.')},
  elimina:d=>{if(!segura('elimina',d.id))return;st.clases=st.clases.filter(c=>c.id!==d.id);keep();salir()},
  imprime:()=>{const c=C();$('carnes').innerHTML=`<div><p>Biblioteca de ${esc(nomClase(c))}, ${esc(c.cole)}</p><b>Contraseña de la biblioteca</b><code>${c.codigo}</code></div>`.repeat(10);print()}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)return A[b.dataset.a]?.(b.dataset);if(!e.target.closest('.find'))$('res').hidden=true});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')$('res').hidden=true;
  if(!sala||dlg.open||!$('entrada').hidden||!$('panel').hidden||e.target.matches('input,textarea,select'))return;
  const f={ArrowLeft:A.izq,ArrowRight:A.der,ArrowUp:()=>sala.subir(1),ArrowDown:()=>sala.subir(-1),'+':A.mas,'-':A.menos,Escape:A.lejos}[e.key];if(f){e.preventDefault();f()}});
// Enlace directo a la biblioteca de un curso: ?curso=p5. Con una clase propia, ?clase=CÓDIGO
const enlace=new URLSearchParams(location.search),deClase=busca(enlace.get('clase')||''),deCurso=SALAS.flatMap(g=>g[1]).find(x=>x[0]===enlace.get('curso'));
!ABIERTO?entrada():deClase?.rol==='alumno'?entra(deClase):deCurso&&(!C()||C().curso!==deCurso[0])?demo(deCurso[0],'alumno'):C()?entra(ses):entrada();
