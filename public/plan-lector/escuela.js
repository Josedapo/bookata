// Mueble, libros y tablones, comunes a todos los cursos. El decorado de cada curso está en primaria.js, eso.js y bach.js.
// Los huecos de los libros (BALDA, HUECO) vienen de escena.js y no dependen del escenario.
import {taller} from './taller.js?v=1';
import {urlPortada} from './buscador.js?v=1';
import {objetos} from './objetos.js?v=8';
import {carteles} from './carteles.js?v=1';
import {ESCENARIOS} from './escenarios.js?v=3';

// «logo»: imagen del centro (versión premium). Sin ella, el tablón lleva dos carteles.
export const escuela=(curso,{logo}={})=>ctx=>{
  const {THREE,scene,hemi,sun,cv,box,une,wrap,U,Y,ANCHO,HUECO,BALDA,plane,paint,ancho,nitido,V,tubo,barra,talla}=ctx,K=taller(ctx);
  const M=o=>new THREE.MeshStandardMaterial({roughness:.7,envMapIntensity:.5,...o});
  const E=ESCENARIOS[curso]({...ctx,...K}),LAP=E.lap,TIT=E.tit,FR=n=>`${E.peso} ${n}px ${TIT}`;
  scene.background.set(E.cielo);hemi.color.set(E.luz[3]||'#ffffff');hemi.groundColor.set(E.tierra);hemi.intensity=E.luz[0];sun.color.set(E.luz[2]);sun.intensity=E.luz[1];scene.environmentIntensity=.35;
  let z=17;const az=()=>(z=(z*16807)%2147483647)/2147483647;
  const mMina=LAP.map(c=>M({color:c,roughness:.5})),mVir=M({color:'#cfd3da',metalness:.85,roughness:.3,envMapIntensity:2});

  // Pared y suelo
  const muro=new THREE.Mesh(new THREE.PlaneGeometry(70,3.5),E.pared);muro.position.set(15,1.65,-.01);scene.add(muro);
  const suelo=new THREE.Mesh(new THREE.PlaneGeometry(70,8),E.suelo);suelo.rotation.x=-Math.PI/2;suelo.position.set(15,0,3.9);suelo.receiveShadow=true;scene.add(suelo);

  // Fondo de las estanterías: una sola vista seguida que se ve a través de cuatro muebles
  const kp=matchMedia('(pointer:coarse)').matches?1:1.5,vista=E.fondo?null:cv(2048*kp,1138*kp,g=>{g.scale(kp,kp);g.lineCap=g.lineJoin='round';E.vista(g,2048,1138)});
  const fondos=[0,1,2,3].map(i=>{if(E.fondo)return E.fondo;const t=vista.clone();t.repeat.set(306/388/4,1);t.offset.set((i+(1-306/388)/2)/4,0);t.needsUpdate=true;return nitido({map:t})}),fondo=(d,i)=>fondos[i%4];

  // Mueble: las medidas de las baldas son siempre las mismas; cambian los materiales y los remates
  const quieto=(q,m)=>{const o=new THREE.Mesh(q,m);o.castShadow=!m.userData.sinSombra;o.receiveShadow=true;o.userData.fijo=true;return o};
  const cornisas=new Map();
  const tallar=W=>{
    for(const l of cornisas.values())for(const [q] of l)q.dispose();cornisas.clear();
    const ux=W/ANCHO,b=[],w=[],e=[],caja=(l,x0,x1,y0,y1,z0,z1)=>l.push(box((x1-x0)*ux,(y1-y0)*U,z1-z0,(x0+x1)/2*ux,Y((y0+y1)/2),(z0+z1)/2)),listo=(l,y,zz,r)=>l.push(barra(V(-152*ux,Y(y),zz),V(152*ux,Y(y),zz),r*U));
    const k=new THREE.PlaneGeometry(306*ux,862*U).translate(0,Y(550),.012);
    for(const [t] of BALDA.slice(0,-1)){caja(b,-152,152,t,t+12,.015,.312);listo(e,t+6,.312,6)}
    caja(b,-152,152,974,986,.015,.32);caja(w,-168,168,984,1037,0,.335);
    for(const m of [-1,1])caja(b,m*158-7,m*158+7,118,984,0,.322);
    caja(w,-168,168,1,123,.02,.35);caja(w,-194,194,-38,4,.02,.33);
    return{W,k,b:une(b),x:[[une(w),E.frente],[une(e),E.canto],...K.pieza(l=>E.mueblePlus?.(l,304*ux,W))]}};

  // Columnas: cada escenario da una o varias, que se van turnando
  const COL=E.postes.map(f=>K.pieza(f));
  const poste=n=>{const g=new THREE.Group();for(const [q,m] of COL[(n%COL.length+COL.length)%COL.length])g.add(quieto(q,m));return g};
  const cornisa=(g,w,i,n=7)=>{const medio=n===4,k=(medio?'m':'')+i%2;if(!cornisas.has(k))cornisas.set(k,K.pieza(l=>E.cornisa(l,w,i%2,medio)));for(const [q,m] of cornisas.get(k))g.add(quieto(q,m))};

  // Rótulo
  const rotulo=()=>map=>nitido({map});
  const pinta=(g,w,h,d,letra,l)=>{
    const c=E.rotulo[d.mural!==undefined?'mural':d.reco?'reco':'clase'];g.lineCap=g.lineJoin='round';E.placa(g,w,h,c);
    g.textAlign='center';g.textBaseline='middle';g.font=FR(letra);g.fillStyle=c[1];if(c[3]){g.shadowColor=c[3];g.shadowBlur=letra*.32}
    for(let k=0;k<(c[3]?2:1);k++)l.forEach((t,i)=>g.fillText(t,w/2,h*.525+(i-(l.length-1)/2)*letra*1.04,ancho(d)));g.shadowBlur=0};

  // Libro y portada dibujada para los que no tienen imagen
  const c3=(w,h,d,x,y,zz)=>new THREE.BoxGeometry(w,h,d).translate(x,y,zz);
  const libro=THREE.mergeGroups([new THREE.PlaneGeometry(1,1).translate(0,0,.502),une([c3(1,1,.13,0,0,.43),c3(1,1,.13,0,0,-.43),c3(.035,1,.74,-.4825,0,0)]),c3(.945,.965,.73,.004,0,0).toNonIndexed()].map(g=>g.index?g.toNonIndexed():g)),paginas=M({color:'#fff6df',roughness:1});
  const TINT=['#d8433b','#1d86b8','#2f9a57','#7a53bf','#e27a1f','#c23a78'],imgL=new THREE.TextureLoader().setCrossOrigin('anonymous');
  const tono=b=>TINT[[...b.title].reduce((a,c)=>a+c.charCodeAt(0),0)%6];
  const blank=b=>cv(340,512,(g,w,h)=>{const c=tono(b);g.fillStyle=c;g.fillRect(0,0,w,h);g.fillStyle='#ffffff26';g.beginPath();g.arc(w*.85,h*.86,150,0,7);g.fill();g.beginPath();g.arc(w*.1,h*.66,80,0,7);g.fill();
    g.fillStyle='#fffdf3';g.beginPath();g.roundRect(22,34,w-44,h*.56,26);g.fill();g.fillStyle='#22304d';g.textAlign='center';g.textBaseline='middle';let n=48,l;do{g.font=`600 ${n}px ${TIT}`;l=wrap(g,b.title,w-84);n-=3}while(n>24&&(l.length>5||l.some(t=>g.measureText(t).width>w-80)));
    l.slice(0,6).forEach((t,i)=>g.fillText(t,w/2,34+h*.28+(i-(l.length-1)/2)*(n+8),w-76));g.fillStyle='#fff';g.font=`500 28px ${TIT}`;wrap(g,b.author||'',w-60).slice(0,2).forEach((t,i)=>g.fillText(t,w/2,h-104+i*34,w-50))});
  const medio=i=>{const c=document.createElement('canvas');c.width=c.height=1;const g=c.getContext('2d'),o=new THREE.Color('#555');try{g.drawImage(i,0,0,1,1);const [x,y,q]=g.getImageData(0,0,1,1).data;o.setRGB(x/255,y/255,q/255,THREE.SRGBColorSpace).multiplyScalar(.7)}catch{}return o};
  const cover=b=>{const map=blank(b),c={mat:nitido({map}),tela:M({color:tono(b),roughness:.8}),ar:.665,fit:new Set()};
    if(urlPortada(b.cover))imgL.load(urlPortada(b.cover),t=>{const i=t.image;if(i.width<20)return;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;map.dispose();c.mat.map=t;c.tela.color.copy(medio(i));c.ar=Math.min(1.05,Math.max(.56,i.width/i.height));c.fit.forEach(f=>f());paint()},undefined,()=>{});
    return c};

  // Nota media en una pegatina redonda, y sello de los libros que esperan al profe
  const placa=k=>M({transparent:true,roughness:.5,map:cv(256,150,(g,w,h)=>{g.fillStyle='#ffc527';g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=10;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#3a2600';g.textAlign='center';g.textBaseline='middle';g.font=`700 100px ${TIT}`;g.fillText(k,w/2,h*.55)})});
  const sello=nitido({transparent:true,map:cv(470,150,(g,w,h)=>{g.fillStyle='#fff';g.beginPath();g.roundRect(4,4,w-8,h-8,34);g.fill();g.fillStyle='#ef5a4b';g.beginPath();g.roundRect(14,14,w-28,h-28,26);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 54px ${TIT}`;g.fillText('Solo lo ves tú',w/2,h*.53,w-50)})});

  // Tablones, de medio tramo: dos carteles del cole y, debajo, dos mochilas colgadas
  const corcho=cv(256,768,(g,w,h)=>{g.fillStyle=E.corcho[0];g.fillRect(0,0,w,h);for(let i=0;i<4500;i++){g.fillStyle=E.corcho[1+i%4]+'88';g.beginPath();g.ellipse(az()*w,az()*h,1+az()*3,1+az()*2,az()*3,0,7);g.fill()}});
  const mCor=M({map:corcho,roughness:1});
  const CARTEL=carteles({nitido,cv,TIT,LAP,az}),hechos={},cartel=n=>hechos[n]??=CARTEL[n]();
  const SITIO=E.carteles.map(([a,b],i)=>[[a,-2,250,114,i%2?.03:-.03],[b,2,470,114,i%2?-.03:.03]]);
  // Placa recta con el logo del centro: recorta los márgenes de la imagen y la encaja en un cuadrado blanco
  const mLogo=logo&&nitido({map:cv(768,768,(g,w)=>{g.fillStyle='#fff';g.fillRect(0,0,w,w)})});
  if(logo){const im=new Image();im.onload=()=>{
    const w=im.naturalWidth,h=im.naturalHeight,k=Math.min(1,600/Math.max(w,h)),c=document.createElement('canvas'),a=c.width=Math.max(1,Math.round(w*k)),b=c.height=Math.max(1,Math.round(h*k)),q=c.getContext('2d',{willReadFrequently:true});q.fillStyle='#fff';q.fillRect(0,0,a,b);q.drawImage(im,0,0,a,b);
    const p=q.getImageData(0,0,a,b).data;let x0=a,x1=0,y0=b,y1=0;for(let y=0;y<b;y++)for(let x=0;x<a;x++){const i=(y*a+x)*4;if(p[i]+p[i+1]+p[i+2]<720){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}}
    if(x1<=x0||y1<=y0){x0=y0=0;x1=a-1;y1=b-1}
    const lw=(x1-x0+1)/k,lh=(y1-y0+1)/k,e=640/Math.max(lw,lh),g=mLogo.map.image.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,x0/k,y0/k,lw,lh,384-lw*e/2,384-lh*e/2,lw*e,lh*e);mLogo.map.needsUpdate=true;paint()};im.src=logo}
  const chin=new THREE.SphereGeometry(.017,14,10),mChin=LAP.map(c=>M({color:c,roughness:.3}));
  // Mochila colgada
  const forma=(w,h,q)=>{const s=new THREE.Shape(),a=w/2,b=h/2;s.moveTo(-a+q,-b);s.lineTo(a-q,-b);s.quadraticCurveTo(a,-b,a,-b+q);s.lineTo(a,b-q*1.8);s.quadraticCurveTo(a,b,a-q*1.8,b);s.lineTo(-a+q*1.8,b);s.quadraticCurveTo(-a,b,-a,b-q*1.8);s.lineTo(-a,-b+q);s.quadraticCurveTo(-a,-b,-a+q,-b);return s};
  const mo1=une([talla(forma(.25,.33,.045),0,.12,.02),tubo([V(-.035,.16,.05),V(-.03,.21,.05),V(.03,.21,.05),V(.035,.16,.05)],.009)]),mo2=talla(forma(.19,.14,.03),.1,.155,.014).translate(0,-.07,0),mo3=barra(V(-.085,.035,.124),V(.085,.035,.124),.005);
  const mochila=(a,b)=>{const g=new THREE.Group();for(const [q,c] of [[mo1,a],[mo2,b],[mo3,5]]){const o=new THREE.Mesh(q,c===5?mVir:mMina[c]);o.castShadow=o.receiveShadow=true;o.userData.fijo=true;g.add(o)}return g};
  // Mochila de cuerdas, colgada de la primera percha
  const saco=(()=>{const s=new THREE.Shape();s.moveTo(-.07,-.16);s.quadraticCurveTo(0,-.168,.07,-.16);s.quadraticCurveTo(.09,-.158,.09,-.135);s.quadraticCurveTo(.098,-.03,.074,.03);s.quadraticCurveTo(.045,.052,.036,.062);s.quadraticCurveTo(.05,.078,.056,.092);s.quadraticCurveTo(.028,.084,0,.092);s.quadraticCurveTo(-.028,.084,-.056,.092);s.quadraticCurveTo(-.05,.078,-.036,.062);s.quadraticCurveTo(-.045,.052,-.074,.03);s.quadraticCurveTo(-.098,-.03,-.09,-.135);s.quadraticCurveTo(-.09,-.158,-.07,-.16);
    const geo=talla(s,.005,.075,.016),tela=M({color:LAP[4],roughness:.85}),cuerda=M({color:'#fffaf0',roughness:.8}),lados=[-1,1].map(k=>tubo([V(0,.158,.045),V(k*.018,.11,.078),V(k*.03,.066,.082),V(k*.07,.02,.084),V(k*.094,-.06,.07),V(k*.082,-.142,.062)],.0045)),cu=une([...lados,tubo([V(-.038,.062,.078),V(0,.058,.086),V(.038,.062,.078)],.005),...[-1,1].map(k=>new THREE.SphereGeometry(.009,12,10).translate(k*.08,-.143,.066))]);
    const pli=nitido({transparent:true,map:cv(256,256,(g,w)=>{g.clearRect(0,0,w,w);g.lineCap='round';for(const [a,c,d,q] of [[92,62,120,7],[110,96,150,6],[128,130,104,7],[146,164,150,6],[164,196,120,7]]){g.strokeStyle='#0000002b';g.lineWidth=q;g.beginPath();g.moveTo(a,34);g.quadraticCurveTo(a,60,c,d);g.stroke();g.strokeStyle='#ffffff38';g.lineWidth=q*.6;g.beginPath();g.moveTo(a+6,36);g.quadraticCurveTo(a+6,62,c+7,d-6);g.stroke()}})});
    return()=>{const g=new THREE.Group();for(const [q,m] of [[geo,tela],[cu,cuerda]]){const o=new THREE.Mesh(q,m);o.castShadow=o.receiveShadow=true;o.userData.fijo=true;g.add(o)}const b=new THREE.Mesh(plane,pli);b.scale.set(.18,.18,1);b.position.set(0,-.005,.0765);b.userData.fijo=true;g.add(b);return g}})();
  const cubo=new THREE.BoxGeometry(1,1,1),perch=new THREE.CylinderGeometry(.009,.009,.09,12).rotateX(Math.PI/2);
  const mural=(g,W,n)=>{
    const ux=W/ANCHO,k=n%4,pon=(q,m,x,y,zz,sx=1,sy=1,sz=1,rz=0)=>{const o=quieto(q,m);o.position.set(x,y,zz);o.scale.set(sx,sy,sz);o.rotation.z=rz;g.add(o);return o};
    pon(plane,E.tabique||E.pared,0,Y(500),.01,W/2,1075*U);pon(cubo,E.marco||E.mueble,0,Y(362),.03,142*ux,470*U,.04);pon(plane,mCor,0,Y(362),.052,126*ux,450*U);pon(cubo,E.frente,0,Y(62),.18,164*ux,122*U,.33);pon(cubo,E.frente,0,Y(-17),.17,W/2,42*U,.32);
    SITIO[k].forEach(([c,x,y,w,a],i)=>{if(logo&&!i){const an=Math.min(118*ux,118*U*1.3);pon(cubo,mVir,0,Y(240),.058,an+.014,an+.014,.016);pon(plane,mLogo,0,Y(240),.0672,an,an);return}const an=Math.min(w*ux,w*U*1.12),al=an*700/512;pon(plane,cartel(c),x*ux,Y(y),.06+i*.002,an,al,1,a);pon(chin,mChin[(i*2+k)%6],x*ux,Y(y)+al/2-.004,.07)});
    pon(cubo,E.marco||E.mueble,0,Y(660),.04,142*ux,26*U,.05);for(const [i,x] of [-34,34].entries()){pon(perch,mVir,x*ux,Y(662),.09);const m=!n&&!i?saco():mochila([1,2,3,4,5,0,2,1][i+k*2],[0,5,0,1,2,3,4,5][i+k*2]);m.scale.setScalar(!n&&!i?1:.72);m.position.set(x*ux,Y(662)-.155,.07);m.rotation.z=[.03,-.03][i];g.add(m)}
    pon(cubo,E.frente,0,Y(1012),.02,W/2,50*U,.03)};

  E.objetos(objetos({...ctx,...K,LAP,TIT}));
  return{tallar,mueble:E.mueble,fondo,poste,cornisa,mural,libro,paginas,cover,placa,sello,FR,pinta,rotulo,nota:[.088,.05]};
};
