// Presentación de la portada: qué es Bookata Plan Lector, con el recorrido de un libro
const ESCENAS=[['p5','5.º de Primaria'],['p1','1.º de Primaria'],['p3','3.º de Primaria'],['s1','1.º de la ESO'],['s4','4.º de la ESO']];
export const presenta=`<section class="quees" aria-labelledby="qtit">
  <div class="qtexto"><h2 id="qtit">¿Qué es Bookata Plan Lector?</h2>
    <p class="qlema">Una biblioteca virtual que tu alumnado llena con los libros que lee.</p>
    <p>Cada curso tiene su propia biblioteca tematizada.</p><p>Los alumnos añaden sus lecturas, las valoran y pueden descubrir lo que recomiendan sus compañeros y compañeras.</p></div>
  <div class="qvista" aria-hidden="true">${ESCENAS.map(([k,c],i)=>`<figure style="--i:${i}"><img src="premium/${k}.webp" alt="" width="560" height="443"><figcaption><b>${c}</b></figcaption></figure>`).join('')}</div>
  <ol class="qpasos">
    <li><div class="qmini" aria-hidden="true"><span class="qbusca">Isadora Moon</span></div><h3>Busca el libro que ha leído</h3><p>Escribe el título o el autor y lo elige de la lista.</p></li>
    <li><div class="qmini" aria-hidden="true"><b>¿Quién escribió este libro?</b><span class="qop si">Harriet Muncaster</span><span class="qop">Roald Dahl</span></div><h3>Demuestra que lo conoce</h3><p>Responde a unas preguntas fáciles, adaptadas a su curso.</p></li>
    <li><div class="qmini qvoto" aria-hidden="true"><img src="personajes/mapache.webp" alt="" width="192" height="192"><b class="qnota">8,7</b><q>Me ha enganchado desde la primera página</q></div><h3>Lo valora y llega a la estantería</h3><p>Pone una nota del 1 al 10 y elige una opinión. Firma con un personaje, nunca con su nombre.</p></li>
  </ol></section>`;
