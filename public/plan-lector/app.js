// Plan Lector - Bookatas. Prototipo: todo se guarda en este navegador y no se envía nada de lo que escriben los niños.
import {CATALOGO,PREGUNTAS,plano,enCatalogo,propuestas} from './libros.js?v=1';
import {cargar,faltas,malsonante,datoPersonal,palabras,pule,deVerdad} from './texto.js?v=1';
import {ejemplo} from './ejemplo.js?v=3';
import {nivelDe} from './ambientes.js?v=1';
import {crearEscena} from './escena.js?v=6';
import {escuela} from './escuela.js?v=6';

const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=n=>String(n).replace('.',','),MIN=15,MAX=100,OPINION=20,CABE=15;
const CURSOS=[1,2,3,4,5,6].map(n=>({k:'p'+n,t:`${n}.º de primaria`,c:`${n}.º`,e:n+5})).concat([1,2,3,4].map(n=>({k:'s'+n,t:`${n}.º de la ESO`,c:`${n}.º ESO`,e:n+11})));

// Datos
let st;try{st=JSON.parse(localStorage.bookatas)}catch{}
st??={clases:[],borradores:{}};
const keep=()=>{try{localStorage.bookatas=JSON.stringify(st)}catch{toast('No se ha podido guardar en este navegador.')}};
let ses=null;try{ses=JSON.parse(sessionStorage.bookatas)}catch{}
const C=()=>st.clases.find(c=>c.id===ses?.clase),YO=()=>C()?.alumnos.find(a=>a.id===ses.al),es=r=>ses?.rol===r;
const curso=c=>CURSOS.find(x=>x.k===c.curso),nomClase=c=>`${curso(c).c} ${c.grupo}`.trim();
const nomAl=id=>C().alumnos.find(a=>a.id===id)?.nombre||'Alguien de la clase',firma=id=>es('mirar')?'Alguien de la clase':nomAl(id);
const cursoEscolar=()=>{const d=new Date(),y=d.getFullYear()-(d.getMonth()<7?1:0);return`${y}/${String(y+1).slice(2)}`};
const azar=n=>[...crypto.getRandomValues(new Uint32Array(n))].map(x=>x%10).join('');
const igual=s=>plano(s).replace(/ /g,'').toUpperCase();
const base=c=>{const p=plano(c.cole).split(' ').filter(w=>!/^(colegio|escuela|instituto|ceip|cp|ies|cpr|cra|ceipso|publico|concertado|de|del|la|el|los|las|y)$/.test(w));return(p.join('').slice(0,12)||'COLE').toUpperCase()+'-'+igual(nomClase(c))};
const nuevoCodigo=(c,pre='')=>{let k;do k=`${base(c)}-${pre}${azar(pre?8:6)}`;while(busca(k));return k};
const busca=k=>{k=igual(k);if(!k)return null;for(const c of st.clases){if(igual(c.codigo||'')===k)return{clase:c.id,rol:'mirar'};if(igual(c.profe||'')===k)return{clase:c.id,rol:'profe'};const a=c.alumnos.find(a=>igual(a.codigo)===k);if(a)return{clase:c.id,rol:'alumno',al:a.id}}return null};

const HUECOS=[0,1,2,3,5,6,7,9,10,11,4,8,12,13,14]; // las recomendaciones no llegan llenas: quedan sitios libres repartidos
const creaClase=d=>{
  const c={id:'k'+Date.now().toString(36)+azar(4),anio:cursoEscolar(),...d,alumnos:[],fichas:{},reco:Array(CABE*2).fill(null),libros:[],resp:[]};
  st.clases.push(c);c.codigo=nuevoCodigo(c);c.profe=nuevoCodigo(c,'PROFE-');d.nombres.forEach(n=>alta(c,n));delete c.nombres;
  propuestas(c.min).forEach((id,i)=>{const b=CATALOGO.find(x=>x.id===id);ficha(c,b);c.reco[(i%2)*CABE+HUECOS[i>>1]]=id});return c};
const alta=(c,nombre)=>{const a={id:'a'+azar(9),nombre,codigo:nuevoCodigo(c)};c.alumnos.push(a);return a};
const ficha=(c,b)=>c.fichas[b.id]??={id:b.id,title:b.title,author:b.author||'',cover:b.cover||null,edad:b.edad??null};
// Un mismo libro llega con distintas ediciones: se reconoce por el catálogo o por título y autoría
const canon=b=>{const k=enCatalogo(b);if(k)return k;const f=Object.values(C().fichas).find(f=>f.id===b.id||plano(f.title)===plano(b.title)&&(!b.author||!f.author||plano(f.author)===plano(b.author)));return f||b};

const enReco=id=>C().reco.includes(id),libro=id=>C().libros.find(l=>l.id===id);
const publico=id=>enReco(id)||libro(id)?.estado==='ok';
const mia=id=>es('alumno')?C().resp.find(r=>r.libro===id&&r.al===ses.al):null;
const voces=id=>C().resp.filter(r=>r.libro===id&&(publico(id)||es('profe')||r.al===ses.al));
const media=id=>{const v=voces(id);return v.length?Math.round(v.reduce((a,r)=>a+r.nota,0)/v.length*10)/10:null};
const opina=id=>voces(id).filter(r=>r.op&&(r.opE==='ok'||r.al===ses.al||es('profe')));
const avisosLibros=()=>C().libros.filter(l=>l.estado==='pend'&&!enReco(l.id)),avisosOp=()=>C().resp.filter(r=>r.op&&(r.opE==='pend'||r.avisos?.length));
const nAvisos=()=>avisosLibros().length+avisosOp().length;
const motivo=f=>f.edad?`Recomendado a partir de ${f.edad} años`:'No sabemos para qué edad es';

// Piezas de pantalla
const TINT=['#c23a31','#1b629e','#24743f','#7046b5','#b2560e','#b02f69'];
const cover=b=>{const t=`style="background:${TINT[[...b.title].reduce((a,c)=>a+c.charCodeAt(0),0)%6]}"`,m=`<span class="cover made" ${t}>${esc(b.title)}</span>`;return b.cover?`<img class="cover" ${t} src="https://covers.openlibrary.org/b/id/${+b.cover}-L.jpg" alt="" data-t="${esc(b.title)}">`:m};
// Si una portada no llega, se dibuja
document.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&i.dataset.t)i.outerHTML=cover({title:i.dataset.t})},true);
const dlg=$('dlg'),abre=h=>{dlg.innerHTML=h+'<button class="cerrar" type="button" data-a="cerrar" aria-label="Cerrar">×</button>';if(!dlg.open)dlg.showModal();dlg.querySelector('.cerrar').focus({preventScroll:true});dlg.scrollTop=0};
let tt;const toast=s=>{clearTimeout(tt);$('toast').textContent=s;if(dlg.open)dlg.append($('toast'));else document.body.append($('toast'));tt=setTimeout(()=>$('toast').textContent='',5000)};
const cab=(b,extra='')=>`<div class="cab">${cover(b)}<div><h2>${esc(b.title)}</h2><p>${esc(b.author||'Autoría sin indicar')}</p>${extra}</div></div>`;

// Entrada
let ejCurso='p5';const SALAS=[['p1','1.º y 2.º','Pastel y juguetes','#ff8fa3'],['p3','3.º y 4.º','Aventura','#1f9aa8'],['p5','5.º y 6.º','Colores del cole','#ffc527'],['s1','1.º y 2.º ESO','Juvenil','#3d7286'],['s3','3.º y 4.º ESO','Clásica y elegante','#6e3b22']];
const entrada=(v='inicio')=>{
  $('panel').hidden=true;const e=$('entrada');e.hidden=false;e.scrollTop=0;
  const volver='<button class="quiet" type="button" data-a="inicio">Volver al principio</button>';
  e.innerHTML=`<div class="centro">${v==='inicio'?`
    <div class="titular"><img class="libro" src="bookata-libro.png" alt=""><div><h1><img src="bookata-letras.png" alt="Bookata"><span><i>-</i> Plan Lector</span></h1><p>Para colegios e institutos</p></div></div>
    <div class="puertas"><div class="puerta p"><i class="pronto">Próximamente</i><b>¿Eres profesor?</b><span>Crea la biblioteca de tu clase</span></div>
    <div class="puerta a"><i class="pronto">Próximamente</i><b>¿Eres alumno o alumna?</b><span>Entra con tu código</span></div></div>
    <div class="ej"><p>Es una demostración. Elige un ambiente y entra en una clase inventada:</p><fieldset class="salas" aria-label="Ambiente">${SALAS.map(([k,t,n,c])=>`<label style="--c:${c}"><input type="radio" name="sala" value="${k}"${k===ejCurso?' checked':''}><b>${t}</b><small>${n}</small></label>`).join('')}</fieldset><button class="sec" type="button" data-a="ej" data-r="profe">Como profe</button><button class="sec" type="button" data-a="ej" data-r="alumno">Como alumno</button><button class="sec" type="button" data-a="ej" data-r="mirar">Solo mirar</button></div><p class="abookata">Lo que pruebes se queda en tu navegador. No escribas datos reales de alumnos.</p><p class="abookata"><a href="/">Volver a Bookata</a></p>`
  :v==='alumno'?`<form class="hoja" id="fcod"><h2>Escribe tu código</h2><p>Te lo da tu profe. También sirve el código de la clase, para mirar la biblioteca.</p><label class="lab" for="cod">Código</label><input class="field codigo" id="cod" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="MONTALBAN-5A-123456"><p class="err" role="alert"></p><div class="acts"><button class="btn">Entrar en la biblioteca</button>${volver}</div></form>`
  :v==='profe'?`<div class="hoja"><h2>Tu clase</h2><p>Crea una biblioteca nueva o vuelve a la que ya tienes.</p><button class="btn" type="button" data-a="crear">Crear la biblioteca de mi clase</button><hr><form id="fcod"><label class="lab" for="cod">Ya la tengo: mi código de profe</label><input class="field codigo" id="cod" autocomplete="off" spellcheck="false" placeholder="MONTALBAN-5A-PROFE-…"><p class="err" role="alert"></p><div class="acts"><button class="btn">Entrar</button>${volver}</div></form></div>`
  :`<form class="hoja" id="fclase"><h2>Crea la biblioteca de tu clase</h2><p>Con estos datos preparamos las recomendaciones y los códigos.</p>
    <label class="lab" for="ncole">Nombre del cole o instituto</label><input class="field" id="ncole" maxlength="60" placeholder="Colegio Montalbán" required>
    <div class="dos"><div><label class="lab" for="ncurso">Curso</label><select class="field" id="ncurso">${CURSOS.map(c=>`<option value="${c.k}"${c.k==='p5'?' selected':''}>${c.t}</option>`).join('')}</select></div><div><label class="lab" for="ngrupo">Grupo</label><input class="field" id="ngrupo" maxlength="3" value="A"></div>
    <div><label class="lab" for="nmin">Edad de los más pequeños</label><input class="field" id="nmin" type="number" min="5" max="18" value="10" required></div><div><label class="lab" for="nmax">Edad de los mayores</label><input class="field" id="nmax" type="number" min="5" max="18" value="11" required></div></div>
    <span class="ayuda">Si un libro es para más edad que la de los más pequeños, te avisaremos antes de enseñarlo a la clase.</span>
    <label class="lab" for="nnom">Nombres de pila, uno en cada línea</label><textarea class="field" id="nnom" rows="8" required></textarea><span class="ayuda">Sin apellidos. Si hay dos iguales, añade una inicial: Lucía M.</span>
    <p class="err" role="alert"></p><div class="acts"><button class="btn">Crear biblioteca y códigos</button>${volver}</div></form>`}</div>`;
  e.querySelector('#cod,#ncole')?.focus()};
const leeNombres=(s,ya=[])=>{const l=s.split(/[\n,;]+/).map(x=>x.trim().replace(/\s+/g,' ')).filter(Boolean),v=new Set(ya.map(plano));
  for(const n of l){if(n.length>24||!/^[\p{L}][\p{L} .'’-]*$/u.test(n))return{err:`«${n}» no parece un nombre de pila.`};if(v.has(plano(n)))return{err:`Hay dos «${n}». Añade una inicial para distinguirlos.`};v.add(plano(n))}
  return{l:l.map(n=>n[0].toUpperCase()+n.slice(1))}};

document.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target,err=t=>f.querySelector('.err').textContent=t;
  if(f.id==='fcod'){const s=busca($('cod').value);if(!s)return err('No encontramos ese código. Revísalo letra por letra.');return entra(s)}
  if(f.id==='fclase'){
    const cole=$('ncole').value.trim(),min=+$('nmin').value,max=+$('nmax').value,n=leeNombres($('nnom').value);
    if(!cole)return err('Escribe el nombre del centro.');if(min>max)return err('Revisa las edades: la primera debe ser la menor.');if(n.err)return err(n.err);if(!n.l.length)return err('Escribe al menos un nombre.');if(n.l.length>40)return err('Caben 40 nombres como máximo.');
    const c=creaClase({cole,curso:$('ncurso').value,grupo:$('ngrupo').value.trim().toUpperCase(),min,max,nombres:n.l});keep();return entra({clase:c.id,rol:'profe'},'codigos')}
  if(f.id==='falta'){const n=leeNombres($('nuevos').value,C().alumnos.map(a=>a.nombre));if(n.err)return err(n.err);n.l.forEach(x=>alta(C(),x));keep();return panel('codigos')}
  if(f.id==='fmano'){const t=$('mt').value.trim(),a=$('ma').value.trim();if(!t||!a)return err('Escribe el título y quién lo ha escrito.');if(es('alumno')&&(malsonante(t)||malsonante(a)))return err('Revisa el título: hay una palabra que no se puede usar.');return elige({id:'m'+Date.now(),title:t,author:a,cover:null})}
  if(f.id==='fpreg')return sigue(f);
  if(f.id==='fnota')return publica(f)});
document.addEventListener('change',e=>{if(e.target.id==='ncurso'){const c=CURSOS.find(x=>x.k===e.target.value);$('nmin').value=c.e;$('nmax').value=c.e+1}});

// Biblioteca
let sala=null,ambiente=null,tarda;
const estantes=()=>{
  const c=C(),b=id=>{const f=c.fichas[id],m=media(id),o=opina(id).filter(r=>r.opE==='ok').at(-1);return{...f,rating:m,nube:o?es('mirar')?o.op:`${firma(o.al)}: ${o.op}`:'',pend:!publico(id)}};
  const suyos=c.libros.filter(l=>!enReco(l.id)&&(l.estado==='ok'||mia(l.id))).map(l=>b(l.id)),n=Math.max(3,Math.floor(suyos.length/CABE)+1);
  const d=[0,1].map(i=>({name:'Recomendaciones de los profes',reco:true,puestos:c.reco.slice(i*CABE,i*CABE+CABE).map(id=>id&&b(id))}));let m=0;d.push({name:'Tablón de anuncios',mural:m++});
  for(let i=0;i<n;i++){d.push({name:`Lecturas de ${nomClase(c).replace(/ /g,'\u00a0')} del curso ${c.anio}`,puestos:suyos.slice(i*CABE,i*CABE+CABE)});if(i%3===2)d.push({name:'Tablón de anuncios',mural:m++})}
  return d};
const techo=()=>$('cabe').offsetHeight+4;
const draw=()=>{const d=estantes();sala?.datos(d);$('lista').innerHTML=d.filter(x=>x.puestos).map(x=>`<h3>${esc(x.name)}</h3>${x.puestos.filter(Boolean).map(b=>`<button type="button" data-a="ver" data-id="${esc(b.id)}">${esc(b.title)}${b.rating?`, ${num(b.rating)}`:''}</button>`).join('')||'<p>Todavía vacía</p>'}`).join('');cabecera()};
const cabecera=()=>{const c=C(),n=es('profe')?nAvisos():0;$('tclase').textContent=`Biblioteca de ${nomClase(c)}`;$('tcole').textContent=c.cole;
  document.querySelector('.find').hidden=es('mirar');$('q').placeholder=es('profe')?'Busca un libro para recomendarlo':'¿Qué libro has leído?';
  $('yo').innerHTML=(es('profe')?`<button class="btn sol" type="button" data-a="panel">Mi clase${n?`<span class="globo" aria-label="${n} avisos">${n}</span>`:''}</button>`:`<b>${es('alumno')?'Hola, '+esc(YO().nombre):'Solo mirar'}</b>`)+'<button class="sec" type="button" data-a="salir">Salir</button>'};
const entra=async(s,p)=>{
  ses=s;sessionStorage.bookatas=JSON.stringify(s);$('entrada').hidden=true;$('entrada').innerHTML='';$('q').value='';$('res').hidden=true;cabecera();if(p)panel(p);else $('panel').hidden=true;
  if(es('alumno'))cargar().catch(()=>{});
  const nv=nivelDe(C().curso);document.body.dataset.nivel=nv;
  if(sala&&ambiente!==nv){sala.cierra();const n=$('sala').cloneNode(false);$('sala').replaceWith(n);sala=window.sala=null}
  if(!sala){
    $('espera').classList.remove('fin');await Promise.race([Promise.all(['600 40px Fredoka','700 40px Fredoka','500 40px Fredoka','800 40px Nunito','600 40px Literata','700 40px Literata'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,4000))]).catch(()=>{});
    if(!C()||sala)return;ambiente=nivelDe(C().curso);
    try{sala??=window.sala=crearEscena($('sala'),{onLibro:b=>ver(b.id),onVista:l=>{$('todo').hidden=l},onLista:()=>$('espera').classList.add('fin'),onNota:nube},escuela(ambiente));clearTimeout(tarda);tarda=setTimeout(()=>$('espera').classList.add('fin'),2500)}
    catch(e){console.error(e);$('espera').textContent='Este dispositivo no puede mostrar la biblioteca en 3D.';return}}
  sala.margen(techo());draw();sala.lejos()};
const nube=(t,a,b)=>{const n=$('nube');n.classList.toggle('si',!!t);if(!t)return;if(n.textContent!==t)n.textContent=t;
  const w=n.offsetWidth,h=n.offsetHeight,sube=a[1]+18-h-24>techo(),x=Math.max(16,Math.min(innerWidth-w-16,a[0]-w/2)),y=sube?a[1]-h-6:Math.min(innerHeight-h-90,(a[1]+b[1])/2+24);
  n.classList.toggle('abajo',!sube);n.style.setProperty('--p',Math.max(30,Math.min(w-30,a[0]-x))+'px');n.style.transform=`translate(${x}px,${y}px)`};
addEventListener('resize',()=>sala?.margen(techo()));
const salir=()=>{ses=null;delete document.body.dataset.nivel;sessionStorage.removeItem('bookatas');nube(null);dlg.close();$('toast').textContent='';entrada()};

// Buscador: primero el catálogo propio (títulos en español y con edad) y después Open Library
let ctl=null,espera,found=[];
const fuera=async(q,signal)=>{
  const r=await fetch('https://openlibrary.org/search.json?'+new URLSearchParams({q,lang:'es',limit:15,fields:'key,title,author_name,cover_i,edition_count,editions,editions.title,editions.cover_i,editions.language'}),{signal});if(!r.ok)throw 0;
  const d=await r.json();return d.docs.map(x=>{const e=x.editions?.docs?.[0]||{},s=e.language?.includes('spa');return{id:x.key,title:(s&&e.title)||x.title,author:x.author_name?.[0]||'',cover:(s&&e.cover_i>0&&e.cover_i)||(x.cover_i>0&&x.cover_i)||null,n:x.edition_count||0}})
    .filter(b=>{const w=plano(q).split(' ').filter(x=>x.length>2);return w.filter(x=>plano(b.title+' '+b.author).includes(x)).length>=w.length*.6}).sort((a,b)=>{const k=plano(q),v=x=>(plano(x.title)===k?4e4:plano(x.title).startsWith(k)?2e4:0)+(x.cover?1e4:0)+Math.min(x.n,9999);return v(b)-v(a)})};
const estadoDe=b=>{const k=canon(b).id;return es('profe')?enReco(k)?'Ya recomendado':'Recomendar':mia(k)?'Ya lo tienes':publico(k)?'Puntuar':'Añadir'};
const pinta=(l,pie)=>{const v=new Set();found=l.map(b=>canon(b)).filter(b=>{const k=plano(b.title+b.author);return!v.has(k)&&v.add(k)}).slice(0,8);$('res').hidden=false;
  $('res').innerHTML=found.map((b,i)=>`<button type="button" data-a="elige" data-i="${i}">${cover(b)}<span><b>${esc(b.title)}</b><small>${esc(b.author||'Autoría sin indicar')}</small></span><i>${estadoDe(b)}</i></button>`).join('')+(pie==='busca'?'<p>Buscando más…</p>':`${found.length?'':`<p>${pie||'No lo encontramos.'}</p>`}<button type="button" data-a="mano" style="display:block"><b>¿No lo encuentras?</b><small>Escribe tú el título y el autor</small></button>`)};
const search=async q=>{ctl?.abort();const c=ctl=new AbortController(),k=plano(q),t=setTimeout(()=>c.abort('tarde'),12000);
  const l=[...CATALOGO,...Object.values(C().fichas).filter(f=>publico(f.id)||mia(f.id))].filter(b=>plano(b.title).includes(k)||plano(b.author).includes(k)).sort((a,b)=>plano(b.title).startsWith(k)-plano(a.title).startsWith(k)).slice(0,5);
  pinta(l,'busca');try{const o=await fuera(q,c.signal);if(c===ctl)pinta([...l,...o])}catch{if(c===ctl&&(!c.signal.aborted||c.signal.reason==='tarde'))pinta(l,'El buscador no responde ahora mismo.')}finally{clearTimeout(t)}};
$('q').oninput=()=>{clearTimeout(espera);const q=$('q').value.trim();if(q.length<3){ctl?.abort();ctl=null;$('res').hidden=true;return}espera=setTimeout(()=>search(q),350)};
const cierraRes=()=>{clearTimeout(espera);ctl?.abort();ctl=null;$('q').value='';$('res').hidden=true};
const elige=b0=>{const b=canon(b0);cierraRes();
  if(es('alumno'))return mia(b.id)?ver(b.id):publico(b.id)?ver(b.id):lee(b);
  if(enReco(b.id))return ver(b.id);
  const c=C(),i=c.reco.indexOf(null);if(i<0){dlg.close();return toast('Las recomendaciones están completas: 30 de 30. Quita antes un libro.')}
  ficha(c,b);c.reco[i]=b.id;const l=libro(b.id);if(l)l.estado='ok';keep();dlg.close();draw();toast(`«${b.title}» ya está en las recomendaciones.${b.edad>c.min?` Ojo: es a partir de ${b.edad} años.`:''}`);sala.libro(b.id,i<CABE?0:1)};

// Ficha de un libro
const ver=id=>{
  const c=C(),b=c.fichas[id],m=media(id),v=voces(id),o=opina(id),r=mia(id),l=libro(id);nube(null);
  const linea=m?`<div class="media"><b>${num(m)}</b><span>${v.length===1?'1 lectura':`${v.length} lecturas`}</span></div>`:'<p>Todavía no tiene nota.</p>';
  abre(cab(b,linea)+(r&&!publico(id)?`<p class="info">${l.estado==='no'?'Tu profe ha decidido que este libro se quede solo en tu biblioteca.':'De momento solo lo ves tú. Tu profe tiene que darle el visto bueno para que lo vea la clase.'}</p>`:'')
   +(es('profe')?`<p class="info">${esc(motivo(b))}.</p>`:'')
   +(es('alumno')?`<div class="acts" style="margin-bottom:20px">${r?'<button class="sec" type="button" data-a="cambia" data-id="'+esc(id)+'">Cambiar mi nota u opinión</button>':'<button class="btn" type="button" data-a="puntua" data-id="'+esc(id)+'">Lo he leído: puntuar</button>'}</div>`:'')
   +(o.length?`<h3>Opiniones</h3><ul class="voz">${o.map(x=>`<li><p>${esc(x.op)}<br><small>${esc(firma(x.al))}, ${num(x.nota)}${x.opE==='pend'?' · pendiente de tu profe'.replace('tu profe',es('profe')?'tu visto bueno':'tu profe'):''}</small></p>${es('profe')?`<button class="quiet mal" type="button" data-a="borraop" data-id="${x.id}">Borrar</button>`:es('alumno')&&x.al!==ses.al?(x.avisos?.includes(ses.al)?'<small>Avisado</small>':`<button class="quiet" type="button" data-a="avisa" data-id="${x.id}">Avisar al profe</button>`):''}</li>`).join('')}</ul>`:'')
   +(r?`<h3 style="margin-top:20px">Tus respuestas</h3><p style="margin:4px 0 10px">Solo las leéis tu profe y tú.</p>${r.qs.map(respuesta).join('')}`:'')
   +(es('profe')?(v.length?`<h3 style="margin-top:20px">Respuestas</h3>${v.map(suyas).join('')}`:'')+`<div class="acts" style="margin-top:20px"><button class="quiet mal" type="button" data-a="quita" data-id="${esc(id)}">${enReco(id)?'Quitar de las recomendaciones':'Quitar de la biblioteca'}</button></div>`:''))};
const respuesta=([p,t])=>`<details open><summary>${esc(p)}</summary><p>${esc(t)}</p></details>`;
const suyas=r=>`<details><summary>${esc(nomAl(r.al))}, ${num(r.nota)}</summary>${r.qs.map(([p,t])=>`<p><b>${esc(p)}</b><br>${esc(t)}</p>`).join('')}</details>`;

// Lectura nueva: dos preguntas, nota y opinión. Lo escrito se conserva si se cierra a medias
let act=null;
const clave=id=>ses.al+'|'+id,guardaB=()=>{st.borradores[clave(act.b.id)]={qs:act.qs,paso:act.paso,nota:act.nota,op:act.op};keep()};
const lee=b=>{const ult=C().resp.filter(r=>r.al===ses.al).slice(-3).flatMap(r=>r.qs.map(q=>q[0])),d=st.borradores[clave(b.id)];
  const p=PREGUNTAS.filter(x=>!ult.includes(x)).map(x=>[crypto.getRandomValues(new Uint32Array(1))[0],x]).sort((a,b)=>a[0]-b[0]).slice(0,2).map(x=>[x[1],'']);
  act={b,qs:p,paso:0,nota:7,op:'',...d};act.paso>1?pideNota():pregunta()};
const pregunta=()=>{const [p,t]=act.qs[act.paso];abre(cab(act.b)+`<form id="fpreg"><p class="paso">Pregunta ${act.paso+1} de 2</p><label class="lab" for="rp" style="font:600 23px/1.2 var(--tit);margin-bottom:12px">${esc(p)}</label><textarea class="field" id="rp" rows="6">${esc(t)}</textarea><span class="cuenta" id="cu"></span><p class="err" role="alert"></p><div class="acts"><button class="btn">Siguiente</button>${act.paso?'<button class="quiet" type="button" data-a="atras">Volver a la primera</button>':''}</div></form>`);cuenta();$('rp').focus()};
const cuenta=()=>{const t=$('rp'),o=$('op'),c=$('cu');if(!c)return;const n=palabras((t||o).value).length;
  if(t){c.className='cuenta '+(n>=MIN&&n<=MAX?'ok':n>MAX?'no':'');c.textContent=n<MIN?`${n} palabras. Escribe al menos ${MIN}.`:n>MAX?`${n} palabras. El máximo es ${MAX}.`:`${n} palabras. ¡Muy bien!`}
  else{c.className='cuenta '+(n>OPINION?'no':'');c.textContent=`${n} de ${OPINION} palabras`}};
dlg.addEventListener('input',e=>{const t=e.target;
  if(t.id==='rp'){act.qs[act.paso][1]=t.value;cuenta();guardaB()}
  if(t.id==='op'){act.op=t.value;$('fal').innerHTML='';cuenta();if(!act.edita)guardaB()}
  if(t.id==='rg'){$('nt').value=num(t.value);act.nota=+t.value}if(t.id==='nt'){const n=+t.value.replace(',','.');if(n>=1&&n<=10)$('rg').value=act.nota=n}});
const sigue=f=>{const t=act.qs[act.paso][1].trim(),n=palabras(t).length,err=s=>f.querySelector('.err').textContent=s;
  if(n<MIN)return err(`${MIN-n===1?'Te falta 1 palabra':`Te faltan ${MIN-n} palabras`}.`);if(n>MAX)return err(`${n-MAX===1?'Te sobra 1 palabra':`Te sobran ${n-MAX} palabras`}.`);if(!deVerdad(t))return err('Cuéntalo con frases de verdad, sin repetir palabras.');
  if(act.paso&&plano(t)===plano(act.qs[0][1]))return err('Es la misma respuesta de antes. Esta pregunta es distinta.');
  act.paso++;guardaB();act.paso>1?pideNota():pregunta()};
const pideNota=()=>{abre(cab(act.b)+`<form id="fnota"><p class="paso">${act.edita?'Cambia lo que quieras':'Último paso'}</p><label class="lab" for="nt">Tu nota, del 1 al 10</label><div class="nota"><input id="rg" type="range" min="1" max="10" step="0.1" value="${act.nota}" aria-label="Nota"><input class="field" id="nt" type="text" inputmode="decimal" value="${num(act.nota)}"></div>
  <label class="lab" for="op">Tu opinión, si quieres</label><textarea class="field" id="op" rows="3" placeholder="La leerá toda la clase">${esc(act.op)}</textarea><span class="cuenta" id="cu"></span><div id="fal" aria-live="polite"></div><p class="err" role="alert"></p><div class="acts"><button class="btn si">${act.edita?'Guardar cambios':'Colocar en la biblioteca'}</button></div></form>`);cuenta()};
const publica=async(f,ayuda=false)=>{
  const err=s=>f.querySelector('.err').textContent=s,nota=+$('nt').value.trim().replace(',','.');err('');$('fal').innerHTML='';
  if(!/^\d{1,2}([.,]\d)?$/.test($('nt').value.trim())||nota<1||nota>10)return err('La nota va del 1 al 10 y puede llevar un decimal, como 8,7.');
  let op=$('op').value.trim(),opE='ok';
  if(op){const n=palabras(op).length;if(n>OPINION)return err(`La opinión tiene ${n} palabras y el máximo es ${OPINION}.`);
    if(malsonante(op))return err(`«${malsonante(op)}» no se puede usar aquí. Escríbelo de otra manera.`);
    if(datoPersonal(op))return err('No escribas teléfonos, correos ni direcciones de internet.');
    if(ayuda)opE='pend';else{f.querySelector('.btn').disabled=true;let l=[];try{await cargar();l=faltas(op,act.b.title+' '+act.b.author)}catch{opE='pend'}if(!f.isConnected)return;f.querySelector('.btn').disabled=false;
      if(l.length){act.l=l;$('fal').innerHTML=l.map((x,i)=>`<div class="falta"><p>${x.nombre&&!x.ideas.length?`<b>${esc(x.mal)}</b>: no conocemos esta palabra. Repásala.`:`<b>${esc(x.mal)}</b>${x.ideas.length?': ¿querías decir…?':': no está bien escrita. Búscala en el diccionario.'}`}</p>${x.ideas.map(s=>`<button class="sec" type="button" data-a="corrige" data-i="${i}" data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div>`).join('')+'<button class="quiet" type="button" data-a="ayuda">Creo que está bien: preguntar a mi profe</button>';return err(l.length===1?'Corrige esta palabra para publicar tu opinión.':`Corrige estas ${l.length} palabras para publicar tu opinión.`)}}
    op=pule(op)}
  const c=C(),b=act.b;
  if(act.edita){const r=act.edita;if(op!==r.op){r.opE=opE;r.avisos=[]}r.nota=nota;r.op=op}
  else{ficha(c,b);if(!publico(b.id)&&!libro(b.id))c.libros.push({id:b.id,estado:b.edad&&b.edad<=c.min?'ok':'pend'});
    c.resp.push({id:'r'+Date.now()+azar(3),al:ses.al,libro:b.id,nota,op,opE,avisos:[],qs:act.qs.map(q=>[q[0],q[1].trim()]),f:Date.now()});delete st.borradores[clave(b.id)]}
  keep();dlg.close();draw();const i=estantes().findIndex(d=>d.puestos?.some(x=>x?.id===b.id));if(i>=0)sala.libro(b.id,i);
  toast(!publico(b.id)?'Colocado. Lo ves solo tú hasta que tu profe le dé el visto bueno.':opE==='pend'&&op?'Guardado. Tu opinión se publicará cuando la vea tu profe.':act.edita?'Cambios guardados.':'¡Colocado en la biblioteca!');act=null};

// Panel del profe
let tab='avisos',duda=null;
const panel=t=>{tab=t||tab;const c=C(),p=$('panel');p.hidden=false;nube(null);
  const T={avisos:'Avisos',codigos:'Códigos',respuestas:'Lecturas',reco:'Recomendaciones',datos:'Datos'};
  const seg=(a,id,txt,q='¿Seguro? Pulsa otra vez')=>`<button class="quiet mal" type="button" data-a="${a}" data-id="${esc(id)}">${duda===a+id?q:txt}</button>`;
  const H={
   avisos:()=>{const l=avisosLibros(),o=avisosOp();return`<h2>Libros por revisar</h2>${l.length?`<ul class="filas">${l.map(x=>{const b=c.fichas[x.id],q=c.resp.filter(r=>r.libro===x.id).map(r=>nomAl(r.al)).join(' y ');return`<li>${cover(b)}<div class="t"><h3>${esc(b.title)}</h3><p>${esc(b.author)}</p><p>${esc(motivo(b))}. Lo ha leído ${esc(q)}.</p></div><div class="acts"><button class="btn si" type="button" data-a="valida" data-id="${esc(x.id)}">Validar para la clase</button><button class="sec" type="button" data-a="noval" data-id="${esc(x.id)}">Dejarlo solo para ${esc(q)}</button></div></li>`}).join('')}</ul>`:'<p class="vacio">No hay libros pendientes.</p>'}
     <h2 style="margin-top:36px">Opiniones por revisar</h2>${o.length?`<ul class="filas">${o.map(r=>`<li><div class="t"><h3>${esc(r.op)}</h3><p>${esc(nomAl(r.al))}, sobre «${esc(c.fichas[r.libro].title)}». ${r.opE==='pend'?'Pide tu ayuda con la ortografía; aún no está publicada.':'Un compañero o compañera te avisa.'}</p></div><div class="acts"><button class="btn si" type="button" data-a="okop" data-id="${r.id}">${r.opE==='pend'?'Publicar':'Está bien'}</button><button class="sec" type="button" data-a="borraop" data-id="${r.id}">Borrar</button></div></li>`).join('')}</ul>`:'<p class="vacio">No hay opiniones pendientes.</p>'}`},
   codigos:()=>`<h2>Códigos de ${esc(nomClase(c))}</h2><div class="claves"><div><h3>Código de la clase</h3><p>Solo para mirar: pizarra digital, familias u otras clases. No enseña los nombres.</p><span class="clave">${c.codigo}</span> <button class="quiet" type="button" data-a="copia" data-t="${c.codigo}">Copiar</button></div><div><h3>Tu código de profe</h3><p>Guárdalo y no lo compartas: sirve para volver a entrar aquí.</p><span class="clave">${c.profe}</span> <button class="quiet" type="button" data-a="copia" data-t="${c.profe}">Copiar</button></div></div>
     <div class="acts"><h2 style="flex:1">Alumnado</h2><button class="btn" type="button" data-a="imprime">Imprimir tarjetas</button></div><ul class="filas">${c.alumnos.map(a=>`<li><div class="t"><h3>${esc(a.nombre)}</h3></div><code>${a.codigo}</code><div class="acts"><button class="quiet" type="button" data-a="copia" data-t="${a.codigo}">Copiar</button>${seg('renueva',a.id,'Cambiar código')}${seg('baja',a.id,'Quitar','Se borrará todo lo suyo. Pulsa otra vez')}</div></li>`).join('')}</ul>
     <form id="falta" style="margin-top:24px"><label class="lab" for="nuevos">Añadir alumnado, un nombre en cada línea</label><textarea class="field" id="nuevos" rows="3"></textarea><p class="err" role="alert"></p><button class="btn">Añadir</button></form>`,
   respuestas:()=>`<h2>Lecturas de la clase</h2><p>Aquí lees lo que ha respondido cada niño o niña. La clase no lo ve.</p>${c.alumnos.map(a=>{const l=c.resp.filter(r=>r.al===a.id);return`<details><summary>${esc(a.nombre)}: ${l.length===1?'1 libro':`${l.length} libros`}</summary>${l.map(r=>`<div style="margin:14px 0 22px"><h3>${esc(c.fichas[r.libro].title)}, ${num(r.nota)}</h3>${publico(r.libro)?'':`<p>La clase no ve este libro. <button class="quiet" type="button" data-a="valida" data-id="${esc(r.libro)}">Validar para la clase</button></p>`}${r.qs.map(([p,t])=>`<p><b>${esc(p)}</b><br>${esc(t)}</p>`).join('')}${r.op?`<p><b>Opinión</b><br>${esc(r.op)} <button class="quiet mal" type="button" data-a="borraop" data-id="${r.id}">Borrar opinión</button></p>`:''}</div>`).join('')||'<p>Todavía no ha añadido ninguno.</p>'}</details>`}).join('')}`,
   reco:()=>`<h2>Recomendaciones de los profes</h2><p>${c.reco.filter(Boolean).length} de 30 libros. Para añadir uno, búscalo desde la biblioteca.</p><button class="btn" type="button" data-a="busca">Buscar un libro</button><ul class="filas">${c.reco.filter(Boolean).map(id=>{const b=c.fichas[id];return`<li>${cover(b)}<div class="t"><h3>${esc(b.title)}</h3><p>${esc(b.author)}</p><p>${esc(motivo(b))}</p></div>${seg('quita',id,'Quitar')}</li>`}).join('')}</ul>`,
   datos:()=>`<h2>${esc(nomClase(c))}, ${esc(c.cole)}</h2><p>${esc(curso(c).t)}, de ${c.min} a ${c.max} años. Curso ${c.anio}. ${c.alumnos.length} alumnos y alumnas.</p><hr><h3>Eliminar la clase</h3><p>Se borran la biblioteca, los códigos y todo lo que ha escrito el alumnado. No se puede deshacer.</p>${seg('elimina',c.id,'Eliminar esta clase','Se borrará todo. Pulsa otra vez para confirmar')}`};
  const n=nAvisos();p.innerHTML=`<div class="barra"><div><div class="logo"><img src="bookata-libro.png" alt=""><span><b>Mi clase</b><small>${esc(nomClase(c))}, ${esc(c.cole)}</small></span></div><button class="btn" type="button" data-a="biblio">Ir a la biblioteca</button><div class="tabs" role="tablist">${Object.entries(T).map(([k,t])=>`<button type="button" role="tab" aria-selected="${k===tab}" data-a="tab" data-t="${k}">${t}${k==='avisos'&&n?`<span class="globo">${n}</span>`:''}</button>`).join('')}</div></div></div><div class="centro">${H[tab]()}</div>`;p.querySelector('.tabs [aria-selected=true]').scrollIntoView({block:'nearest',inline:'nearest'})};
const refresca=()=>{keep();draw();if(!$('panel').hidden)panel()};
const segura=(a,id)=>{if(duda===a+id){duda=null;return true}duda=a+id;const y=$('panel').scrollTop;panel();$('panel').scrollTop=y;return false};

// Botones
const A={
  inicio:()=>entrada(),soyprofe:()=>entrada('profe'),soyalumno:()=>entrada('alumno'),crear:()=>entrada('crear'),salir,
  ej:d=>{const k=CURSOS.find(x=>x.k===(ejCurso=document.querySelector('[name=sala]:checked').value));let c=st.clases.find(c=>c.ejemplo&&c.curso===k.k);if(!c){c=creaClase({cole:(k.k[0]==='s'?'Instituto':'Colegio')+' Montalbán',curso:k.k,grupo:'A',min:k.e,max:k.e+1,nombres:ejemplo.nombres});c.ejemplo=true;ejemplo.llena(c,{ficha,CATALOGO,PREGUNTAS,nivel:nivelDe(k.k)});keep()}entra({clase:c.id,rol:d.r,al:d.r==='alumno'?c.alumnos.find(a=>a.nombre==='Miguel Ángel')?.id??c.alumnos[0]?.id:undefined})},
  izq:()=>sala?.mover(-1),der:()=>sala?.mover(1),mas:()=>sala?.acercar(.6),menos:()=>sala?.acercar(1.65),lejos:()=>sala?.lejos(),
  cerrar:()=>dlg.close(),ver:d=>ver(d.id),elige:d=>elige(found[d.i]),
  mano:()=>{const q=$('q').value.trim();cierraRes();abre(`<form id="fmano"><h2 style="margin:0 44px 16px 0">Escribe los datos del libro</h2><label class="lab" for="mt">Título</label><input class="field" id="mt" maxlength="90" value="${esc(q)}"><label class="lab" for="ma">Autor o autora</label><input class="field" id="ma" maxlength="60"><p class="err" role="alert"></p><button class="btn">Continuar</button></form>`)},
  puntua:d=>lee(C().fichas[d.id]),cambia:d=>{const r=mia(d.id);act={b:C().fichas[d.id],edita:r,nota:r.nota,op:r.op};pideNota()},atras:()=>{act.paso=0;pregunta()},
  corrige:d=>{const x=act.l[d.i],o=$('op');o.value=o.value.trim().slice(0,x.desde)+d.s+o.value.trim().slice(x.hasta);act.op=o.value;cuenta();publicaRevisa()},ayuda:()=>publica($('fnota'),true),
  avisa:d=>{const r=C().resp.find(r=>r.id===d.id);(r.avisos??=[]).push(ses.al);keep();ver(r.libro);toast('Gracias. Tu profe lo revisará.')},
  panel:()=>{duda=null;panel('avisos')},biblio:()=>{$('panel').hidden=true;draw()},tab:d=>{duda=null;panel(d.t);$('panel').scrollTop=0},busca:()=>{$('panel').hidden=true;$('q').focus()},
  valida:d=>{libro(d.id).estado='ok';refresca();toast('Validado: ya lo ve toda la clase.')},noval:d=>{libro(d.id).estado='no';refresca();toast('Hecho: la clase no lo verá.')},
  okop:d=>{const r=C().resp.find(r=>r.id===d.id);r.opE='ok';r.avisos=[];refresca()},borraop:d=>{const r=C().resp.find(r=>r.id===d.id);r.op='';r.avisos=[];refresca();if(dlg.open)ver(r.libro);toast('Opinión borrada.')},
  copia:async d=>{try{await navigator.clipboard.writeText(d.t);toast('Código copiado.')}catch{toast(`Cópialo a mano: ${d.t}`)}},
  renueva:d=>{if(segura('renueva',d.id)){C().alumnos.find(a=>a.id===d.id).codigo=nuevoCodigo(C());refresca();toast('Código nuevo creado. El anterior ya no sirve.')}},
  baja:d=>{if(!segura('baja',d.id))return;const c=C();c.alumnos=c.alumnos.filter(a=>a.id!==d.id);c.resp=c.resp.filter(r=>r.al!==d.id);c.libros=c.libros.filter(l=>c.resp.some(r=>r.libro===l.id));for(const k in st.borradores)if(k.startsWith(d.id+'|'))delete st.borradores[k];refresca()},
  quita:d=>{const c=C(),i=c.reco.indexOf(d.id),lo=c.resp.some(r=>r.libro===d.id);if(!dlg.open&&!segura('quita',d.id))return;
    if(i>=0){c.reco[i]=null;if(lo&&!libro(d.id))c.libros.push({id:d.id,estado:'ok'})}else if(libro(d.id))libro(d.id).estado='no';
    dlg.close();refresca();toast(i<0?'Retirado de la clase. Solo lo ve quien lo leyó.':lo?'Quitado. Como ya lo han leído, pasa a las lecturas de la clase.':'Quitado de las recomendaciones.')},
  elimina:d=>{if(!segura('elimina',d.id))return;const al=C().alumnos.map(a=>a.id);for(const k in st.borradores)if(al.includes(k.split('|')[0]))delete st.borradores[k];st.clases=st.clases.filter(c=>c.id!==d.id);keep();salir()},
  imprime:()=>{const c=C();$('carnes').innerHTML=c.alumnos.map(a=>`<div><p>Biblioteca de ${esc(nomClase(c))}, ${esc(c.cole)}</p><b>${esc(a.nombre)}</b><code>${a.codigo}</code></div>`).join('');print()}
};
// Tras corregir una palabra se vuelve a revisar el texto, pero no se publica solo
const publicaRevisa=()=>{const f=$('fnota'),l=faltas($('op').value.trim(),act.b.title+' '+act.b.author);if(l.length)return publica(f);$('fal').innerHTML='';f.querySelector('.err').textContent='';toast('¡Corregido! Ya puedes publicarla.')};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)return A[b.dataset.a]?.(b.dataset);if(!e.target.closest('.find'))$('res').hidden=true});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')$('res').hidden=true;
  if(!sala||dlg.open||!$('entrada').hidden||!$('panel').hidden||e.target.matches('input,textarea,select'))return;
  const f={ArrowLeft:A.izq,ArrowRight:A.der,ArrowUp:()=>sala.subir(1),ArrowDown:()=>sala.subir(-1),'+':A.mas,'-':A.menos,Escape:A.lejos}[e.key];if(f){e.preventDefault();f()}});
C()&&(!es('alumno')||YO())?entra(ses):entrada();
