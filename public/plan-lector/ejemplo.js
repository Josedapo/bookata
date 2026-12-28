// Clase inventada para probar: ni los niños ni lo que escriben son reales
const LI=[
 ['Kika Superbruja',[['Lucía',9.3],['Leo',8.5]]],['El Superzorro',[['Mateo',9]]],['Anna Kadabra',[['Valeria',9.6],['Noa',9]]],
 ['El secuestro de la bibliotecaria',[['Hugo',8.2]]],['Los Cretinos',[['Adrián',8.8]]],['El monstruo de colores',[['Irene',9.1]]],
 ['Sapo y Sepo son amigos',[['Carmen',8.9]]],['Isadora Moon',[['Aitana',9.4]]],['El cocodrilo enorme',[['Samuel',8.4]]]];
const LE=[
 ['El Hobbit',[['Hugo',9.1],['Leo',8.4]]],['Invisible',[['Lucía',9.5],['Noa',9.2]]],['Los juegos del hambre',[['Valeria',9]]],
 ['Donde los árboles cantan',[['Irene',8.3]]],['Las lágrimas de Shiva',[['Mateo',8.6]]],['Diario de Ana Frank',[['Carmen',9.4]]],
 ['El príncipe de la niebla',[['Samuel',8.1]]],['Finis Mundi',[['Adrián',7.6]]],['Las aventuras de Sherlock Holmes',[['Aitana',8.2]]],
 ['La ladrona de libros',[['Lucía',9.3]]],['Rebelión en la granja',[['Leo',8.7]]],['Harry Potter',[['Noa',9]]],['Fahrenheit 451',[['Hugo',8.5]]]];
const L=[
 ['Matilda',[['Lucía',9.5],['Leo',8.7],['Noa',9]]],
 ['Charlie y la fábrica',[['Hugo',9.2],['Carmen',8]]],
 ['Las brujas',[['Valeria',8.8]]],
 ['Diario de Greg',[['Mateo',8.5],['Samuel',9]]],
 ['Los Cretinos',[['Adrián',7.5]]],
 ['Pippi',[['Irene',8.4]]],
 ['Cuentos por teléfono',[['Aitana',7.2]]],
 ['El pequeño vampiro',[['Noa',8.1]]],
 ['Historia de una',[['Carmen',9.4],['Aitana',9.1]]],
 ['Robot salvaje',[['Leo',9.6],['Lucía',9]]],
 ['Los Cinco',[['Samuel',6.8]]],
 ['El Superzorro',[['Mateo',7.9]]],
 ['Anna Kadabra',[['Valeria',8.3]]],
 ['El principito',[['Irene',8.9]]]];
const LB=[
 ['Frankenstein',[['Hugo',9],['Leo',8.6]]],['1984',[['Lucía',9.4],['Noa',9.1]]],['La metamorfosis',[['Valeria',8.4]]],
 ['Orgullo y prejuicio',[['Irene',9.2],['Aitana',8.9]]],['Fahrenheit 451',[['Mateo',8.8]]],['El camino',[['Carmen',8.5]]],
 ['Maus',[['Samuel',9.5],['Hugo',9.3]]],['El señor de las moscas',[['Adrián',7.9]]],['Persépolis',[['Noa',9]]],
 ['Marina',[['Lucía',8.7]]],['La ladrona de libros',[['Aitana',9.4]]],['Drácula',[['Leo',8.3]]],['Rebelión en la granja',[['Irene',8.8]]]];
// Los nombres de arriba solo distinguen a once lectores inventados; en la web firma un personaje
const QUIEN=['Lucía','Hugo','Valeria','Mateo','Noa','Leo','Carmen','Adrián','Irene','Samuel','Aitana'];
export const ejemplo={
  llena(c,{personajes,ficha,CATALOGO,frases,tonoDe,nivel=2,bach}){
    let n=0;const per=x=>personajes[QUIEN.indexOf(x)*11%30][0];
    const mete=(b,l,estado)=>{ficha(c,b);if(!c.reco.includes(b.id))c.libros.push({id:b.id,estado});for(const [q,nota] of l){const f=frases[tonoDe(nota)];c.resp.push({id:'e'+n,per:per(q),libro:b.id,nota,op:f[n++*3%f.length],f:Date.now()})}};
    const tope=c.min+([3,2,0,1,1][nivel]);for(const [t,l] of bach?LB:nivel===0?LI:nivel>2?LE:L){const b=CATALOGO.find(x=>x.title.startsWith(t));if(b)mete(b,l,b.edad<=tope?'ok':'pend');else console.warn('Falta en el catálogo:',t)}
    if(nivel>1)mete(CATALOGO.find(x=>x.title===(bach?'El resplandor':'Alas de sangre')),[['Hugo',8]],'pend');
  }};
