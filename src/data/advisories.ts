/**
 * "Antes de comprarlo": content advisories shown on some book pages, keyed by book slug.
 * The wording is the product owner's: do not reword it or add a book without their say.
 */
export interface Advisory {
  paragraphs: string[];
  recommendation: string;
}

export const ADVISORIES: Record<string, Advisory> = {
  "alas-de-sangre": {
    paragraphs: [
      "Esta novela contiene escenas sexuales explícitas, violencia frecuente y bastante gráfica, muertes y lenguaje muy directo. También aparecen referencias al consumo de alcohol y sustancias.",
      "Aunque su ambientación fantástica pueda atraer a lectores jóvenes, sus contenidos están más próximos a la fantasía romántica adulta.",
    ],
    recommendation: "lectura a partir de los 16 años.",
  },
  "damian-un-secreto-oscuro-y-perverso": {
    paragraphs: [
      "Es una historia de ambiente oscuro que incluye situaciones inquietantes, violencia y elementos sangrientos. Su argumento aborda secretos, comportamientos perturbadores y una verdad bastante macabra.",
      "No es una novela juvenil convencional ni una lectura especialmente ligera. Conviene tener en cuenta su tono antes de recomendarla a lectores más jóvenes.",
    ],
    recommendation: "lectura a partir de los 16 años.",
  },
  "ready-player-one": {
    paragraphs: [
      "Detrás de su emocionante aventura de videojuegos y realidad virtual encontramos algunos contenidos adultos: lenguaje malsonante, referencias sexuales y escenas de violencia.",
      "Es una novela muy entretenida, especialmente para los amantes de los videojuegos y la cultura popular, pero algunos de sus contenidos pueden resultar poco apropiados para los lectores más jóvenes.",
    ],
    recommendation: "lectura a partir de los 14 años.",
  },
  "asesinato-para-principiantes": {
    paragraphs: [
      "La novela gira alrededor de un asesinato y una investigación que va descubriendo secretos cada vez más oscuros. Incluye temas como la muerte, la violencia, situaciones de peligro y cuestiones delicadas relacionadas con las relaciones personales.",
      "Su argumento es absorbente, pero conviene tener presente que no estamos ante un misterio infantil, sino ante un thriller juvenil con temas adultos.",
    ],
    recommendation: "lectura a partir de los 14 años.",
  },
  "las-ventajas-de-ser-un-marginado": {
    paragraphs: [
      "Una novela que aborda con sensibilidad la adolescencia, la amistad, la soledad y la búsqueda de identidad. Sin embargo, también trata asuntos delicados como el suicidio, los traumas, los abusos sexuales, el consumo de alcohol y drogas y las primeras experiencias sexuales.",
      "Puede ser una lectura muy enriquecedora, pero algunos de sus temas requieren cierta madurez emocional y pueden resultar difíciles para determinados lectores.",
    ],
    recommendation: "lectura a partir de los 14 años.",
  },
  "antes-de-diciembre": {
    paragraphs: [
      "Esta historia romántica está ambientada en el mundo universitario y aborda las relaciones sentimentales, las relaciones abiertas y las primeras experiencias amorosas y sexuales.",
      "Incluye escenas sexuales explícitas y situaciones relacionadas con las relaciones de pareja que conviene conocer antes de recomendarla a adolescentes más jóvenes.",
    ],
    recommendation: "lectura a partir de los 15-16 años.",
  },
};
