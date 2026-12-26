// Decorado de biblioteca escolar para escena.js. Los colores y las piezas de cada curso están en ambientes.js.
import {objetosCole} from './objetos.js?v=7';
import {carteles} from './carteles.js?v=1';
import {AMBIENTES} from './ambientes.js?v=2';

export const escuela=nivel=>({THREE,scene,hemi,sun,prop,cv,box,mesh,une,wrap,U,Y,ANCHO,HUECO,BALDA,plane,paint,ancho,nitido,V,tubo,barra,talla})=>{
  const E=AMBIENTES[nivel],LAP=E.lap;
  const M=o=>new THREE.MeshStandardMaterial({roughness:.7,envMapIntensity:.5,...o}),TIT=E.tit,FR=n=>`${E.peso} ${n}px ${TIT}`;
  scene.background.set(E.cielo);hemi.color.set('#ffffff');hemi.groundColor.set(E.tierra);hemi.intensity=E.luz[0];sun.color.set(E.luz[2]);sun.intensity=E.luz[1];scene.environmentIntensity=.35;
  let z=17;const az=()=>(z=(z*16807)%2147483647)/2147483647;

  // Madera, pintada en lienzo para no depender de otras webs
  const haya=cv(512,512,(g,w,h)=>{g.fillStyle=E.madera[0];g.fillRect(0,0,w,h);for(let i=0;i<420;i++){const y=az()*h;g.strokeStyle=E.madera[1+i%3];g.lineWidth=.6+az()*2.4;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+az()*14-7,w*.6,y+az()*14-7,w,y);g.stroke()}for(let i=0;i<500;i++){g.fillStyle=E.madera[4];g.fillRect(az()*w,az()*h,4+az()*9,1)}});
  haya.wrapS=haya.wrapT=THREE.RepeatWrapping;
  // Dibujo del fondo de las estanterías
  const DIBUJO={liso:(g,w,h)=>{const a=g.createLinearGradient(0,0,w,0);a.addColorStop(0,'#0003');a.addColorStop(.5,'#ffffff12');a.addColorStop(1,'#0003');g.fillStyle=a;g.fillRect(0,0,w,h)},
    puntos:g=>{g.fillStyle='#ffffff2b';for(let y=0;y<10;y++)for(let x=0;x<5;x++){g.beginPath();g.arc(26+x*51+(y%2)*25,26+y*51,5,0,7);g.fill()}},
    rayas:(g,w,h)=>{g.fillStyle='#ffffff1c';for(let x=0;x<w;x+=32)g.fillRect(x,0,14,h)},
    picos:(g,w)=>{g.strokeStyle='#ffffff48';g.lineWidth=6;g.lineJoin='round';for(let y=24;y<520;y+=51){g.beginPath();for(let x=0;x<=8;x++)g.lineTo(x*w/8,y+(x%2?16:0));g.stroke()}},
    nubes:g=>{g.fillStyle='#ffffff8c';for(let y=0;y<5;y++)for(let x=0;x<2;x++){const X=60+x*128+(y%2)*40,Y=54+y*102;if((x+y)%2){g.beginPath();for(let i=0;i<10;i++)g.lineTo(X+Math.cos(i*.628-1.57)*(i%2?6:14),Y+Math.sin(i*.628-1.57)*(i%2?6:14));g.fill()}else{g.beginPath();for(const [a,b,q] of [[-18,4,11],[0,-3,16],[18,4,11]]){g.moveTo(X+a+q,Y+b);g.arc(X+a,Y+b,q,0,7)}g.fill()}}}};
  const madera=M({map:haya,roughness:.55}),blanco=M({color:E.canto,roughness:.45});
  const pinta1=c=>M({map:cv(256,512,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);DIBUJO[E.dibujo](g,w,h)}),roughness:.85,envMapIntensity:.2});
  const fondos=E.fondos.map(pinta1),fondo=(d,i)=>fondos[d.reco?1:[0,2,3,4,5][i%5]];

  // Suelo de tarima
  const tar=cv(1024,1024,(g,w,h)=>{for(let y=0;y<8;y++)for(let x=-1;x<4;x++){const X=x*300+(y%2)*150+az()*20,c=E.suelo[Math.floor(az()*4)];g.fillStyle=c;g.fillRect(X,y*128,320,128);for(let i=0;i<26;i++){g.fillStyle='#9c6a3620';g.fillRect(X,y*128+az()*128,320,1+az()*2)}g.fillStyle=E.junta;g.fillRect(X,y*128,2.5,128)}for(let y=0;y<8;y++){g.fillStyle=E.junta;g.fillRect(0,y*128,w,2.5)}});
  tar.wrapS=tar.wrapT=THREE.RepeatWrapping;tar.repeat.set(34,4.5);
  const suelo=new THREE.Mesh(new THREE.PlaneGeometry(60,8),M({map:tar,roughness:.6}));suelo.rotation.x=-Math.PI/2;suelo.position.z=3.9;suelo.receiveShadow=true;scene.add(suelo);

  // Mueble
  const tallar=W=>{
    const ux=W/ANCHO,b=[],w=[],caja=(l,x0,x1,y0,y1,z0,z1)=>l.push(box((x1-x0)*ux,(y1-y0)*U,z1-z0,(x0+x1)/2*ux,Y((y0+y1)/2),(z0+z1)/2)),listo=(l,y,zz,r)=>l.push(barra(V(-152*ux,Y(y),zz),V(152*ux,Y(y),zz),r*U));
    const k=new THREE.PlaneGeometry(306*ux,862*U).translate(0,Y(550),.012);
    for(const [t] of BALDA.slice(0,-1)){caja(b,-152,152,t,t+12,.015,.312);listo(b,t+6,.312,6)}
    caja(b,-152,152,974,986,.015,.32);caja(w,-168,168,984,1037,0,.335);
    for(const m of [-1,1])caja(b,m*158-7,m*158+7,118,984,0,.322);
    caja(b,-168,168,1,123,.02,.35);caja(w,-194,194,-38,4,.02,.33);
    return{W,k,b:une(b),x:[[une(w),blanco]]}};

  // Entre estantería y estantería, según el curso: una cera, un lápiz, una regla o una columna
  const r=25*U,lad=6;
  const cuerpo=new THREE.CylinderGeometry(r,r,(958-150)*U,lad).toNonIndexed().rotateY(Math.PI/6).translate(0,Y(554),.33);cuerpo.computeVertexNormals();
  const punta=new THREE.CylinderGeometry(r*.3,r,72*U,lad).toNonIndexed().rotateY(Math.PI/6).translate(0,Y(114),.33);punta.computeVertexNormals();
  const mina=new THREE.ConeGeometry(r*.3,28*U,16).translate(0,Y(64),.33),virola=new THREE.CylinderGeometry(r*1.04,r*1.04,34*U,28).translate(0,Y(975),.33),goma=new THREE.CylinderGeometry(r*1.02,r*.98,45*U,28).translate(0,Y(1014.5),.33);
  const tabla=new THREE.BoxGeometry(66*U,1075*U,.04).translate(0,Y(499.5),.02);
  const mLap=LAP.map(c=>M({color:c,roughness:.35,flatShading:true})),mMina=LAP.map(c=>M({color:c,roughness:.5})),mPunta=M({color:'#f3d3a0',flatShading:true}),mVir=M({color:'#cfd3da',metalness:.85,roughness:.3,envMapIntensity:2}),mGoma=M({color:'#f79aa9',roughness:.9});
  const oro=M({color:'#c9a05a',metalness:.85,roughness:.32,envMapIntensity:2}),cil=(a,b,y0,y1,n=28)=>new THREE.CylinderGeometry(a*U,b*U,(y1-y0)*U,n).translate(0,Y((y0+y1)/2),.33);
  const PIEZAS={
    lapiz:i=>[[tabla,blanco],[cuerpo,mLap[i]],[punta,mPunta],[mina,mMina[i]],[virola,mVir],[goma,mGoma]],
    cera:(()=>{const c=cil(27,27,150,1022),p=une([cil(13,26,92,150),cil(6,13,74,92)]),f=une([cil(28,28,206,222),cil(28,28,900,916)]),e=cil(27.6,27.6,250,872),mE=LAP.map(c=>M({roughness:.8,map:cv(256,1024,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);g.fillStyle='#ffffff70';g.fillRect(0,0,w,h);g.strokeStyle=c;g.lineWidth=20;for(const y of [70,h-70]){g.beginPath();for(let x=0;x<=w;x+=4)g.lineTo(x,y+Math.sin(x/w*Math.PI*8)*16);g.stroke()}})}));return i=>[[tabla,blanco],[c,mMina[i]],[p,mMina[i]],[f,blanco],[e,mE[i]]]})(),
    regla:(()=>{const q=new THREE.BoxGeometry(48*U,960*U,.03).translate(0,Y(520),.345),pl=new THREE.PlaneGeometry(48*U,960*U).translate(0,Y(520),.3605),pie=new THREE.BoxGeometry(66*U,40*U,.05).translate(0,Y(1017),.335),ag=new THREE.TorusGeometry(8*U,3*U,10,28).translate(0,Y(62),.362);
      const mR=LAP.map((c,k)=>nitido({map:cv(128,2048,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='right';g.textBaseline='middle';g.font='800 34px "Nunito",sans-serif';for(let j=0;j<100;j++){const y=70+j*19.4,l=j%10?j%5?22:34:50;g.fillRect(0,y,l,3);if(j%10===0&&j)g.fillText(j,w-16,y)}})}));return i=>[[tabla,blanco],[q,mMina[i]],[pl,mR[i]],[ag,mVir],[pie,blanco]]})(),
    columna:(()=>{const e=new THREE.CylinderGeometry(20*U,22*U,800*U,14).toNonIndexed().translate(0,Y(540),.33);e.computeVertexNormals();const cap=une([cil(31,21,96,128),new THREE.BoxGeometry(66*U,26*U,.13).translate(0,Y(83),.32)]),ba=une([cil(24,32,950,986),new THREE.BoxGeometry(70*U,52*U,.15).translate(0,Y(1011),.32)]),an=une([[22,129,139],[23,160,166],[25,926,932],[26,940,950]].map(([a,b,c])=>cil(a,a,b,c))),mF=M({map:haya,roughness:.4,flatShading:true});return()=>[[tabla,blanco],[e,mF],[cap,madera],[ba,madera],[an,oro]]})()};
  const poste=n=>{const g=new THREE.Group(),i=(n%6+6)%6;for(const [q,m] of PIEZAS[E.poste](i)){const o=new THREE.Mesh(q,m);o.castShadow=o.receiveShadow=true;o.userData.fijo=true;g.add(o)}return g};

  // Remate en lo alto: banderines, pompones, bombillas o moldura dorada
  const tri=new THREE.Shape();tri.moveTo(-.5,0);tri.lineTo(.5,0);tri.lineTo(0,-1);tri.closePath();const triG=new THREE.ShapeGeometry(tri),mBan=[...LAP,'#ffffff'].map(c=>nitido({color:c,side:THREE.DoubleSide}));
  const bolaG=new THREE.SphereGeometry(1,16,12),mLuz=new THREE.MeshStandardMaterial({color:'#ffe9b0',emissive:'#ffc860',emissiveIntensity:1.5}),mHilo=M({color:'#3b3f45'}),cubo0=new THREE.BoxGeometry(1,1,1);
  const cornisa=(g,W,i,n=7)=>{
    const pon=(q,m,x,y,zz,a,b,c)=>{const o=new THREE.Mesh(q,m);o.position.set(x,y,zz);o.scale.set(a,b,c);o.castShadow=true;o.userData.fijo=true;g.add(o)};
    if(E.remate==='moldura'){pon(cubo0,oro,0,Y(-6),.336,W,.012,.012);pon(cubo0,oro,0,Y(118),.352,W*.86,.007,.006);const d=n*2;for(let k=0;k<d;k++)pon(cubo0,madera,((k+.5)/d-.5)*W,Y(-24),.336,W/d*.5,.05,.02);return}
    if(E.remate!=='banderines'){for(let k=0;k<n;k++){const t=(k+.5)/n,x=(t-.5)*W,y=Y(-30)-Math.sin(t*Math.PI)*.03,luz=E.remate==='bombillas';
        if(luz){pon(cubo0,mHilo,x,y+.005,.4,W/n,.005,.005);pon(bolaG,mHilo,x,y-.012,.4,.011,.018,.011);pon(bolaG,mLuz,x,y-.045,.4,.02,.026,.02)}else pon(bolaG,mMina[(k+i*7)%6],x,y-.03,.39,.042,.042,.042)}return}
    for(let k=0;k<n;k++){const t=(k+.5)/n,o=new THREE.Mesh(triG,mBan[(k+i*7)%7]);o.scale.set(W/n*.86,.105,1);o.position.set((t-.5)*W,Y(-34)-Math.sin(t*Math.PI)*.022,.405);o.rotation.z=(.5-t)*.09;o.userData.fijo=true;g.add(o)}};

  // Rótulo de pizarra de colores
  const rotulo=()=>map=>nitido({map});
  const pinta=(g,w,h,d,letra,l)=>{
    const c=E.rotulo[d.mural!==undefined?'mural':d.reco?'reco':'clase'];
    g.fillStyle=E.marco;g.fillRect(0,0,w,h);g.fillStyle=c[0];g.beginPath();g.roundRect(14,14,w-28,h-28,46);g.fill();g.strokeStyle=c[2];g.lineWidth=6;g.beginPath();g.roundRect(32,32,w-64,h-64,32);g.stroke();
    g.textAlign='center';g.textBaseline='middle';g.font=FR(letra);g.fillStyle=c[1];l.forEach((t,i)=>g.fillText(t,w/2,h*.525+(i-(l.length-1)/2)*letra*1.04,ancho(d)))};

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
    if(b.cover)imgL.load(`https://covers.openlibrary.org/b/id/${+b.cover}-L.jpg`,t=>{const i=t.image;if(i.width<20)return;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;map.dispose();c.mat.map=t;c.tela.color.copy(medio(i));c.ar=Math.min(1.05,Math.max(.56,i.width/i.height));c.fit.forEach(f=>f());paint()},undefined,()=>{});
    return c};

  // Nota media en una pegatina redonda, y sello de los libros que esperan al profe
  const placa=k=>M({transparent:true,roughness:.5,map:cv(256,150,(g,w,h)=>{g.fillStyle='#ffc527';g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=10;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#3a2600';g.textAlign='center';g.textBaseline='middle';g.font=`700 100px ${TIT}`;g.fillText(k,w/2,h*.55)})});
  const sello=nitido({transparent:true,map:cv(470,150,(g,w,h)=>{g.fillStyle='#fff';g.beginPath();g.roundRect(4,4,w-8,h-8,34);g.fill();g.fillStyle='#ef5a4b';g.beginPath();g.roundRect(14,14,w-28,h-28,26);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 54px ${TIT}`;g.fillText('Solo lo ves tú',w/2,h*.53,w-50)})});

  // Tablones, de medio tramo: corcho con dos carteles del cole y, debajo, dos mochilas colgadas
  const corcho=cv(256,768,(g,w,h)=>{g.fillStyle=E.corcho[0];g.fillRect(0,0,w,h);for(let i=0;i<4500;i++){g.fillStyle=E.corcho[1+i%4]+'88';g.beginPath();g.ellipse(az()*w,az()*h,1+az()*3,1+az()*2,az()*3,0,7);g.fill()}});
  const mCor=M({map:corcho,roughness:1}),pared=M({color:E.pared,roughness:.95,envMapIntensity:.2});
  const CARTEL=carteles({nitido,cv,TIT,LAP,az}),hechos={},cartel=n=>hechos[n]??=CARTEL[n]();
  const SITIO=E.carteles.map(([a,b],i)=>[[a,-2,250,114,i%2?.03:-.03],[b,2,470,114,i%2?-.03:.03]]);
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
  const mural=(g,W,n)=>{
    const ux=W/ANCHO,k=n%4,pon=(q,m,x,y,zz,sx=1,sy=1,sz=1,rz=0)=>{const o=new THREE.Mesh(q,m);o.position.set(x,y,zz);o.scale.set(sx,sy,sz);o.rotation.z=rz;o.castShadow=o.receiveShadow=true;o.userData.fijo=true;g.add(o);return o};
    pon(plane,pared,0,Y(500),.01,W/2,1075*U);pon(cubo,madera,0,Y(362),.03,142*ux,470*U,.04);pon(plane,mCor,0,Y(362),.052,126*ux,450*U);pon(cubo,blanco,0,Y(62),.18,164*ux,122*U,.33);pon(cubo,blanco,0,Y(-17),.17,W/2,42*U,.32);
    SITIO[k].forEach(([c,x,y,w,a],i)=>{const an=Math.min(w*ux,w*U*1.12),al=an*700/512;pon(plane,cartel(c),x*ux,Y(y),.06+i*.002,an,al,1,a);pon(chin,mChin[(i*2+k)%6],x*ux,Y(y)+al/2-.004,.07)});
    pon(cubo,madera,0,Y(660),.04,142*ux,26*U,.05);for(const [i,x] of [-34,34].entries()){pon(perch,mVir,x*ux,Y(662),.09);const m=!n&&!i?saco():mochila([1,2,3,4,5,0,2,1][i+k*2],[0,5,0,1,2,3,4,5][i+k*2]);m.scale.setScalar(!n&&!i?1:.72);m.position.set(x*ux,Y(662)-.155,.07);m.rotation.z=[.03,-.03][i];g.add(m)}
    pon(cubo,blanco,0,Y(1012),.02,W/2,50*U,.03)};
  const cubo=new THREE.BoxGeometry(1,1,1),perch=new THREE.CylinderGeometry(.009,.009,.09,12).rotateX(Math.PI/2);

  objetosCole({THREE,prop,cv,une,madera,TIT,LAP,nivel});
  return{tallar,mueble:madera,fondo,poste,cornisa,mural,libro,paginas,cover,placa,sello,FR,pinta,rotulo,nota:[.088,.05]};
}
