// Preguntas para comprobar que se conoce el libro. Solo se usan datos de su ficha (autoría, páginas, materias y sinopsis): si un dato falta, esa pregunta no se hace.
import {CATALOGO,plano} from './libros.js?v=4';
// [tema, para los pequeños, para los mayores, palabras que lo demuestran en la ficha, ¿sirve de opción falsa?: 2 siempre, 1 solo con una ficha completa]
const TEMAS=[
 ['magia','Magia, hadas o brujas','Fantasía y magia',/\b(magia|magic|hechi\w+|bruj\w+|hadas?|fair(?:y|ies)|witch(?:es)?|wizards?|mag[oa]s?|fantasy|fantasia|literatura fantastica|novela fantastica|dragon(?:es|s)?|vampir\w*|unicorn\w*)\b/g,1],
 ['misterio','Un misterio con pistas','Misterio e investigación',/\b(detectiv\w*|misterios?|myster(?:y|ies)|asesinat\w*|asesin[oa]s?|murder|crim(?:en|enes|e|es)|enigmas?|sospechos\w*|thrillers?)\b/g,1],
 ['espacio','Naves, robots o planetas','Ciencia ficción',/\b(ciencia ficcion|science fiction|espacial(?:es)?|extraterrestres?|aliens?|robots?|astronautas?|planetas?|distop\w*|dystop\w*)\b/g,1],
 ['humor','Cosas de risa','Humor',/\b(humor|humoristic\w*|humorous|comedias?|carcajadas?|risas?|jokes)\b/g,0],
 ['animales','Animales','Animales',/\b(animal(?:es|s)?|perr[oa]s?|gat[oa]s?|dogs?|cats?|osos?|bears?|raton(?:es)?|mice|caballos?|horses?|zorros?|foxes)\b/g,0],
 ['miedo','Fantasmas y sustos','Terror',/\b(terror|horror|fantasmas?|ghosts?|zombis?|zombies?)\b/g,0],
 ['cole','Cosas del cole','La vida en el instituto o la escuela',/\b(schools?|colegios?|escuelas?|escolar(?:es)?|instituto|bullying)\b/g,0],
 ['historia','Cosas de hace muchos años','Hechos de otra época histórica',/\b(historical|historic[oa]s?|edad media|middle ages|holocaust\w*|world war|guerra mundial|guerra civil|nazis?|antigua roma)\b/g,0],
 ['amor','Dos personas que se enamoran','Una historia de amor',/\b(romance|romantic[oa]s?|love|enamora\w*|amor)\b/g,0],
 ['amigos','Amigos y familia','La amistad y la familia',/\b(friendship|friends|amistad|amig[oa]s|famil(?:y|ies|ia|ias))\b/g,0],
 ['aventuras','Un viaje con aventuras','Aventuras',/\b(aventuras?|adventures?|adventurers|expedicion|piratas?|pirates)\b/g,0],
 ['deporte','Fútbol y otros deportes','El deporte de competición',/\b(futbol|futbolistas?|soccer|deport\w+|sports?|baloncesto|basketball|tenis|atlet\w+)\b/g,2],
 ['cocina','Recetas de cocina','Recetas y técnicas de cocina',/\b(cocin\w+|recetas?|cook\w*|chef|gastronom\w+|cakes?|pasteler\w+)\b/g,2],
 ['musica','Aprender a tocar el piano','Aprender a tocar un instrumento',/\b(music\w*|piano|guitarra|orquesta|instrumentos?|cancion(?:es)?)\b/g,2],
 ['plantas','Cuidar un huerto','Cuidar un huerto o un jardín',/\b(huert\w*|jardin\w*|garden\w*|plantas?|plants?|flores)\b/g,2],
 ['coches','Coches de carreras','Carreras de coches y motores',/\b(coches?|cars?|automovil\w*|motor(?:es)?|carreras?|racing)\b/g,2]];
const TX=[
 {autor:'¿Quién ha escrito este libro?',largo:'¿Este libro es corto o largo?',tema:'¿De qué trata este libro?',op:['Corto: menos de 100 páginas','Mediano: entre 100 y 300 páginas','Largo: más de 300 páginas']},
 {autor:'¿Quién escribió este libro?',largo:'¿Más o menos cómo de largo es este libro?',tema:'¿De qué trata, sobre todo, este libro?',op:['Menos de 100 páginas','Entre 100 y 300 páginas','Más de 300 páginas']},
 {autor:'¿Quién es el autor o la autora de este libro?',largo:'¿Qué extensión aproximada tiene este libro?',tema:'Según su ficha, ¿qué tema aparece en este libro?',op:['Menos de 100 páginas','Entre 100 y 300 páginas','Más de 300 páginas']}];
const baraja=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=crypto.getRandomValues(new Uint32Array(1))[0]%(i+1);[l[i],l[j]]=[l[j],l[i]]}return l};
const etapa=c=>c==='p1'||c==='p2'?0:c[0]==='p'?1:2;

export const preguntas=(b,curso)=>{
  const e=etapa(curso),t=TX[e],out=[],suyos=[...new Set([b.author,...(b.autores||[])].filter(Boolean))];
  if(suyos.length){
    // Las opciones falsas son autores de verdad de libros para una edad parecida
    const no=suyos.map(plano),ap=no.map(a=>a.split(' ').pop()),otros=[...new Set(CATALOGO.filter(c=>e===0?c.edad<=8:e===1?c.edad>=7&&c.edad<=12:c.edad>=11).map(c=>c.author))].filter(a=>a&&a!=='Anónimo'&&!no.includes(plano(a))&&!ap.includes(plano(a).split(' ').pop()));
    const f=baraja(otros).slice(0,2);if(f.length===2)out.push({t:'autor',q:t.autor,ops:baraja([[suyos[0],1],...f.map(x=>[x,0])])})}
  if(b.paginas>0){
    // Cerca de 100 o de 300 páginas valen los dos tramos: cambia de una edición a otra
    const n=b.paginas,ok=[n<115,n>=88&&n<=335,n>265];out.push({t:'largo',q:t.largo,ops:t.op.map((x,i)=>[x,+ok[i]])})}
  const cats=plano((b.cats||[]).join(' | ')),sin=plano(b.sinopsis),tit=plano(b.title),cuenta=(s,re)=>(s.match(re)||[]).length;
  if(cats||sin){
    const p=TEMAS.map(x=>({x,v:(cuenta(cats,x[3])*2+cuenta(sin,x[3]))*(x[0]==='amigos'||x[0]==='aventuras'?.6:1),algo:cuenta(cats+' '+sin+' '+tit,x[3])>0})),si=p.filter(o=>o.v>0).sort((a,b)=>b.v-a.v)[0],rica=e&&((b.cats||[]).length>=10||(b.cats||[]).length>=4&&sin.length>200);
    if(si){const no=n=>baraja(p.filter(o=>!o.algo&&o.x[4]===n)),f=[...(rica?no(1).slice(0,1):[]),...no(2)].slice(0,2);if(f.length===2)out.push({t:'tema',q:t.tema,ops:baraja([si,...f].map(o=>[o.x[e===2?2:1],+(o===si)]))})}}
  return out};
export const supera=(aciertos,total)=>aciertos>=Math.min(2,total);
