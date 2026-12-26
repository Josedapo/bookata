// Revisión de textos dentro de la propia web: nada de lo que escriben los niños sale a otros servicios.
// Diccionario: dictionary-es (Hunspell, licencias GPL-3.0 / LGPL-3.0 / MPL-1.1). Antes del lanzamiento, copiarlo a la propia web.
const URL_DIC='https://cdn.jsdelivr.net/npm/dictionary-es@4/index.';
const sin=s=>s.replace(/[áéíóú]/g,c=>'aeiou'['áéíóú'.indexOf(c)]);
export const palabras=s=>(s.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)||[]);

// Palabrotas, insultos y burlas. Se comparan sin tildes, sin letras repetidas y deshaciendo cifras por letras (put4)
const RAICES='put(a|o|as|os|ada|adas|ero|on|ona|illa) hijop(uta|uto|utas) joput\\w* mierd(a|as|oso|osa) coñ(o|azo) joder jod(ido|ida|e|er|ete) follar follad\\w* poll(on|as) gilipoll\\w* capull(o|a|os|as) cabron\\w* cabrea? maric(a|on|ones|as) bollera travelo zorr(on|ona) guarr(a|o|as|os) pendej\\w* ching\\w* culer(o|a) verga pich(a|as) cipote chocho tet(as|ona) cojon\\w* carajo hosti(a|as) cag(ar|ada|arse|on|ona|ate|o) imbecil\\w* idiota\\w* estupid(o|a|os|as) subnormal\\w* retrasad(o|a|os|as) mongol(o|a|os|as) tont(o|a|os|as|aco) bob(o|a|os|as) gord(o|a|os|as|inflon) fe(o|a|os|as) asqueros(o|a|os|as) payas(o|a) inutil\\w* anormal\\w* pring(ao|ado|ada) empollon\\w* cerd(o|a) basura sudaca\\w* negrata\\w* panchit\\w* gitanaz\\w* nazi\\w* matate suicid\\w* porno\\w* sexo\\w* droga(ta|do) ptm hdp ctm tkm? wtf fuck\\w* shit bitch'.split(' ').filter(r=>!/^(cabrea\?|poll\(on|tkm\?)/.test(r));
const FUERTE=/^(put|hijop|joput|mierd|coñ|jod|foll|gilipoll|capull|cabron|maric|boller|travel|pendej|ching|culer|verga|pich|cipot|choch|tet|cojon|caraj|hosti|cag|imbecil|subnormal|retrasad|mongol|sudaca|negrat|panchit|gitanaz|matate|suicid|porno|sexo|ptm|hdp|ctm|wtf|fuck|shit|bitch|idiota|estupid|gilip|guarr|zorr)/;
const reMalas=new RegExp('^(?:'+RAICES.join('|')+')$');
const cifras={0:'o',1:'i',3:'e',4:'a',5:'s',7:'t','@':'a','$':'s'};
const limpia=w=>w.toLowerCase().normalize('NFD').replace(/[\u0300\u0301\u0308]/g,'').normalize('NFC').replace(/[013457@$]/g,c=>cifras[c]).replace(/(.)\1{2,}/g,'$1');
// Las burlas suaves (tonto, feo, gordo…) solo se frenan si se dirigen a alguien («eres…»): «el gato gordo» de un libro sí vale
export const malsonante=s=>{
  const u=s.toLowerCase().replace(/(?<![\p{L}])(?:[\p{L}\d][ .\-_*]){2,}[\p{L}\d](?![\p{L}])/gu,m=>m.replace(/[ .\-_*]/g,'')); // p u t a
  for(const txt of [s,u])for(const m of txt.matchAll(/[\p{L}\p{N}@$]+/gu)){
    if(/^\d+$/.test(m[0]))continue;const w=limpia(m[0]);if(!reMalas.test(w)&&!reMalas.test(w.replace(/(.)\1/g,'$1')))continue;
    if(FUERTE.test(w)||/\b(eres|sois)\s+(\S+\s+){0,2}$/i.test(txt.slice(0,m.index)))return m[0]}
  return null};
export const datoPersonal=s=>/[^\s@]+@[^\s@]+\.\w+|https?:|www\.|(?:\d[\s.-]?){8,}|(^|\s)@\w{3,}/i.test(s);

// Corrector con el diccionario de Hunspell: raíces más reglas de sufijos y prefijos
let dic=null,suf=null,pre=null,mapa=[],reps=[],listo=null;
const lee=(aff,d)=>{
  dic=new Map();suf=new Map();pre=new Map();const cond=new Map();
  const re=(c,fin)=>{if(c==='.')return null;const k=c+fin;if(!cond.has(k))cond.set(k,new RegExp(fin?c+'$':'^'+c));return cond.get(k)};
  for(const l of aff.split('\n')){const p=l.trim().split(/\s+/);
    if(p[0]==='REP'&&p[2])reps.push([p[1],p[2]]);
    if((p[0]!=='SFX'&&p[0]!=='PFX')||p.length<5)continue;
    const [add,cont='']=p[3].split('/'),a=add==='0'?'':add,s=p[0]==='SFX',m=s?suf:pre,r={f:p[1],quita:p[2]==='0'?'':p[2],cont,si:re(p[4],s)};
    m.has(a)?m.get(a).push(r):m.set(a,[r])}
  const ls=d.split('\n');for(let i=1;i<ls.length;i++){const l=ls[i].trim().split(/\s/)[0];if(!l)continue;const [w,f='']=l.split('/');dic.set(w,(dic.get(w)||'')+f+' ')}};
export const cargar=()=>listo??=Promise.all(['aff','dic'].map(x=>fetch(URL_DIC+x).then(r=>{if(!r.ok)throw Error('diccionario');return r.text()}))).then(([a,d])=>lee(a,d)).catch(e=>{listo=null;throw e});
export const usar=lee;
const conSuf=(w,f,n)=>{ // ¿es w una raíz con la marca f (o cualquiera) tras quitar sufijos?
  const t=dic.get(w);if(t!==undefined&&(!f||t.includes(f)))return true;if(n===0)return false;
  for(let k=0;k<Math.min(w.length,14);k++){const rs=suf.get(w.slice(w.length-k));if(!rs)continue;const base=w.slice(0,w.length-k);
    for(const r of rs){if(f&&!r.cont.includes(f))continue;const s=base+r.quita;if(r.si&&!r.si.test(s))continue;if(conSuf(s,r.f,n-1))return true}}
  return false};
const existe=w=>{if(conSuf(w,'',2))return true;
  for(let k=1;k<Math.min(w.length-1,9);k++){const rs=pre.get(w.slice(0,k));if(!rs)continue;for(const r of rs){const s=r.quita+w.slice(k);if(r.si&&!r.si.test(s))continue;const t=dic.get(s);if(t?.includes(r.f))return true;if(conSuf(s,'',2)&&[...suf.values()].length&&raizCon(s,r.f))return true}}
  return false};
const raizCon=(w,pf)=>{for(let k=0;k<Math.min(w.length,14);k++){const rs=suf.get(w.slice(w.length-k));if(rs)for(const r of rs){const s=w.slice(0,w.length-k)+r.quita,t=dic.get(s);if(t&&t.includes(r.f)&&t.includes(pf)&&(!r.si||r.si.test(s)))return true}}return false};
const VALE=new Set('friki frikis manga mangas cómic cómics spoiler spoilers superhéroe superhéroes superheroína thriller ok thrillers guay guays chulo chula chulos chulas chulísimo chulísima molar mola molan mogollón flipar flipante flipado flipada flipé bookata bookatas profe profes cole finde peli pelis tele boli insti súper crack puaj uf uy wow'.split(' '));
// Superlativos (tristísima) y verbos con dos pronombres (dádselo), que el diccionario no trae
const derivada=l=>{let m=l.match(/^(.{2,})ísim(?:[oa]s?|amente)$/u);if(m){const b=m[1],r=[b,b.replace(/qu$/,'c'),b.replace(/gu$/,'g'),b.replace(/c$/,'z'),b.replace(/bil$/,'ble')];return r.some(x=>['','o','a','e'].some(f=>conSuf(x+f,'',2)||conSuf(x.replace(/([aeo])(?=[^aeiou]*$)/,c=>({a:'á',e:'é',o:'ó'}[c]))+f,'',2)))}
  m=l.match(/^(.*[áéíóú].*)(?:se|me|te|nos|os)l[oae]s?$/u);return!!m&&conSuf(sin(m[1]),'',2)};
export const correcta=w=>{const l=w.toLowerCase();return derivada(l)||/\d/.test(w)||VALE.has(l)||/^(ja|je|ji){2,}$/.test(l)||existe(l)||existe(w)||existe(l[0].toUpperCase()+l.slice(1))||/^super./.test(l)&&existe(l.slice(5))||l.includes('-')&&l.split('-').every(correcta)};
// Abreviaturas y faltas muy comunes
const HABIT={k:'que',q:'que',ke:'que',xq:'porque',pq:'porque',porq:'porque',xk:'porque',tb:'también',tmb:'también',tambien:'también',x:'por',d:'de',mui:'muy',aver:'a ver',haver:'haber',avia:'había',abia:'había',havia:'había',aora:'ahora',haora:'ahora',asta:'hasta',iva:'iba',hiba:'iba',ivan:'iban',aprendio:'aprendió',ami:'a mí',osea:'o sea',envez:'en vez',alomejor:'a lo mejor',derrepente:'de repente',enserio:'en serio',sobretodo:'sobre todo',encantao:'encantado',gustao:'gustado',leido:'leído',a:'a'};
const ABC='aeiouáéíóúüñbcdfghjklmnpqrstvwxyz';
const sugiere=w=>{
  const l=w.toLowerCase();if(HABIT[l])return[HABIT[l]];
  const c=new Map(),pon=(s,v)=>{if(s!==l&&s.length&&!(c.get(s)<=v))c.set(s,v)},T={a:'á',e:'é',i:'í',o:'ó',u:'ú',á:'a',é:'e',í:'i',ó:'o',ú:'u'};
  const letras=[...l];letras.forEach((x,i)=>{if(T[x])pon(l.slice(0,i)+T[x]+l.slice(i+1),0)});
  // Confusiones de sonido: b/v, g/j, ll/y, h, z/c, m/n…
  const son=[['b','v'],['v','b'],['g','j'],['j','g'],['ll','y'],['y','ll'],['z','c'],['c','z'],['s','c'],['c','s'],['s','z'],['z','s'],['s','x'],['x','s'],['k','c'],['k','qu'],['n','m'],['m','n'],['h',''],['ge','gue'],['gi','gui'],['r','rr'],['rr','r'],['i','y'],['w','gü'],['n','ñ'],['u','ü'],...reps];
  const base=[l];for(const [a,b] of son)for(let i=l.indexOf(a);i>=0;i=l.indexOf(a,i+1)){const s=l.slice(0,i)+b+l.slice(i+a.length);pon(s,1);base.push(s)}
  for(let i=0;i<=l.length;i++){const s=l.slice(0,i)+'h'+l.slice(i);pon(s,1);base.push(s)}
  for(const b of base.slice(1))[...b].forEach((x,i)=>{if(T[x])pon(b.slice(0,i)+T[x]+b.slice(i+1),1.5);for(const [p,q] of son.slice(0,18))if(b.startsWith(p,i))pon(b.slice(0,i)+q+b.slice(i+p.length),2)});
  for(let i=0;i<l.length;i++){pon(l.slice(0,i)+l.slice(i+1),2.2);if(i)pon(l.slice(0,i-1)+l[i]+l[i-1]+l.slice(i+1),2);for(const x of ABC){pon(l.slice(0,i)+x+l.slice(i+1),3);pon(l.slice(0,i)+x+l.slice(i),2.8)}}for(const x of ABC)pon(l+x,2.8);
  const r=[...c].sort((a,b)=>a[1]-b[1]),o=[];for(const [s,v] of r){if(o.length>=3||o.length&&v>o[0][1]+1)break;if(conSuf(s,'',2)||VALE.has(s))o.push([s,v])}
  if(!o.length)for(let i=2;i<l.length-1;i++)if(existe(l.slice(0,i))&&existe(l.slice(i))){o.push([l.slice(0,i)+' '+l.slice(i)]);break}
  return o.map(x=>x[0])};
// Faltas que forman otra palabra correcta: se detectan por el contexto
const PART='(?:gustado|encantado|leído|leido|sido|estado|hecho|dicho|visto|escrito|sorprendido|decepcionado|parecido|emocionado|aburrido|costado|dado|hecho|tenido|querido|acabado|terminado|recordado|enseñado|enganchado|flipado|molado|puesto|vuelto|muerto|ido|podido|hablado|pasado|llegado|empezado)';
const CONTEXTO=[
 [/\bhaber\s+(?=si\b|que\b|qué\b|cuando\b|cuándo\b)/giu,'a ver '],[/\ba\s+(?=haber\b)/giu,null],
 [new RegExp(`(?<=\\b(?:me|te|se|le|les|nos|lo|la|los|las|no)\\s)a(?=\\s+${PART}\\b)`,'giu'),'ha'],[new RegExp(`(?<=\\b(?:me|te|se|le|les|nos|lo|la|los|las|no|que)\\s)an(?=\\s+${PART}\\b)`,'giu'),'han'],
 [new RegExp(`(?<![\\p{L}])a(?=\\s+(?:sido|hecho|dicho|leído|leido)\\b)`,'giu'),'ha'],[new RegExp(`(?<![\\p{L}])e(?=\\s+(?:sido|hecho|dicho|leído|leido|visto|terminado|acabado|llorado|reído|aprendido|disfrutado|estado|tenido)\\b)`,'giu'),'he'],
 [/(?<![\p{L}])echo(?=\s+(?:de menos))/giu,null],[/(?<=\bh[ae]n?\s)echo(?![\p{L}])/giu,'hecho'],
 [/(?<![\p{L}])ay(?=\s+(?:un|una|unos|unas|que|muchos|muchas|mucho|mucha|algo|personajes|partes|dos|tres)(?![\p{L}]))/giu,'hay'],
 [/(?<![\p{L}])valla(?=\s+(?!metálica|de\b))/giu,'vaya'],[/(?<![\p{L}])mas(?![\p{L}])/giu,'más'],
 [/(?<=(?:^|[^\p{L}])(?:libro|final|historia|todo|cuento|autor|autora|personaje|no|que)\s)esta(?=\s+(?:muy|bien|mal|genial|chul\p{L}+|guay|regular|súper|lleno|llena|escrit\p{L})(?![\p{L}]))/giu,'está'],
 [/(?<=(?:^|[^\p{L}])(?:a|para|por|sin)\s)mi(?=\s*(?:[.,;!?]|$|me\b|no\b))/giu,'mí'],
 [/(?<![\p{L}])(?:el)(?=\s+(?:es|era|tiene|quiere|me|se)\s)/giu,'él'],[/(?<![\p{L}])tu(?=\s+(?:eres|tienes|puedes)(?![\p{L}]))/giu,'tú'],
 [/(?<=(?:^|[^\p{L}])(?:no|yo no|ya no)\s)se(?=\s+(?:si|por|qué|que|cómo|como)(?![\p{L}]))/giu,'sé'],
 [/(?<=(?:^|[^\p{L}])(?:me|te|le|les|nos)\s)(?:encanto|gusto|intereso|emociono|engancho|atrapo|decepciono|sorprendio|aburrio|parecio)(?![\p{L}])/giu,m=>m.slice(0,-1)+'ó']];
// Devuelve las faltas: [{desde, hasta, mal, ideas:[…], nombre}]. «conocidas» son palabras del título y la autoría
export const faltas=(s,conocidas='')=>{
  const ok=new Set(palabras(conocidas.toLowerCase())),r=[];
  for(const [re,bien] of CONTEXTO){if(!bien)continue;for(const m of s.matchAll(re)){const mal=m[0].trimEnd();if(typeof bien==='function'){r.push({desde:m.index,hasta:m.index+mal.length,mal,ideas:[bien(mal)]});continue}r.push({desde:m.index,hasta:m.index+mal.length,mal,ideas:[/^\p{Lu}/u.test(mal)?bien.trim()[0].toUpperCase()+bien.trim().slice(1):bien.trim()]})}}
  for(const m of s.matchAll(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)){
    const w=m[0],i=m.index,l=w.toLowerCase();if(ok.has(l)||r.some(f=>i<f.hasta&&i+w.length>f.desde))continue;
    const ini=/(^|[.!?…¡¿]["»)\s]*)$/.test(s.slice(0,i).trimEnd())||!s.slice(0,i).trim(),may=/^\p{Lu}/u.test(w);
    const alarga=/(.)\1{2,}/u.test(l),h=HABIT[l]&&HABIT[l]!==l;
    if(!h&&!alarga&&correcta(w))continue;
    if(may&&!ini&&!h&&w!==w.toUpperCase())continue; // nombre propio
    const cap=x=>may?x[0].toUpperCase()+x.slice(1):x;
    r.push({desde:i,hasta:i+w.length,mal:w,ideas:(alarga?[l.replace(/(.)\1{2,}/gu,'$1')].filter(correcta):sugiere(w)).map(cap),nombre:may&&!h})}
  return r.sort((a,b)=>a.desde-b.desde)};
// Mayúscula inicial y punto final, que se arreglan solos
export const pule=s=>{s=s.trim().replace(/\s+/g,' ').replace(/\s+([.,;:!?])/g,'$1');if(!s)return s;if(s===s.toUpperCase()&&s.length>8)s=s.toLowerCase();s=s.replace(/^([¡¿"«(]*)(\p{Ll})/u,(m,a,b)=>a+b.toUpperCase()).replace(/([.!?…]\s+[¡¿"«(]*)(\p{Ll})/gu,(m,a,b)=>a+b.toUpperCase());return/[.!?…]["»)]?$/.test(s)?s:s+'.'};
// ¿Se ha escrito algo de verdad o son teclas al azar y palabras repetidas?
export const deVerdad=s=>{const p=palabras(s.toLowerCase());return new Set(p).size>=Math.min(10,p.length*.5)&&(!dic||p.filter(correcta).length>=p.length*.55)};
