// Presentación de la portada: qué es Bookata Plan Lector, con el recorrido de un libro
const ESCENAS=[['p5','5.º de Primaria'],['p1','1.º de Primaria'],['p3','3.º de Primaria'],['s1','1.º de la ESO'],['s4','4.º de la ESO']];
export const presenta=`<section class="quees" aria-labelledby="qtit">
  <div class="qtexto"><h2 id="qtit">¿Qué es Bookata Plan Lector?</h2>
    <p class="qlema">Una biblioteca virtual e interactiva que tu alumnado llena con los libros que lee durante el año.</p>
    <p>Cada curso tiene su propia biblioteca tematizada.</p><svg class="qflecha" viewBox="0 0 250 92" aria-hidden="true"><path d="M8 8C18 82 130 98 240 50M214 46.500L240 50L224 71"/></svg></div>
  <div class="qvista" aria-hidden="true">${ESCENAS.map(([k,c],i)=>`<figure style="--i:${i}"><img src="premium/${k}.webp" alt="" width="560" height="443"><figcaption><b>${c}</b></figcaption></figure>`).join('')}</div>
  <ol class="qpasos">
    <li><p><b>1.º</b> En un buscador, escriben el título del libro que acaban de leerse.</p><div class="qmini" aria-hidden="true"><span class="qbusca">Isadora Moon</span></div></li>
    <li><p><b>2.º</b> Demuestran que se lo han leído respondiendo a unas pocas preguntas sobre el libro.</p><div class="qmini" aria-hidden="true"><b>¿Quién escribió este libro?</b><span class="qop si">Harriet Muncaster</span><span class="qop">Roald Dahl</span><span class="qop">Raúl Poveda</span></div></li>
    <li><p><b>3.º</b> Lo puntúan y valoran de forma anónima... ¡Y ya aparece en su biblioteca!</p><div class="qmini qvoto" aria-hidden="true"><img src="personajes/mapache.webp" alt="" width="192" height="192"><b class="qnota">8,7</b><b class="qlibro">Isadora Moon</b><q>Me ha enganchado desde la primera página</q></div></li>
  </ol></section>`;
