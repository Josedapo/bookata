// Personajes que firman las opiniones en lugar del nombre: animales en Primaria y figuras de la historia desde la ESO. Se elige uno en cada ficha y no queda ligado a nadie.
const L=s=>s.trim().split('|').map(x=>x.split(':'));
const ANIMALES=L('zorro:Zorro|gata:Gata|perro:Perro|oso:Oso|mapache:Mapache|conejo:Conejo|tigre:Tigre|koala:Koala|mono:Mono|panda:Panda|shiba:Perro shiba|nutria:Nutria|perezoso:Perezoso|leon:León|cerdo:Cerdo|rana:Rana|oveja:Oveja|tejon:Tejón|erizo:Erizo|lobo:Lobo|pinguino:Pingüino|ciervo:Ciervo|leopardo:Leopardo|carlino:Carlino|ardilla:Ardilla|buho:Búho|cebra:Cebra|hamster:Hámster|elefante:Elefante|cocodrilo:Cocodrilo');
const HISTORIA=L('cleopatra:Cleopatra|hipatia:Hipatia|anning:Mary Anning|wuzetian:Wu Zetian|juanadearco:Juana de Arco|bonny:Anne Bonny|isabel:Isabel I|lovelace:Ada Lovelace|nefertiti:Nefertiti|sacagawea:Sacagawea|nightingale:Florence Nightingale|shelley:Mary Shelley|catalina:Catalina la Grande|boudica:Boudica|victoria:Reina Victoria|leonardo:Leonardo da Vinci|mozart:Mozart|lincoln:Abraham Lincoln|napoleon:Napoleón|cesar:Julio César|einstein:Einstein|alejandro:Alejandro Magno|shakespeare:Shakespeare|gandhi:Gandhi|vangogh:Van Gogh|newton:Newton|tutankamon:Tutankamón|gengiskan:Gengis Kan|colon:Cristóbal Colón|galileo:Galileo');
export const personajesDe=curso=>curso[0]==='p'?ANIMALES:HISTORIA;
const NOMBRE=Object.fromEntries([...ANIMALES,...HISTORIA]);
export const nombrePj=id=>NOMBRE[id]||'';
export const caraPj=(id,k='')=>NOMBRE[id]?`<img class="cara ${k}" src="personajes/${id}.webp" alt="" width="192" height="192">`:'';
