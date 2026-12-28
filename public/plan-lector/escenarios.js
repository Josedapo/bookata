// Un escenario por curso. Primaria está en primaria.js y la ESO en eso.js y Bachillerato en bach.js.
import * as P from './primaria.js?v=1';
import * as S from './eso.js?v=2';
import * as H from './bach.js?v=1';
import {videoclub} from './videoclub.js?v=1';
export const ESCENARIOS={p1:P.bosque,p2:P.mar,p3:P.pirata,p4:P.cocina,p5:P.nave,p6:P.castillo,s1:S.nuevaYork,s2:videoclub,s3:S.tren,s4:S.tokio,b1:H.paris,b2:H.universidad};
export const escenarioDe=k=>ESCENARIOS[k]?k:'p5';
// Tono general de las ventanas y tipo de letra: 1 y 2, primaria; 3 y 4, ESO y Bachillerato
export const nivelDe=k=>({p1:0,p2:0,p3:1,p4:1,p5:2,p6:2,s1:3,s2:3,s3:4,s4:4,b1:4,b2:4})[k]??2;
