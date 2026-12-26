// Clase inventada para probar: ni los niños ni lo que escriben son reales
const R=[
 ['El personaje que más me ha gustado es la protagonista, porque nunca se rinde aunque todos le digan que no lo va a conseguir.','Yo cambiaría el final para que todos los amigos se reunieran otra vez un año después y celebraran una fiesta enorme.'],
 ['Me ha sorprendido mucho la parte del medio, cuando descubren el secreto, porque yo pensaba que el culpable era otro personaje.','Se lo recomendaría a mi primo, porque le encantan las aventuras y este libro tiene misterio, risas y capítulos cortos.'],
 ['La historia ocurre en un lugar muy especial, lleno de rincones escondidos, donde los niños pueden hacer cosas que en casa no.','Le preguntaría si tuvo miedo aquella noche. Creo que me diría que sí, pero que sus amigos le dieron fuerza.'],
 ['Me parezco un poco a él porque también soy tímido al principio, aunque luego hablo mucho cuando tengo confianza con la gente.','El problema es que nadie les cree, y lo resuelven juntos buscando pistas hasta que los mayores tienen que escucharlos.']];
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
export const ejemplo={
  nombres:['Miguel Ángel','Lucía','Hugo','Valeria','Mateo','Noa','Leo','Carmen','Adrián','Irene','Samuel','Aitana'],
  llena(c,{ficha,CATALOGO,PREGUNTAS}){
    let n=0;const al=x=>c.alumnos.find(a=>a.nombre===x).id;
    const mete=(b,l,estado)=>{ficha(c,b);if(!c.reco.includes(b.id))c.libros.push({id:b.id,estado});for(const [q,nota,op,avisos=[]] of l){const r=R[n%4],p=[[0,1],[2,8],[5,3],[7,6]][n%4];c.resp.push({id:'e'+n++,al:al(q),libro:b.id,nota,op,opE:'ok',avisos:avisos.map(al),qs:p.map((k,i)=>[PREGUNTAS[k],r[i]]),f:Date.now()})}};
    for(const [t,l] of L){const b=CATALOGO.find(x=>x.title.startsWith(t));if(b)mete(b,l,b.edad<=c.min?'ok':'pend');else console.warn('Falta en el catálogo:',t)}
    mete(CATALOGO.find(x=>x.title==='Alas de sangre'),[['Hugo',8,'Los dragones son lo mejor.']],'pend');
    mete({id:'m1',title:'El misterio del faro apagado',author:'Título inventado',cover:null},[['Irene',7.5,'']],'pend');
    c.resp.find(r=>r.op.startsWith('Son unos marranos')).avisos=[al('Carmen')];
  }};
