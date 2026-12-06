# Bookata — Rediseño visual y de UX (septiembre 2026)

Origen: prompt de rediseño del propietario del producto. Ejecutado sobre el proyecto existente,
sin reconstruir nada desde cero y sin tocar el logo.

## Reglas no negociables (del prompt)

1. No reconstruir Bookata desde cero. Se trabaja sobre el proyecto actual.
2. No cambiar el logo. Los PNG `logo.png` e `imagotype.png` se usan tal cual; solo cambia su escala.
3. "Ver precio" va junto a la portada y la información principal de cada ficha, nunca al final.

## Decisiones tomadas (ante duda, manda el prompt)

- **Registro visual:** cromado oscuro (cabecera, hero, footer, modulos destacados) y catalogo en claro.
  El logo se lee como marca luminosa sobre fondo oscuro en lugar de competir con una pagina crema.
- **Tipografia:** Outfit (display) + Inter (texto). Sustituye a Fredoka + Nunito, que eran letra de
  burbuja y chocaban con "tipografia moderna" y "no excesivamente infantil" del prompt.
- **Paleta:** indigo profundo + ambar del propio logo. No copia ninguna plataforma.
- **Imagenes de genero y de edad:** mosaicos compuestos con portadas reales del catalogo. No hay banco
  de imagenes y el prompt prohibe inventar contenido.
- **Colecciones:** se construyen mapeando los nombres del punto 14 del prompt a las secciones curadas
  que ya existen en `config.ts`. Las que no tienen equivalente real quedan preparadas pero no se
  renderizan vacias.
- **Nav principal:** Inicio / Por edades / Generos / Colecciones + Buscar, segun el punto 4.
  "Sobre Bookata" y "Como seleccionamos" se conservan en el footer.

## Alcance

Bloque 0  Sistema de diseño (globals.css, layout.tsx)
Bloque 1  Cabecera + buscador (Header.tsx, SearchOverlay.tsx)
Bloque 2  Home (hero, generos, destacados, carruseles de edad, colecciones, ayuda, sobre)
Bloque 3  Tarjeta y carrusel (BookCard, BookCarousel, BookGrid)
Bloque 4  Ficha de libro (Ver precio sobre la pantalla, por que lo recomendamos, relacionados)
Bloque 5  Paginas nuevas (/por-edades, /colecciones) y plantillas de edad y genero
Bloque 6  SEO, rendimiento y verificacion

## Invariantes que no se tocan

- Las 260 URLs existentes.
- `buildPageMetadata` (title, description, canonical, OpenGraph, Twitter) en todas las paginas.
- JSON-LD: WebSite, Organization, Book, ItemList, BreadcrumbList.
- `sitemap.ts`, `robots.ts`, breadcrumbs, un H1 por pagina, alt en todas las portadas.
- `AmazonButton`: la URL `amzn.to`, el `rel="noopener noreferrer nofollow"`, el `target="_blank"`
  y el evento `gtag('click_amazon')`. Solo cambia el estilo.
- Los 243 libros, las 6 edades, los 7 generos y las 65 secciones curadas.

## Resultado (ejecutado 2026-09-01)

277 paginas estaticas generadas (antes 260). Build y lint limpios.

**Verificado sobre el HTML de produccion:**
- 272 paginas HTML, todas con exactamente un H1.
- 0 imagenes sin atributo `alt` (5.329 descriptivos, 847 con `alt=""` en mosaicos
  y fondos decorativos, que es lo correcto para imagenes que no aportan
  informacion).
- 0 paginas sin canonical (salvo el 404, que no debe tenerlo).
- 243/243 enlaces de afiliado identicos a `books.json`, todos con
  `rel="noopener noreferrer nofollow"` y `target="_blank"`.
- 0 enlaces internos rotos.
- 0 URLs de las 247 previas al rediseño se han perdido.
- Sitemap: 271 URLs (11 nuevas).

**Corregido de paso (fallos previos al rediseño):**
- La home no tenia canonical ni OpenGraph: era la unica pagina que no llamaba a
  `buildPageMetadata`.
- `AgeGroupNav.tsx` y `getCoverUrl()` eran codigo muerto. Eliminados.

**Decision revertida durante la ejecucion:**
Se probo un reveal por scroll con `animation-timeline: view()` y cero
JavaScript. Se retiro: en un viewport suficientemente alto, o en una pagina que
no puede desplazarse, la seccion nunca entra en el rango de la animacion y se
queda en opacidad 0 de forma permanente. Ocultar contenido real detras de un
efecto decorativo no compensa. La animacion de entrada se limita a las clases
`.animate-reveal`, que siempre terminan.

## Segunda pasada: los dos puntos que quedaban abiertos

**Nitidez de las portadas (resuelto).** Amazon sirve estas portadas hasta 500 px,
y el catalogo pedia solo 300 px. En una tarjeta de 186 px sobre una pantalla
retina hacen falta 372 px, asi que **todas** las portadas del sitio se estaban
escalando hacia arriba, no solo el hero. Las 243 URLs pasan a `_SX500_`,
verificadas una a una (243/243 devuelven imagen valida), y `resolve-covers.py`
queda actualizado para los libros nuevos. Los bytes que descarga el usuario no
cambian: `next/image` redimensiona al ancho que pide cada dispositivo.

**Hero (resuelto).** `banner-cabecera.png` era 1536x470 y `object-cover` lo
escalaba ~1,5x para cubrir un hero de ~1440x700. Ahora el fondo es
`hero-portadas.jpg`, 2880x1440, compuesto por `scripts/build-hero.py` con 60
portadas reales del catalogo repartidas entre las seis franjas de edad. A esa
resolucion el hero se reduce en cualquier pantalla, nunca se amplia. El muro se
dessatura y se oscurece en el propio generador, porque 60 portadas brillantes
detras de un titular son ruido. Se añadio ademas una banda oscura dedicada
detras de la cabecera: el muro se compone con las portadas que haya en el
catalogo, asi que la legibilidad del nav no puede depender de que la fila
superior salga oscura.

`banner-cabecera.png` se conserva en el repo. Volver a el es cambiar una linea
en `Hero.tsx`.

**Analitica.** Resuelto despues del rediseño: el ID de GA4 de Bookata
(`G-DBKB5VF49W`) esta en `src/lib/analytics.ts` y se usa cuando no existe
`NEXT_PUBLIC_GA_ID`. Ver el CLAUDE.md del repositorio.

## Pendiente / fuera de alcance

- **"Joyas que quiza no conozcas"** queda declarada en `COLLECTIONS` con
  `sections: []`. No se renderiza ni se genera su pagina. Para activarla hay que
  añadir una seccion equivalente en el Excel de origen, nunca eligiendo titulos
  a mano.
