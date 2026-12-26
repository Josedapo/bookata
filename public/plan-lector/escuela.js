// Decorado de biblioteca escolar para escena.js: madera clara, fondos de colores, lápices gigantes entre estanterías y tablones con carteles.
import {objetosCole} from './objetos.js?v=1';

export function escuela({THREE,scene,hemi,sun,prop,cv,box,mesh,une,wrap,U,Y,ANCHO,HUECO,BALDA,plane,paint,ancho,nitido,V,tubo,barra,talla}){
  const M=o=>new THREE.MeshStandardMaterial({roughness:.7,envMapIntensity:.5,...o}),TIT='"Fredoka","Trebuchet MS",sans-serif',FR=n=>`600 ${n}px ${TIT}`;
  scene.background.set('#bfe3ee');hemi.color.set('#ffffff');hemi.groundColor.set('#c9b79a');hemi.intensity=1.9;sun.color.set('#fff3dc');sun.intensity=2.1;scene.environmentIntensity=.35;
  let z=17;const az=()=>(z=(z*16807)%2147483647)/2147483647;

  // Madera de haya, pintada en lienzo para no depender de otras webs
  const haya=cv(512,512,(g,w,h)=>{g.fillStyle='#ecc992';g.fillRect(0,0,w,h);for(let i=0;i<420;i++){const y=az()*h;g.strokeStyle=['#d9ac6c2e','#fff0cf2e','#c993522a'][i%3];g.lineWidth=.6+az()*2.4;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+az()*14-7,w*.6,y+az()*14-7,w,y);g.stroke()}for(let i=0;i<500;i++){g.fillStyle='#b67f4030';g.fillRect(az()*w,az()*h,4+az()*9,1)}});
  haya.wrapS=haya.wrapT=THREE.RepeatWrapping;
  const madera=M({map:haya,roughness:.55}),blanco=M({color:'#fffaf0',roughness:.45});
  const COL=['#58b9dd','#ffcf4a','#f58a78','#7ccb7f','#b49be3','#ffac5c'],pinta1=c=>M({map:cv(256,512,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);g.fillStyle='#ffffff2b';for(let y=0;y<10;y++)for(let x=0;x<5;x++){g.beginPath();g.arc(26+x*51+(y%2)*25,26+y*51,5,0,7);g.fill()}}),roughness:.85,envMapIntensity:.2});
  const fondos=COL.map(pinta1),fondo=(d,i)=>fondos[d.reco?1:[0,2,3,4,5][i%5]];

  // Suelo de tarima clara
  const tar=cv(1024,1024,(g,w,h)=>{for(let y=0;y<8;y++)for(let x=-1;x<4;x++){const X=x*300+(y%2)*150+az()*20,c=['#e0b985','#d8ae78','#e7c493','#d3a76f'][Math.floor(az()*4)];g.fillStyle=c;g.fillRect(X,y*128,320,128);for(let i=0;i<26;i++){g.fillStyle='#9c6a3620';g.fillRect(X,y*128+az()*128,320,1+az()*2)}g.fillStyle='#8a5c2f80';g.fillRect(X,y*128,2.5,128)}for(let y=0;y<8;y++){g.fillStyle='#8a5c2f80';g.fillRect(0,y*128,w,2.5)}});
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

  // Entre estantería y estantería, un lápiz gigante
  const LAP=['#ffc527','#ef5a4b','#2f9edb','#43b25d','#8b63cf','#f58233'],r=25*U,lad=6;
  const cuerpo=new THREE.CylinderGeometry(r,r,(958-150)*U,lad).toNonIndexed().rotateY(Math.PI/6).translate(0,Y(554),.33);cuerpo.computeVertexNormals();
  const punta=new THREE.CylinderGeometry(r*.3,r,72*U,lad).toNonIndexed().rotateY(Math.PI/6).translate(0,Y(114),.33);punta.computeVertexNormals();
  const mina=new THREE.ConeGeometry(r*.3,28*U,16).translate(0,Y(64),.33),virola=new THREE.CylinderGeometry(r*1.04,r*1.04,34*U,28).translate(0,Y(975),.33),goma=new THREE.CylinderGeometry(r*1.02,r*.98,45*U,28).translate(0,Y(1014.5),.33);
  const tabla=new THREE.BoxGeometry(66*U,1075*U,.04).translate(0,Y(499.5),.02);
  const mLap=LAP.map(c=>M({color:c,roughness:.35,flatShading:true})),mMina=LAP.map(c=>M({color:c,roughness:.5})),mPunta=M({color:'#f3d3a0',flatShading:true}),mVir=M({color:'#cfd3da',metalness:.85,roughness:.3,envMapIntensity:2}),mGoma=M({color:'#f79aa9',roughness:.9});
  const poste=n=>{const g=new THREE.Group(),i=(n%6+6)%6;for(const [q,m] of [[tabla,blanco],[cuerpo,mLap[i]],[punta,mPunta],[mina,mMina[i]],[virola,mVir],[goma,mGoma]]){const o=new THREE.Mesh(q,m);o.castShadow=o.receiveShadow=true;o.userData.fijo=true;g.add(o)}return g};

  // Banderines de fiesta en lo alto
  const tri=new THREE.Shape();tri.moveTo(-.5,0);tri.lineTo(.5,0);tri.lineTo(0,-1);tri.closePath();const triG=new THREE.ShapeGeometry(tri),mBan=[...LAP,'#ffffff'].map(c=>nitido({color:c,side:THREE.DoubleSide}));
  const cornisa=(g,W,i)=>{const n=7;for(let k=0;k<n;k++){const t=(k+.5)/n,o=new THREE.Mesh(triG,mBan[(k+i*n)%7]);o.scale.set(W/n*.86,.105,1);o.position.set((t-.5)*W,Y(-34)-Math.sin(t*Math.PI)*.022,.405);o.rotation.z=(.5-t)*.09;o.userData.fijo=true;g.add(o)}};

  // Rótulo de pizarra de colores
  const rotulo=()=>map=>nitido({map});
  const pinta=(g,w,h,d,letra,l)=>{
    const c=d.mural!==undefined?['#ef5a4b','#fff','#ffd9d3']:d.reco?['#ffc527','#4a2f00','#fff0bd']:['#1f6fb2','#fff','#cfeaff'];
    g.fillStyle='#fffdf6';g.fillRect(0,0,w,h);g.fillStyle=c[0];g.beginPath();g.roundRect(14,14,w-28,h-28,46);g.fill();g.strokeStyle=c[2];g.lineWidth=6;g.beginPath();g.roundRect(32,32,w-64,h-64,32);g.stroke();
    g.textAlign='center';g.textBaseline='middle';g.font=FR(letra);g.fillStyle=c[1];l.forEach((t,i)=>g.fillText(t,w/2,h*.525+(i-(l.length-1)/2)*letra*1.04,ancho()))};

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

  // Tablones: corcho con carteles del cole y, debajo, mochilas colgadas
  const corcho=cv(512,768,(g,w,h)=>{g.fillStyle='#d9a566';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){g.fillStyle=['#b97f42','#edc28a','#9c6632','#e3b071'][i%4]+'88';g.beginPath();g.ellipse(az()*w,az()*h,1+az()*3,1+az()*2,az()*3,0,7);g.fill()}});
  const mCor=M({map:corcho,roughness:1}),pared=M({color:'#bfe6d8',roughness:.95,envMapIntensity:.2});
  const papel=(fon,dib)=>nitido({map:cv(512,700,(g,w,h)=>{g.fillStyle=fon;g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';g.lineCap=g.lineJoin='round';dib(g,w,h)})});
  const T1=(g,s,y,n,c,w=470)=>{g.fillStyle=c;g.font=`700 ${n}px ${TIT}`;g.fillText(s,256,y,w)},P=(g,c,...l)=>{g.fillStyle=c;g.beginPath();l.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.fill()},O=(g,c,x,y,a,b=a)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()},R=(g,c,x,y,w,h,q=0)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,q);g.fill()};
  const CARTEL={
    viaje:papel('#8fd6f2',(g,w,h)=>{O(g,'#ffd84d',410,250,54);P(g,'#5aa66a',[0,470],[130,290],[250,440],[350,320],[512,480],[512,700],[0,700]);P(g,'#fff',[130,290],[98,334],[128,326],[160,334]);R(g,'#55606e',0,560,w,140);for(let i=0;i<5;i++)R(g,'#fff',20+i*110,624,60,10);
      R(g,'#ffc527',90,430,330,140,26);for(let i=0;i<4;i++)R(g,'#d9f3ff',112+i*70,452,56,50,8);R(g,'#ef5a4b',90,520,330,16);O(g,'#22304d',160,572,30);O(g,'#cfd3da',160,572,13);O(g,'#22304d',350,572,30);O(g,'#cfd3da',350,572,13);R(g,'#ef5a4b',0,0,w,176);T1(g,'VIAJE DE',56,64,'#fff');T1(g,'FIN DE CURSO',126,64,'#ffe27a')}),
    libro:papel('#fff3cf',(g,w,h)=>{T1(g,'SEMANA',70,86,'#ef5a4b');T1(g,'DEL LIBRO',154,86,'#1f6fb2');P(g,'#1f6fb2',[50,300],[256,340],[462,300],[462,560],[256,600],[50,560]);P(g,'#fff',[70,280],[256,322],[256,572],[70,532]);P(g,'#fff',[442,280],[256,322],[256,572],[442,532]);g.strokeStyle='#c4cedb';g.lineWidth=7;for(let i=0;i<5;i++){g.beginPath();g.moveTo(96,334+i*40);g.lineTo(232,366+i*40);g.moveTo(416,334+i*40);g.lineTo(280,366+i*40);g.stroke()}
      for(const [x,y,c] of [[150,236,'#43b25d'],[256,250,'#ef5a4b'],[362,236,'#8b63cf']]){g.save();g.translate(x,y);P(g,c,...Array.from({length:10},(_,i)=>[Math.cos(i*.628-1.57)*(i%2?14:34),Math.sin(i*.628-1.57)*(i%2?14:34)]));g.restore()}T1(g,'¡Trae tu favorito!',654,46,'#22304d')}),
    teatro:papel('#5a2f91',(g,w,h)=>{P(g,'#c9302f',[0,0],[120,0],[70,420],[0,560]);P(g,'#c9302f',[512,0],[392,0],[442,420],[512,560]);T1(g,'TEATRO',110,92,'#ffd84d',300);T1(g,'EN EL COLE',186,44,'#fff',280);const cara=(x,y,c,b)=>{P(g,c,[x-82,y-90],[x+82,y-90],[x+76,y+30],[x,y+110],[x-76,y+30]);O(g,'#2a1448',x-34,y-30,19,13);O(g,'#2a1448',x+34,y-30,19,13);g.strokeStyle='#2a1448';g.lineWidth=13;g.beginPath();b?g.arc(x,y+18,36,.3,2.84):g.arc(x,y+68,36,3.5,5.9);g.stroke()};cara(180,350,'#ffd84d',true);cara(340,430,'#7fd3f0',false);T1(g,'¡Apúntate al reparto!',632,42,'#fff')}),
    club:papel('#43b25d',(g,w,h)=>{T1(g,'CLUB DE',70,76,'#fff');T1(g,'LECTURA',148,76,'#ffe27a');for(const [x,y,c,a] of [[90,470,'#ef5a4b',.0],[90,420,'#ffc527',.05],[104,370,'#1f6fb2',-.05],[92,320,'#fff',.04]]){g.save();g.translate(x,y);g.rotate(a);R(g,c,0,0,320,44,8);R(g,'#fff6df',14,8,300,28,4);R(g,c,0,0,46,44,8);g.restore()}O(g,'#22304d',256,258,46,42);P(g,'#22304d',[214,240],[212,186],[248,222]);P(g,'#22304d',[298,240],[300,186],[264,222]);O(g,'#ffe27a',238,256,9);O(g,'#ffe27a',274,256,9);T1(g,'Jueves, en el recreo',590,46,'#fff');T1(g,'¡Te esperamos!',646,40,'#22304d')}),
    ajedrez:papel('#22304d',(g,w,h)=>{for(let y=0;y<4;y++)for(let x=0;x<8;x++)R(g,(x+y)%2?'#fffdf3':'#58b9dd',x*64,444+y*64,64,64);T1(g,'TORNEO DE',70,64,'#fff');T1(g,'AJEDREZ',146,88,'#ffc527');P(g,'#ffc527',[176,470],[336,470],[316,430],[300,330],[350,300],[330,232],[262,200],[240,226],[196,290],[222,312],[256,296],[206,430]);O(g,'#22304d',266,250,8)}),
    huerto:papel('#fff',(g,w,h)=>{T1(g,'HUERTO',72,88,'#2f9a57');T1(g,'ESCOLAR',154,80,'#2f9a57');R(g,'#8a5a34',0,470,w,120);for(const x of [110,256,402]){P(g,'#f58233',[x-32,430],[x+32,430],[x,574]);for(const a of [-26,0,26]){g.strokeStyle='#43b25d';g.lineWidth=16;g.beginPath();g.moveTo(x,428);g.quadraticCurveTo(x+a*.4,370,x+a*1.4,318);g.stroke()}}T1(g,'Se buscan manos',640,48,'#22304d');O(g,'#ffc527',256,250,38)}),
    carnaval:papel('#ff8fb0',(g,w,h)=>{for(let i=0;i<70;i++){g.save();g.translate(az()*w,az()*h);g.rotate(az()*6);R(g,LAP[i%6],-9,-5,18,10,3);g.restore()}R(g,'#fffdf3',26,34,460,150,30);T1(g,'CARNAVAL',112,92,'#8b63cf',420);O(g,'#8b63cf',170,370,104,74);O(g,'#8b63cf',342,370,104,74);R(g,'#8b63cf',200,330,112,50);O(g,'#ff8fb0',170,372,42,28);O(g,'#ff8fb0',342,372,42,28);R(g,'#fffdf3',40,540,432,104,26);T1(g,'Ven disfrazado de libro',592,40,'#22304d',400)}),
    normas:papel('#ffe27a',(g,w,h)=>{T1(g,'EN LA BIBLIO…',70,60,'#22304d');['Hablamos bajito','Cuidamos los libros','Compartimos lecturas','¡Lo pasamos bien!'].forEach((t,i)=>{const y=180+i*126;R(g,'#fffdf3',30,y-50,452,100,24);O(g,LAP[[2,1,3,4][i]],82,y,28);g.strokeStyle='#fff';g.lineWidth=9;g.beginPath();g.moveTo(68,y);g.lineTo(79,y+12);g.lineTo(98,y-12);g.stroke();g.textAlign='left';g.fillStyle='#22304d';g.font=`600 38px ${TIT}`;g.fillText(t,126,y+2,340);g.textAlign='center'})})};
  const SITIO=[[['viaje',-76,262,142,-.03],['libro',74,250,134,.04],['club',-72,474,136,.03],['teatro',76,466,142,-.03]],[['normas',-74,254,138,.03],['ajedrez',76,262,134,-.04],['carnaval',-74,470,140,-.03],['huerto',74,476,134,.04]]];
  const chin=new THREE.SphereGeometry(.017,14,10),mChin=LAP.map(c=>M({color:c,roughness:.3}));
  // Mochila colgada
  const forma=(w,h,q)=>{const s=new THREE.Shape(),a=w/2,b=h/2;s.moveTo(-a+q,-b);s.lineTo(a-q,-b);s.quadraticCurveTo(a,-b,a,-b+q);s.lineTo(a,b-q*1.8);s.quadraticCurveTo(a,b,a-q*1.8,b);s.lineTo(-a+q*1.8,b);s.quadraticCurveTo(-a,b,-a,b-q*1.8);s.lineTo(-a,-b+q);s.quadraticCurveTo(-a,-b,-a+q,-b);return s};
  const mo1=une([talla(forma(.25,.33,.045),0,.12,.02),tubo([V(-.035,.16,.05),V(-.03,.21,.05),V(.03,.21,.05),V(.035,.16,.05)],.009)]),mo2=talla(forma(.19,.14,.03),.1,.155,.014).translate(0,-.07,0),mo3=barra(V(-.085,.035,.124),V(.085,.035,.124),.005);
  const mochila=(a,b)=>{const g=new THREE.Group();for(const [q,c] of [[mo1,a],[mo2,b],[mo3,5]]){const o=new THREE.Mesh(q,c===5?mVir:mMina[c]);o.castShadow=o.receiveShadow=true;o.userData.fijo=true;g.add(o)}return g};
  const mural=(g,W,n)=>{
    const ux=W/ANCHO,k=n%2,pon=(q,m,x,y,zz,sx=1,sy=1,sz=1,rz=0)=>{const o=new THREE.Mesh(q,m);o.position.set(x,y,zz);o.scale.set(sx,sy,sz);o.rotation.z=rz;o.castShadow=o.receiveShadow=true;o.userData.fijo=true;g.add(o);return o};
    pon(plane,pared,0,Y(500),.01,W,1075*U);pon(cubo,madera,0,Y(362),.03,320*ux,470*U,.04);pon(plane,mCor,0,Y(362),.052,302*ux,450*U);pon(cubo,blanco,0,Y(62),.18,336*ux,122*U,.33);pon(cubo,blanco,0,Y(-17),.17,W,42*U,.32);
    SITIO[k].forEach(([c,x,y,w,a],i)=>{const an=Math.min(w*ux,w*U*1.12),al=an*700/512;pon(plane,CARTEL[c],x*ux,Y(y),.06+i*.002,an,al,1,a);pon(chin,mChin[(i*2+k)%6],x*ux,Y(y)+al/2-.03,.07)});
    pon(cubo,madera,0,Y(660),.04,320*ux,26*U,.05);for(const [i,x] of [-96,0,96].entries()){pon(perch,mVir,x*ux,Y(662),.09);const m=mochila([1,2,3,4,5,0][i+k*3],[0,5,0,1,2,3][i+k*3]);m.position.set(x*ux,Y(662)-.21,.07);m.rotation.z=[.03,-.02,.04][i];g.add(m)}
    pon(cubo,blanco,0,Y(1012),.02,W,50*U,.03)};
  const cubo=new THREE.BoxGeometry(1,1,1),perch=new THREE.CylinderGeometry(.009,.009,.09,12).rotateX(Math.PI/2);

  objetosCole({THREE,prop,cv,une,madera,TIT,LAP});
  return{tallar,mueble:madera,fondo,poste,cornisa,mural,libro,paginas,cover,placa,sello,FR,pinta,rotulo,nota:[.088,.05]};
}
