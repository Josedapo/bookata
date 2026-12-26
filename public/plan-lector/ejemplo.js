// Clase inventada para probar: ni los niños ni lo que escriben son reales
const R=[
 ['El personaje que más me ha gustado es la protagonista, porque nunca se rinde aunque todos le digan que no lo va a conseguir.','Yo cambiaría el final para que todos los amigos se reunieran otra vez un año después y celebraran una fiesta enorme.'],
 ['Me ha sorprendido mucho la parte del medio, cuando descubren el secreto, porque yo pensaba que el culpable era otro personaje.','Se lo recomendaría a mi primo, porque le encantan las aventuras y este libro tiene misterio, risas y capítulos cortos.'],
 ['La historia ocurre en un lugar muy especial, lleno de rincones escondidos, donde los niños pueden hacer cosas que en casa no.','Le preguntaría si tuvo miedo aquella noche. Creo que me diría que sí, pero que sus amigos le dieron fuerza.'],
 ['Me parezco un poco a él porque también soy tímido al principio, aunque luego hablo mucho cuando tengo confianza con la gente.','El problema es que nadie les cree, y lo resuelven juntos buscando pistas hasta que los mayores tienen que escucharlos.']];
// En la ESO se escribe de otra manera
const R2=[
 ['La protagonista, porque se equivoca muchas veces y aun así asume lo que ha hecho. Me parece un personaje muy real.','Dejaría el final abierto, para que cada lector decida si se perdonan o si cada uno sigue su camino.'],
 ['El giro de la mitad: creía que ya lo había entendido todo y, de repente, la historia se ve desde otro punto de vista.','A alguien que diga que leer es aburrido. Los capítulos son cortos y el conflicto engancha desde la primera página.'],
 ['En un sitio cerrado donde todos se conocen. Ese ambiente hace que cualquier secreto pese el doble.','Le preguntaría si volvería a hacerlo. Creo que diría que sí, aunque sabiendo lo que iba a perder.'],
 ['Me parezco en que a los dos nos cuesta pedir ayuda. No me parezco en su manera de enfrentarse a los adultos.','El problema es que nadie se atreve a decir la verdad. Lo resuelven cuando alguien da el primer paso.']];
const LI=[
 ['Kika Superbruja',[['Lucía',9.3,'Quiero un libro de hechizos como el suyo.'],['Leo',8.5,'']]],['El Superzorro',[['Mateo',9,'El zorro es muy listo.']]],['Anna Kadabra',[['Valeria',9.6,'¡Tiene un gato mágico!'],['Noa',9,'']]],
 ['El secuestro de la bibliotecaria',[['Hugo',8.2,'Los ladrones acaban leyendo cuentos.']]],['Los Cretinos',[['Adrián',8.8,'Qué asco de barba. Me reí mucho.']]],['El monstruo de colores',[['Irene',9.1,'Yo hoy estoy amarilla, que es alegre.']]],
 ['Sapo y Sepo son amigos',[['Carmen',8.9,'Son amigos de verdad.']]],['Isadora Moon',[['Aitana',9.4,'Es mitad hada y mitad vampira.']]],['El cocodrilo enorme',[['Samuel',8.4,'']]]];
const LE=[
 ['El Hobbit',[['Hugo',9.1,'Tarda en arrancar, pero el viaje merece la pena.'],['Leo',8.4,'']]],['Invisible',[['Lucía',9.5,'Debería leerlo todo el instituto.'],['Noa',9.2,'']]],['Los juegos del hambre',[['Valeria',9,'Lo terminé en dos días.']]],
 ['Donde los árboles cantan',[['Irene',8.3,'Una protagonista que crece de verdad.']]],['Las lágrimas de Shiva',[['Mateo',8.6,'Misterio, fantasmas y familia.']]],['Diario de Ana Frank',[['Carmen',9.4,'Cuesta creer que tuviera nuestra edad.']]],
 ['El príncipe de la niebla',[['Samuel',8.1,'Da miedo sin necesidad de sustos.']]],['Finis Mundi',[['Adrián',7.6,'']]],['Las aventuras de Sherlock Holmes',[['Aitana',8.2,'Intenté resolver los casos antes que él. No pude.']]],
 ['La ladrona de libros',[['Lucía',9.3,'La narradora es la muerte, y funciona.']]],['Rebelión en la granja',[['Leo',8.7,'Parece un cuento de animales, pero no lo es.']]],['Harry Potter',[['Noa',9,'Lo releo todos los veranos.']]],['Fahrenheit 451',[['Hugo',8.5,'Da que pensar sobre las pantallas.']]]];
const L=[
 ['Matilda',[['Lucía',9.5,'Matilda es lista y valiente. ¡Quiero sus poderes!'],['Leo',8.7,'Me ha encantado, es el mejor libro de mi vida.'],['Noa',9,'']]],
 ['Charlie y la fábrica',[['Hugo',9.2,'Dan ganas de comerse el libro entero.'],['Carmen',8,'']]],
 ['Las brujas',[['Valeria',8.8,'Da un poco de miedo, pero no podía parar de leer.']]],
 ['Diario de Greg',[['Mateo',8.5,'Me reí tanto que me riñeron en casa.'],['Samuel',9,'Greg siempre se mete en líos, como yo.']]],
 ['Los Cretinos',[['Adrián',7.5,'Son unos marranos y eso es lo más divertido.']]],
 ['Pippi',[['Irene',8.4,'Pippi hace lo que todos querríamos hacer.']]],
 ['Cuentos por teléfono',[['Aitana',7.2,'La verdad, esperaba más, aunque algunos cuentos son geniales.']]],
 ['El pequeño vampiro',[['Noa',8.1,'Yo también quiero un amigo vampiro.']]],
 ['Historia de una',[['Carmen',9.4,'Lloré con el final, pero es precioso.'],['Aitana',9.1,'']]],
 ['Robot salvaje',[['Leo',9.6,'Un robot que aprende a querer. Precioso.'],['Lucía',9,'']]],
 ['Los Cinco',[['Samuel',6.8,'']]],
 ['El Superzorro',[['Mateo',7.9,'El zorro es más listo que todos los granjeros.']]],
 ['Anna Kadabra',[['Valeria',8.3,'Magia, mascotas y risas. ¡Quiero el siguiente!']]],
 ['El principito',[['Irene',8.9,'Hay que leerlo despacio para entenderlo bien.']]]];
// Los nombres de arriba solo distinguen a once lectores inventados; en la web firma un personaje
const QUIEN=['Lucía','Hugo','Valeria','Mateo','Noa','Leo','Carmen','Adrián','Irene','Samuel','Aitana'];
export const ejemplo={
  llena(c,{personajes,ficha,CATALOGO,PREGUNTAS,nivel=2}){
    let n=0;const per=x=>personajes[QUIEN.indexOf(x)*11%30][0];
    const mete=(b,l,estado)=>{ficha(c,b);if(!c.reco.includes(b.id))c.libros.push({id:b.id,estado});for(const [q,nota,op,avisos=[]] of l){const r=(nivel>2?R2:R)[n%4],p=[[0,1],[2,8],[5,3],[7,6]][n%4];c.resp.push({id:'e'+n++,per:per(q),libro:b.id,nota,op,opE:op&&estado==='pend'?'pend':'ok',avisos,qs:p.map((k,i)=>[PREGUNTAS[k],r[i]]),f:Date.now()})}};
    const tope=c.min+([3,2,0,1,1][nivel]);for(const [t,l] of nivel===0?LI:nivel>2?LE:L){const b=CATALOGO.find(x=>x.title.startsWith(t));if(b)mete(b,l,b.edad<=tope?'ok':'pend');else console.warn('Falta en el catálogo:',t)}
    if(nivel>1)mete(CATALOGO.find(x=>x.title==='Alas de sangre'),[['Hugo',8,'Los dragones son lo mejor.']],'pend');
    mete({id:'m1',title:'El misterio del faro apagado',author:'Título inventado',cover:null},[['Irene',7.5,'']],'pend');
    const m=c.resp.find(r=>r.op.startsWith('Son unos marranos'));if(m)m.avisos=[1];
  }};
