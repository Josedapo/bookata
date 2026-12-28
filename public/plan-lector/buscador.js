// Buscador en cascada: primero Google Books (a través de Bookata, que guarda la clave) y, si falta el libro o su portada, Open Library.
// Todos los libros salen de aquí con la misma forma y sin huecos raros: {id,title,author,autores,cover,sinopsis,paginas,cats,fecha,isbn}
import {plano} from './libros.js?v=4';
const GB='/api/plan-lector/',OL='https://openlibrary.org/',CAMPOS='key,title,author_name,cover_i,edition_count,number_of_pages_median,subject,first_publish_year,editions,editions.title,editions.cover_i,editions.language,editions.isbn,editions.publish_date';

// Portadas: un número es de Open Library, «g:» de Google e «i:» se pide a Open Library por ISBN
export const urlPortada=c=>!c?'':/^g:[\w-]+$/.test(c)?`${GB}portada?id=${c.slice(2)}`:/^i:\d{9,13}X?$/.test(c)?`https://covers.openlibrary.org/b/isbn/${c.slice(2)}-L.jpg?default=false`:+c>0?`https://covers.openlibrary.org/b/id/${+c}-L.jpg`:'';

// Nada erótico ni explícito: se mira la calificación de Google, las materias, el título y la sinopsis
const ADULTO=/er[oó]ti[ck]|erotism|pornogr|\bporno|\bbdsm\b|hentai|kama ?sutra|sadomaso|\bsmut\b|sexually explicit|explicit sex|adults? only|dark romance|(?:sexo|sexual|contenido|escenas?)[^.]{0,20}expl[ií]cit|contenido (?:sexual|(?:para )?adulto)|s[oó]lo para adultos|mayores de (?:18|dieciocho)|fantas[ií]as sexuales|\+ ?18\b|cincuenta sombras|50 sombras|p[ií]deme lo que quieras/i;
export const apto=b=>!b.adulto&&!ADULTO.test([b.title,b.sinopsis,...(b.cats||[])].join(' · '));

// Quita etiquetas y códigos (&aacute;) sin ejecutar nada de lo que traiga el texto
const texto=s=>typeof s!=='string'?'':(/[<&]/.test(s)?new DOMParser().parseFromString(s.replace(/<(br|\/p)[^>]*>/gi,' '),'text/html').body.textContent:s).replace(/\s+/g,' ').trim();
const lista=a=>(Array.isArray(a)?a:[]).map(texto).filter(Boolean),pags=n=>Number.isFinite(+n)&&+n>=8&&+n<5000?Math.round(+n):null;
const isbnDe=l=>{const x=lista(l).map(s=>s.replace(/[^\dXx]/g,'').toUpperCase());return x.find(s=>s.length===13)||x.find(s=>s.length===10)||''};
const deGoogle=x=>{const v=x?.volumeInfo||{},isbn=isbnDe((Array.isArray(v.industryIdentifiers)?v.industryIdentifiers:[]).filter(i=>/^ISBN/.test(i?.type)).map(i=>i.identifier)),autores=lista(v.authors);
  return{id:'g:'+x?.id,title:texto(v.title),author:autores[0]||'',autores,cover:v.imageLinks?.thumbnail?'g:'+x.id:isbn?'i:'+isbn:null,foto:!!v.imageLinks?.thumbnail,sinopsis:texto(v.description),paginas:pags(v.pageCount),cats:lista(v.categories),fecha:texto(v.publishedDate),isbn,adulto:v.maturityRating==='MATURE',es:v.language==='es'}};
const deOL=(x,q)=>{const e=x.editions?.docs?.[0]||{},es=!!e.language?.includes('spa'),s=es||!e.language&&e.title&&pega(q,e.title,''),autores=lista(x.author_name),c=s&&e.cover_i>0?e.cover_i:x.cover_i>0?x.cover_i:null;
  return{id:x.key,ol:x.key,title:texto(s&&e.title||x.title),author:autores[0]||'',autores,cover:c,foto:!!c,sinopsis:'',paginas:pags(x.number_of_pages_median),cats:lista(x.subject).slice(0,60),fecha:texto(e.publish_date?.[0])||String(x.first_publish_year||''),isbn:s?isbnDe(e.isbn):'',es:!!s,n:x.edition_count||0}};

const pega=(q,t,a)=>{const w=plano(q).split(' ').filter(x=>x.length>2||/\d/.test(x)),en=' '+plano(t+' '+a)+' ';return!w.length||w.filter(x=>/^\d+$/.test(x)?en.includes(` ${x} `):en.includes(x)).length>=w.length*.6};
const mismo=(a,b)=>plano(a.title)===plano(b.title)&&(!a.author||!b.author||plano(a.author).split(' ').pop()===plano(b.author).split(' ').pop());
const junta=(a,b)=>({...a,author:a.author||b.author,autores:a.autores?.length?a.autores:b.autores||[],cover:a.foto||!b.foto?a.cover||b.cover:b.cover,foto:a.foto||b.foto,sinopsis:a.sinopsis||b.sinopsis||'',paginas:a.paginas||b.paginas||null,cats:[...new Set([...(a.cats||[]),...(b.cats||[])])],fecha:a.fecha||b.fecha||'',isbn:a.isbn||b.isbn||'',adulto:a.adulto||b.adulto});

const guardado=new Map();let sinGoogle=false;
const pide=async(u,signal)=>{if(guardado.has(u))return guardado.get(u);const r=await fetch(u,{signal});if(!r.ok)throw Object.assign(new Error('respuesta '+r.status),{status:r.status});const d=await r.json();guardado.set(u,d);return d};
const google=async(p,signal)=>{if(sinGoogle)return null;try{return await pide(GB+'libros?'+new URLSearchParams(p),signal)}catch(e){if(signal?.aborted)throw e;if(e.status===503||e.status===404)sinGoogle=true;return null}};
const biblio=(p,signal)=>pide(OL+'search.json?'+new URLSearchParams({lang:'es',fields:CAMPOS,...p}),signal);

// Devuelve los libros por orden; `parcial` recibe los de Google mientras se consulta Open Library
export const busca=async(q,signal,parcial)=>{
  const k=plano(q),peso=b=>(b.es?8:0)+(plano(b.title)===k?4:plano(b.title).startsWith(k)?2:0)+(b.foto?1:0),orden=l=>l.map((b,i)=>[b,peso(b)-i/100]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  const g=((await google({q},signal))?.items||[]).map(deGoogle).filter(b=>b.title&&apto(b)&&pega(q,b.title,b.autores.join(' ')));
  if(g.length>=4&&g.slice(0,6).every(b=>b.foto))return orden(g);
  if(g.length)parcial?.(orden(g));
  let o=[];try{o=((await biblio({q,limit:15},signal)).docs||[]).map(x=>deOL(x,q)).filter(b=>b.title&&apto(b)&&pega(q,b.title,b.autores.join(' ')))}catch(e){if(signal?.aborted||!g.length)throw e}
  return orden([...g.map(b=>{const x=!b.foto&&o.find(y=>y.foto&&mismo(b,y));return x?junta(b,x):b}),...o.filter(y=>!g.some(b=>mismo(b,y)))])};

// Antes de preguntar se completan los datos del libro elegido; lo que no llegue se queda vacío
export const detalla=async b=>{
  const signal=AbortSignal.timeout(9000),falta=()=>!d.paginas||!d.cats?.length&&!d.sinopsis;let d={autores:b.author?[b.author]:[],cats:[],sinopsis:'',...b,foto:!!b.cover};
  try{
    if(/^g:/.test(d.id)){const x=await google({id:d.id.slice(2)},signal);if(x)d=junta({...d,cats:[]},deGoogle(x))}
    else{const x=((await google({q:`intitle:"${d.title.replace(/"/g,'')}"`+(d.author?` inauthor:"${d.author.replace(/"/g,'')}"`:'')},signal))?.items||[]).map(deGoogle).find(y=>mismo(d,y));if(x){const y=await google({id:x.id.slice(2)},signal);d=junta(d,y?junta(deGoogle(y),x):x)}}
    if(falta()){const ol=d.ol||(/^\/works\//.test(d.id)?d.id:''),l=((await biblio(ol?{q:'key:'+ol,limit:1}:{title:d.title,...(d.author?{author:d.author}:{}),limit:5},signal)).docs||[]).map(x=>deOL(x,d.title)),x=ol?l[0]:l.find(y=>mismo(d,y));if(x)d=junta(d,x)}
  }catch{}
  return d};
