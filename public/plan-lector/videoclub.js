// Videoclub de los 80 (2.º de la ESO), con el estilo de la pestaña «Películas» de Fabuloteca:
// mueble de nogal, panel de lamas violeta, neones rosa y celeste, rótulos como cajones de luz y moqueta de confeti.
const LETRA='"Righteous","Arial Rounded MT Bold",sans-serif',PI=Math.PI,ROSA=['#ffb3dc','#ff2f92'],CIAN=['#c4f8ff','#19bfff'];

export function videoclub(K){
  const {M,azar,bola,cil,disco,caja,blando,recorte,plano,cosa,madera,rep,cv,deg,P,R,luz,box,brillo,prop,une,U,Y,BALDA,v,THREE}=K;
  const neon=c=>{const m=new THREE.MeshBasicMaterial({color:c,toneMapped:false});m.userData.sinSombra=true;return m},tubos=[neon(ROSA[0]),neon(CIAN[0])];
  // Resplandor de los tubos: «puntas» lo apaga en los extremos
  const halo=(c,puntas)=>brillo('#ffffff',{map:cv(128,128,g=>{const a=g.createLinearGradient(0,0,128,0);[[0,'00'],[.38,'38'],[.5,'cc'],[.62,'38'],[1,'00']].forEach(([p,o])=>a.addColorStop(p,c+o));g.fillStyle=a;g.fillRect(0,0,128,128);
    if(puntas){g.globalCompositeOperation='destination-in';const b=g.createLinearGradient(0,0,0,128);b.addColorStop(0,'#0000');b.addColorStop(.08,'#000');b.addColorStop(.92,'#000');b.addColorStop(1,'#0000');g.fillStyle=b;g.fillRect(0,0,128,128)}})});
  const haloV=[halo(ROSA[1],true),halo(CIAN[1],true)],haloH=[halo(ROSA[1]),halo(CIAN[1])];
  const nogal=M('#fff',{map:madera('#85492d',['#5e2f1c55','#a5643f50','#4a241544','#96573655'],{n:340}),roughness:.5}),neg=M('#14131c',{roughness:.45,envMapIntensity:.8}),cromo=M('#c9ccd6',{metalness:1,roughness:.22,envMapIntensity:3}),mt=cromo,bl=M('#ece8f2');
  nogal.map.rotation=PI/2; // la veta, a lo largo de cada tabla
  const lamas=(a,b)=>rep(cv(64,64,g=>{g.fillStyle='#0d0b22';g.fillRect(0,0,64,64);g.fillStyle=deg(g,0,54,'#5a52b4','#443d96','#393380');g.fillRect(0,0,64,54);g.fillStyle='#857cdc';g.fillRect(0,0,64,3)}),a,b);
  const panel=M('#fff',{map:lamas(1,36),roughness:.75,envMapIntensity:.4}),pared=M('#fff',{map:lamas(1,146),roughness:.8,envMapIntensity:.4});
  const imagen=(w,h,f)=>new THREE.MeshBasicMaterial({toneMapped:false,map:cv(w,h,f)});
  const CI=['#ff2fb0','#1fb8e0','#ffd23f','#7a4fe0','#3fc87a','#ff7a2e'].map(c=>M(c,{roughness:.45})),am=tubos[0];
  // Luz de los neones sobre el mueble: acompaña a la cámara
  for(let j=0;j<8;j++){const p=new THREE.PointLight(j%2?CIAN[1]:ROSA[1],1.15,2.3,1.6);p.position.set(0,Y(480),.75);prop(p,W=>(j-.5)*W).luz=8}
  const y0=Y(925),y1=Y(205),alto=y1-y0,med=(y0+y1)/2;
  return{tit:LETRA,peso:400,lap:['#ffd23f','#ff2fb0','#1fb8e0','#3fc87a','#8a5cf0','#ff7a2e'],cielo:'#0d0a1c',tierra:'#3a2450',luz:[1.1,2.3,'#fff0de','#e4e0ff'],
    mueble:nogal,frente:neg,canto:neg,pared,tabique:nogal,marco:neg,corcho:['#2f2a6b','#25205766','#3d3785','#1d1948','#38327a'],fondo:panel,
    rotulo:{mural:['#19a7d8','#140d40','#ff2f7d'],reco:['#ff2f7d','#140d40','#19a7d8'],clase:['#ff2f7d','#140d40','#19a7d8']},
    // Cajón de metacrilato con luz por dentro
    placa:(g,w,h,c)=>{const a=g.createRadialGradient(w/2,h/2,40,w/2,h/2,w*.62);a.addColorStop(0,'#fffbe9');a.addColorStop(.7,'#ffeeb8');a.addColorStop(1,'#f3cf7c');g.fillStyle=a;g.fillRect(0,0,w,h);[[c[0],12,14],[c[2],26,7]].forEach(([q,m,n])=>{g.strokeStyle=q;g.lineWidth=n;g.beginPath();g.roundRect(m,m,w-2*m,h-2*m,26-m*.4);g.stroke()})},
    suelo:M('#fff',{roughness:1,envMapIntensity:.3,map:rep(cv(1024,1024,(g,w,h)=>{
      g.fillStyle='#1f1a44';g.fillRect(0,0,w,h);const C=['#d9468f','#2fa9c9','#e3b341','#7a5bd0'],a=azar(7);
      for(let i=0;i<150;i++){g.save();g.translate(60+a()*(w-120),60+a()*(h-120));g.rotate(a()*7);g.fillStyle=g.strokeStyle=C[i%4];g.lineWidth=7;g.lineCap='round';g.beginPath();
        if(i%3===0){g.moveTo(-26,0);g.bezierCurveTo(-14,-26,-4,26,6,0);g.bezierCurveTo(14,-22,22,18,30,0);g.stroke()}else if(i%3===1){g.moveTo(0,-15);g.lineTo(14,11);g.lineTo(-14,11);g.closePath();i%2?g.fill():g.stroke()}else{g.arc(0,0,i%2?6:12,0,7);i%2?g.fill():g.stroke()}g.restore()}
      for(let i=0;i<60000;i++){g.fillStyle=i%2?'#0003':'#ffffff0d';g.fillRect(a()*w,a()*h,2,2)}}),42,4.8)}),
    // Montantes de nogal con canal negro y tubo de neón: uno rosa y otro celeste
    postes:[0,1].map(k=>l=>{l(nogal,box(.2,3.3,.15,0,1.65,.297));l(cromo,...[-1,1].map(s=>caja(.018,3.3,.02,s*.09,1.65,.372)),...[y0-.05,y1+.05].map(y=>caja(.084,.014,.03,0,y,.38)));l(neg,caja(.07,alto+.1,.02,0,med,.374),caja(.206,.13,.17,0,.065,.3));
      l(tubos[k],new THREE.CapsuleGeometry(.011,alto,6,12).translate(0,med,.402));l(haloV[k],plano(.34,alto*1.12,0,med,.396))}),
    // Perfil negro con filos cromados en cada balda
    mueblePlus:(l,w)=>{for(const [t] of BALDA.slice(0,-1)){l(neg,caja(w,21*U,.018,0,Y(t+7.5),.315));l(cromo,...[t-3,t+18].map(y=>caja(w,2*U,.01,0,Y(y),.32)))}l(cromo,...[1016,980,119,5].map(y=>caja(w*1.08,3*U,.01,0,Y(y),.35)));l(nogal,caja(w*1.08,34*U,.02,0,Y(999),.33))},
    // Dos neones corridos en lo alto
    cornisa:(l,w)=>{l(nogal,box(w,42*U,.03,0,Y(-17),.332));l(cromo,caja(w,4*U,.02,0,Y(-36),.352));[-23,-7].forEach((y,i)=>{l(tubos[i],cil(.009,.009,w,0,0,0,10).rotateZ(PI/2).translate(0,Y(y),.37));l(haloH[i],plano(.11,w).rotateZ(PI/2).translate(0,Y(y),.366))})},
    carteles:[['musica','libro'],['teatro2','ajedrez'],['debate','ciencia'],['club2','intercambio']],
    objetos:()=>{
      objetosCine({THREE,prop,cv,une,negro:neg,cromo,LETRA});
      // Máquina recreativa con pantalla en marcha
      const cp=document.createElement('canvas');cp.width=128;cp.height=112;const gp=cp.getContext('2d'),tp=new THREE.CanvasTexture(cp);tp.colorSpace=THREE.SRGBColorSpace;const pant=new THREE.MeshBasicMaterial({map:tp,toneMapped:false});let ult=-1;
      const juego=t=>{const f=Math.floor(t*6);if(f===ult)return;ult=f;gp.fillStyle='#050314';gp.fillRect(0,0,128,112);const d=Math.abs(f%16-8);for(let y=0;y<3;y++)for(let x=0;x<6;x++){gp.fillStyle=['#ff2fb0','#1fe0ff','#ffd23f'][y];const X=8+x*16+d,Y=16+y*15;gp.fillRect(X+2,Y,6,8);gp.fillRect(X,Y+2,10,4);gp.fillRect(X+(f%2?0:2),Y+8,2,2);gp.fillRect(X+(f%2?8:6),Y+8,2,2)}const n=20+Math.abs((f*3)%160-80);gp.fillStyle='#3fe07a';gp.fillRect(n,98,12,5);gp.fillRect(n+5,94,2,4);gp.fillStyle='#fff';gp.fillRect(n+5,88-(f*9%60),2,6);gp.font='800 9px monospace';gp.fillText('1UP 01980',4,9);tp.needsUpdate=true};juego(0);
      const arcade=(x,c)=>cosa(x,.62,l=>{const m=M(c,{roughness:.4}),s=[[-.17,0],[.17,0],[.17,.3],[.21,.36],[.1,.42],[.05,.64],[.13,.68],[.13,.8],[-.17,.8]];for(const q of [-1,1])l(m,recorte(s,.016).rotateY(-PI/2).translate(q*.18,0,0));l(neg,caja(.345,.32,.3,0,.16,0),caja(.345,.02,.13,0,0,0).rotateX(.5).translate(0,.385,.14),caja(.345,.25,.02,0,0,0).rotateX(-.22).translate(0,.53,.06),caja(.345,.8,.02,0,.4,-.16),caja(.345,.02,.28,0,.8,-.02));l(pant,plano(.27,.21).rotateX(-.22).translate(0,.53,.074));l(imagen(256,80,(g,w,h)=>{g.fillStyle=deg(g,0,h,'#ff2fb0','#5a2fe0');g.fillRect(0,0,w,h);g.fillStyle='#ffe14a';g.font=`400 46px ${LETRA}`;g.textAlign='center';g.textBaseline='middle';g.fillText('GALAXIA 80',w/2,h/2+3,w-20)}),plano(.345,.108,0,.738,.131));l(M('#e0245a'),cil(.004,.004,.05,-.08,.425,.15,8),bola(.016,-.08,.455,.15));for(const [a,q] of [[.0,CI[2]],[.05,CI[1]],[.1,CI[4]]])l(q,cil(.012,.012,.012,a,.405,.15,14));l(mt,caja(.1,.12,.006,0,.16,.153));l(am,caja(.018,.03,.004,-.022,.18,.157),caja(.018,.03,.004,.022,.18,.157))},{vivo:(g,t)=>juego(t)});arcade(2,'#5a2fe0');arcade(10,'#1f8fd0');
      // Cajón de vinilos
      const vin=x=>cosa(x,.66,l=>{const m=M('#a9713e',{roughness:.7}),a=azar(6);l(m,caja(.34,.03,.26,0,.015,0),...[-1,1].map(s=>caja(.015,.22,.26,s*.165,.11,0)),...[-1,1].map(s=>caja(.34,.15,.015,0,.09,s*.125)));for(let i=0;i<9;i++)l(CI[Math.floor(a()*6)],caja(.29,.29,.008,0,.145,0).rotateX(-.12-a()*.1).translate(0,.03,-.09+i*.022));l(neg,disco(.12,.004,0,0,0,40).rotateX(-.2).translate(.06,.24,.1));l(CI[5],disco(.036,.006,0,0,0,24).rotateX(-.2).translate(.06,.24,.1))},{gi:.15});vin(2.5);vin(7.5);vin(11.5);
      // Patines
      cosa(9.5,.72,l=>{for(const [x,z,r] of [[-.08,0,.2],[.08,.06,-.1]]){const T=g=>g.rotateY(r).translate(x,0,z);l(bl,T(blando(.09,.15,.1,.03).translate(-.03,.17,0)),T(blando(.18,.07,.09,.03).translate(.015,.1,0)));l(CI[0],T(caja(.185,.012,.095,.015,.063,0)),T(caja(.095,.018,.105,-.03,.21,0)));l(CI[2],...[-.05,.08].flatMap(a=>[-1,1].map(s=>T(disco(.024,.022,a,.026,s*.034)))))}},{gi:-.4});
      // Cintas apiladas por el suelo
      const pila=(x,z,n,s)=>cosa(x,z,l=>{for(let i=0;i<n;i++){const T=g=>g.rotateY(((i*11+s)%7-3)*.08).translate(0,.018+i*.036,0);l(neg,T(caja(.27,.035,.16)));l(CI[(i+s)%6],T(caja(.262,.027,.004,0,0,.08)));l(bl,T(caja(.07,.018,.004,-.08,0,.0815)))}});pila(.12,.72,5,1);pila(3.05,.72,5,3);pila(7.05,.68,6,2);pila(9.03,.7,4,4);
      // Televisor con vídeo
      const azul=imagen(512,400,(g,w,h)=>{g.fillStyle='#1838c4';g.fillRect(0,0,w,h);g.fillStyle='#f4f6ff';g.font='700 46px "Courier New",monospace';g.fillText('PLAY',40,74);P(g,'#f4f6ff',[176,42],[206,59],[176,76]);g.fillText('SP 0:19:85',40,h-40);for(let y=0;y<h;y+=4){g.fillStyle='#0002';g.fillRect(0,y,w,2)}const a=g.createRadialGradient(w/2,h/2,120,w/2,h/2,330);a.addColorStop(0,'#fff2');a.addColorStop(1,'#000b');g.fillStyle=a;g.fillRect(0,0,w,h)});
      const reloj=imagen(192,64,(g,w,h)=>{g.fillStyle='#04120f';g.fillRect(0,0,w,h);g.fillStyle='#4dffd2';g.font='700 52px "Courier New",monospace';g.textAlign='center';g.fillText('12:00',w/2,50)}),gris=M('#4a4754',{roughness:.55});
      const tele=x=>cosa(x,.64,l=>{l(neg,caja(.4,.08,.26,0,.045,0),blando(.31,.25,.02,.02).translate(-.03,.265,.125));l(gris,blando(.42,.33,.26,.02).translate(0,.255,-.01));l(reloj,plano(.075,.025,.11,.05,.132));l(azul,plano(.28,.22,-.03,.265,.139));l(cromo,...[0,1].map(i=>disco(.014,.014,.168,.35-i*.055,.126,20)),caja(.16,.004,.004,-.08,.055,.131))},{gi:-.2});tele(5.5);tele(10.5);
      // Buzón de devoluciones
      cosa(6,.62,l=>{l(M('#d63a6e',{roughness:.45}),blando(.46,.7,.32,.03).translate(0,.37,0));l(neg,caja(.34,.045,.02,0,.6,.16),caja(.48,.04,.34,0,.02,0));l(imagen(512,420,(g,w,h)=>{g.fillStyle='#fff6da';g.fillRect(0,0,w,h);g.strokeStyle='#1b1450';g.lineWidth=12;g.strokeRect(16,16,w-32,h-32);g.fillStyle='#1b1450';g.textAlign='center';g.font=`400 58px ${LETRA}`;g.fillText('Devoluciones',w/2,130,w-70);g.fillStyle='#d3245f';g.font=`400 42px ${LETRA}`;g.fillText('Rebobina la cinta,',w/2,240,w-70);g.fillText('por favor',w/2,300)}),plano(.36,.295,0,.36,.163))},{k:.84});
    }};
}

const herramientas=({THREE,cv,une})=>{
  const M=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.7,...o}),v=(x,y,z=0)=>new THREE.Vector3(x,y,z);
  const pon=(g,m,...l)=>{const o=new THREE.Mesh(l.length>1?une(l):l[0],m);o.castShadow=o.receiveShadow=true;g.add(o);return o};
  const torno=(p,n=36)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n);
  const bola=(r,x,y,z,sx=1,sy=1,sz=1,n=20)=>new THREE.SphereGeometry(r,n,Math.ceil(n*.7)).scale(sx,sy,sz).translate(x,y,z);
  const cil=(r0,r1,h,x,y,z,n=28)=>new THREE.CylinderGeometry(r0,r1,h,n).translate(x,y,z);
  const caja=(w,h,d,x,y,z)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z);
  const cuerda=(pts,r,n=24,k=8)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),n,r,k);
  const azar=s=>()=>(s=(s*16807)%2147483647)/2147483647;
  return{M,v,pon,torno,bola,cil,caja,cuerda,azar,lamina:(w,h,f)=>cv(w,h,f)}};

function objetosCine(ctx){
  const {THREE,prop,cv,negro,cromo,LETRA}=ctx,{M,v,pon,torno,bola,cil,caja,cuerda,azar}=herramientas(ctx);
  const ng=negro.clone(),cr=cromo.clone(),goma=M('#2b2a33',{roughness:.6}),gris=M('#5a5866',{roughness:.5});

  // Carteles dibujados para la web: clásicos del cine mudo
  const grano=(g,w,h)=>{for(let i=0;i<9000;i++){g.fillStyle=i%2?'#0002':'#fff1';g.fillRect(Math.random()*w,Math.random()*h,2,2)}};
  const rot=(g,t,y,n,c,w)=>{g.fillStyle=c;g.font=`400 ${n}px ${LETRA}`;g.textAlign='center';g.fillText(t,w/2,y,w-50)};
  const luna=cv(420,620,(g,w,h)=>{g.fillStyle='#152a5c';g.fillRect(0,0,w,h);g.fillStyle='#ffe9a8';for(let i=0;i<50;i++)g.fillRect((i*97)%w,(i*151)%430,4,4);
    g.beginPath();g.arc(210,270,150,0,7);g.fillStyle='#f3dc9a';g.fill();g.fillStyle='#d9b768';for(const [x,y,r] of [[120,200,16],[300,350,20],[250,150,13],[130,340,12]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}
    g.fillStyle='#3a2a18';g.beginPath();g.ellipse(158,245,17,23,0,0,7);g.fill();g.strokeStyle='#3a2a18';g.lineWidth=9;g.lineCap='round';g.beginPath();g.arc(200,312,46,.25,2.6);g.stroke();g.beginPath();g.moveTo(205,250);g.lineTo(192,296);g.lineTo(212,298);g.stroke();
    g.save();g.translate(262,240);g.rotate(-.65);g.fillStyle='#c33d35';g.fillRect(0,-26,105,52);g.fillStyle='#8f8b99';g.fillRect(92,-32,20,64);g.fillStyle='#e8e2d2';g.fillRect(26,-26,12,52);g.restore();rot(g,'VIAJE A LA LUNA',520,50,'#ffe9a8',w);rot(g,'1902',578,34,'#ff8fb8',w);grano(g,w,h)});
  const vamp=cv(420,620,(g,w,h)=>{const a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'#e9d27a');a.addColorStop(1,'#d9682e');g.fillStyle=a;g.fillRect(0,0,w,h);g.fillStyle='#120d14';for(let i=0;i<9;i++)g.fillRect(0,440-i*36-i*2,60+(8-i)*0+i*4,20);
    g.beginPath();g.ellipse(230,175,50,68,0,0,7);g.fill();for(const s of [-1,1]){g.beginPath();g.moveTo(230+s*40,190);g.lineTo(230+s*82,118);g.lineTo(230+s*36,140);g.fill()}
    g.beginPath();g.moveTo(205,225);g.lineTo(255,225);g.bezierCurveTo(340,250,335,380,330,470);g.lineTo(130,470);g.bezierCurveTo(125,380,120,250,205,225);g.fill();g.strokeStyle='#120d14';g.lineCap='round';for(const s of [-1,1]){g.lineWidth=26;g.beginPath();g.moveTo(230+s*70,275);g.lineTo(230+s*128,225);g.stroke();g.lineWidth=8;for(let k=0;k<4;k++){g.beginPath();g.moveTo(230+s*128,225);g.quadraticCurveTo(230+s*(140+k*14),190-k*4,230+s*(118+k*18),140+k*16);g.stroke()}}
    g.fillStyle='#f6e9a0';for(const s of [-1,1]){g.beginPath();g.arc(230+s*18,168,7,0,7);g.fill()}g.fillStyle='#120d14';g.fillRect(0,470,w,150);rot(g,'NOSFERATU',548,64,'#e9d27a',w);rot(g,'1922',596,32,'#ff7a3c',w);grano(g,w,h)});
  const cali=cv(420,620,(g,w,h)=>{g.fillStyle='#1f6a66';g.fillRect(0,0,w,h);const P=(c,...l)=>{g.fillStyle=c;g.beginPath();l.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.fill()};
    P('#f1c34a',[300,40],[390,70],[360,160],[280,130]);P('#13252e',[0,140],[120,60],[170,300],[110,480],[0,480]);P('#13252e',[420,200],[300,150],[270,330],[330,480],[420,480]);P('#ece0bd',[40,180],[90,150],[104,230],[52,250]);P('#ece0bd',[340,240],[390,262],[380,320],[326,300]);P('#d8543c',[170,480],[205,300],[235,300],[280,480]);
    P('#0d1218',[190,470],[198,330],[182,300],[214,230],[250,300],[236,330],[252,470]);P('#ece0bd',[204,246],[224,246],[222,276],[206,276]);P('#0d1218',[196,240],[232,240],[226,190],[202,190]);g.fillStyle='#13252e';g.fillRect(0,480,w,140);rot(g,'EL DR. CALIGARI',548,52,'#f1c34a',w);rot(g,'1920',596,32,'#ff9a7c',w);grano(g,w,h)});
  const cartel=(mapa,x,o={})=>{const g=new THREE.Group(),m=new THREE.Mesh(new THREE.PlaneGeometry(.37,.546,8,1),new THREE.MeshStandardMaterial({map:mapa,roughness:.75,side:THREE.DoubleSide,emissive:'#fff',emissiveMap:mapa,emissiveIntensity:.16})),p=m.geometry.attributes.position;
    for(let i=0;i<p.count;i++)p.setZ(i,p.getX(i)**2*.55);m.geometry.computeVertexNormals();m.castShadow=m.receiveShadow=true;g.add(m);
    if(o.suelo){m.rotation.set(-Math.PI/2+.02,0,o.giro||0);m.position.set(0,.05,.66);m.rotation.x=-1.25;m.position.y=.09}else{m.position.set(0,.268,.585);m.rotation.set(-.17,o.giro||0,0)}prop(g,W=>x*W)};
  cartel(luna,.5,{giro:.06});cartel(vamp,4.5,{giro:-.08});cartel(cali,8.5,{giro:.05});cartel(cali,4.02,{suelo:true,giro:.35});cartel(vamp,8.05,{suelo:true,giro:-.4});

  // Palomitas volcadas
  const pal=new THREE.Group(),az=azar(41),ray=cv(512,128,(g,w,h)=>{for(let i=0;i<16;i++){g.fillStyle=i%2?'#d8283a':'#fff3dc';g.fillRect(i*32,0,32,h)}});
  const cubo=pon(pal,new THREE.MeshStandardMaterial({map:ray,roughness:.6,side:THREE.DoubleSide}),new THREE.CylinderGeometry(.108,.078,.25,32,1,true),new THREE.CircleGeometry(.078,28).rotateX(Math.PI/2).translate(0,-.125,0));cubo.rotation.set(0,.42,-Math.PI/2+.1,'YXZ');cubo.position.set(-.16,.104,0);
  const gr=[],gt=[],grumo=(x,y,z)=>{const r=.0145+az()*.007;for(let k=0;k<4;k++)(k?gr:gt).push(bola(r*(k?1:.8),x+(az()-.5)*r*2.1,Math.max(r*.8,y+(az()-.5)*r*1.6),z+(az()-.5)*r*2.1,1,.9,1,7))};
  for(let i=0;i<20;i++){const q=az();grumo(-.09+q*.12,.03+az()*.09*(1-q),-.045+(az()-.5)*.12*(1-q*.3))}for(let i=0;i<34;i++){const d=.06+az()**1.5*.52,a=(az()-.5)*1.5;grumo(-.02+Math.cos(a)*d,.014,-.05-Math.sin(a)*d*.42)}
  pon(pal,M('#fff1cc',{roughness:.9}),...gr);pon(pal,M('#f0c052',{roughness:.8}),...gt);pal.position.z=.8;prop(pal,W=>1.02*W);

  // Papelera con papeles y un cartel enrollado
  const pap=new THREE.Group(),rej=cv(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#cfd2de';g.lineWidth=5;for(let i=-16;i<32;i++){g.beginPath();g.moveTo(i*16,0);g.lineTo(i*16+128,h);g.moveTo(i*16,0);g.lineTo(i*16-128,h);g.stroke()}});
  const mall=pon(pap,new THREE.MeshStandardMaterial({map:rej,alphaTest:.4,side:THREE.DoubleSide,metalness:.4,roughness:.4}),new THREE.CylinderGeometry(.145,.105,.33,36,1,true).translate(0,.167,0));mall.castShadow=false;
  pon(pap,cr,new THREE.TorusGeometry(.146,.008,8,40).rotateX(Math.PI/2).translate(0,.332,0),new THREE.TorusGeometry(.106,.008,8,40).rotateX(Math.PI/2).translate(0,.008,0));
  const arr=(x,y,z,r)=>{const q=new THREE.IcosahedronGeometry(r,1),p=q.attributes.position;for(let i=0;i<p.count;i++){const k=.86+.24*Math.abs(Math.sin(p.getX(i)*190+p.getY(i)*130+p.getZ(i)*170));p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,p.getZ(i)*k)}q.computeVertexNormals();return q.translate(x,y,z)};
  pon(pap,M('#f3efe4',{roughness:1}),arr(-.05,.09,.02,.06),arr(.05,.12,.03,.055),arr(-.03,.21,.05,.062),arr(.06,.26,0,.06),arr(-.05,.32,.01,.064),arr(.245,.045,.12,.046));pon(pap,M('#ffd95e',{roughness:1}),arr(.045,.33,.05,.055),arr(-.23,.04,.14,.042));
  pon(pap,M('#e86aa0'),new THREE.CylinderGeometry(.022,.022,.5,18,1,true).rotateZ(-.24).rotateX(-.12).translate(.07,.36,-.03));pap.position.z=.7;prop(pap,W=>1.5*W);

  // Aspiradora de mochila, guiño a los cazafantasmas: diseño propio, sin logotipos
  const asp=new THREE.Group();pon(asp,goma,caja(.29,.56,.045,0,.36,0),caja(.17,.19,.1,-.045,.47,.06),caja(.1,.06,.09,.07,.6,.05));pon(asp,ng,cil(.125,.13,.075,0,0,0,40).rotateX(Math.PI/2).translate(0,.2,.055),caja(.13,.035,.012,-.045,.52,.115));
  pon(asp,cr,cil(.034,.034,.27,.095,.44,.065),new THREE.SphereGeometry(.034,20,12).translate(.095,.575,.065),new THREE.TorusGeometry(.112,.007,8,44).translate(0,.2,.094),cil(.03,.03,.02,0,0,0).rotateX(Math.PI/2).translate(0,.2,.1),...[.38,.48].map(y=>new THREE.TorusGeometry(.036,.005,8,28).rotateX(Math.PI/2).translate(.095,y,.065)),...[0,1,2,3].map(i=>cil(.008,.008,.02,0,0,0,12).rotateX(Math.PI/2).translate(-.1+i*.036,.425,.115)));
  pon(asp,gris,...[-1,1].map(s=>cil(.045,.045,.03,0,0,0).rotateZ(Math.PI/2).translate(s*.13,.045,-.01)),cuerda([v(-.12,.62,-.01),v(-.1,.72,-.02),v(.02,.73,-.02),v(.05,.63,-.01)],.012,16));
  [['#e23b3b',0],['#f2c230',1],['#3a8fe0',2],['#39b36a',3]].forEach(([c,i])=>pon(asp,M(c,{roughness:.4}),cuerda([v(-.13+i*.011,.47,.09),v(-.155+i*.012,.38,.11),v(-.14+i*.012,.29,.115),v(-.07+i*.012,.265,.1)],.0052,18,6)));
  const rojas=[0,1,2,3].map(i=>{const a=i*Math.PI/2+.785,m=new THREE.MeshBasicMaterial({color:'#ff3b2e',toneMapped:false}),o=new THREE.Mesh(new THREE.CircleGeometry(.021,20),m);o.position.set(Math.cos(a)*.072,.2+Math.sin(a)*.072,.0945);asp.add(o);return m});
  const eti=new THREE.Mesh(new THREE.PlaneGeometry(.125,.062),new THREE.MeshStandardMaterial({roughness:.5,map:cv(256,128,(g,w,h)=>{g.fillStyle='#f2c230';g.fillRect(0,0,w,h);g.fillStyle='#17151c';for(let i=-1;i<9;i++)for(const y of [0,h-24]){g.beginPath();g.moveTo(i*36,y+24);g.lineTo(i*36+18,y+24);g.lineTo(i*36+34,y);g.lineTo(i*36+16,y);g.fill()}g.textAlign='center';g.font=`400 38px ${LETRA}`;g.fillText('CAZAPOLVO',w/2,64,w-20);g.font=`400 30px ${LETRA}`;g.fillText('84',w/2,97)})}));eti.position.set(-.045,.565,.052);eti.position.y=.603;asp.add(eti);
  const mang=[v(.12,.6,.05),v(.2,.62,.09),v(.24,.45,.13),v(.2,.2,.16),v(.1,.05,.2),v(-.03,.04,.24),v(-.13,.12,.22),v(-.17,.35,.17),v(-.185,.52,.13)],cur=new THREE.CatmullRomCurve3(mang),ani=[];pon(asp,goma,new THREE.TubeGeometry(cur,80,.016,10));for(let i=0;i<58;i++){const q=cur.getPointAt(i/57),n=new THREE.Quaternion().setFromUnitVectors(v(0,0,1),cur.getTangentAt(i/57));ani.push(new THREE.TorusGeometry(.0165,.0038,5,14).applyQuaternion(n).translate(q.x,q.y,q.z))}pon(asp,gris,...ani);
  const palo=(a,b,r)=>new THREE.TubeGeometry(new THREE.LineCurve3(a,b),1,r,14);pon(asp,cr,palo(v(-.235,.04,.27),v(-.19,.5,.14),.013));pon(asp,ng,palo(v(-.198,.42,.162),v(-.183,.6,.115),.021),caja(.03,.09,.03,-.19,.47,.18),caja(.2,.035,.075,-.235,.02,.28));pon(asp,M('#f2c230'),caja(.2,.008,.078,-.235,.036,.28));
  asp.userData.vivo=t=>{const k=Math.floor(t*3.2)%4;rojas.forEach((m,i)=>m.color.set(i===k?'#ff5a40':'#5a1210'))};asp.userData.vivo(0);asp.position.z=.56;asp.rotation.y=-.12;asp.scale.setScalar(.88);prop(asp,W=>3.5*W);

  // Claqueta y latas de película
  const cla=new THREE.Group(),lata=M('#a9adba',{metalness:.9,roughness:.35,envMapIntensity:2});pon(cla,lata,...[0,1,2].map(i=>cil(.16,.16,.036,(i%2)*.014,.02+i*.041,0,44)),...[0,1,2].map(i=>new THREE.TorusGeometry(.16,.005,6,44).rotateX(Math.PI/2).translate((i%2)*.014,.036+i*.041,0)));
  const pz=cv(420,300,(g,w,h)=>{g.fillStyle='#1b1a22';g.fillRect(0,0,w,h);g.strokeStyle='#f4f1e6';g.lineWidth=5;g.strokeRect(14,14,w-28,h-28);g.fillStyle='#f4f1e6';g.font=`400 40px ${LETRA}`;g.fillText('ESCENA 85',40,84);g.fillText('TOMA 1',40,164);g.fillText('¡ACCIÓN!',40,244)}),ry=cv(420,56,(g,w,h)=>{g.fillStyle='#f4f1e6';g.fillRect(0,0,w,h);g.fillStyle='#1b1a22';for(let i=-1;i<8;i++){g.beginPath();g.moveTo(i*62,h);g.lineTo(i*62+31,h);g.lineTo(i*62+56,0);g.lineTo(i*62+25,0);g.fill()}});
  const cl=new THREE.Group(),pl=(m,w,h,y,z,r=0)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,.014).translate(w/2,0,0),new THREE.MeshStandardMaterial({map:m,roughness:.6}));o.position.set(-w/2,y,z);o.rotation.z=r;o.castShadow=true;cl.add(o)};pl(pz,.32,.21,.105,0);pl(ry,.32,.042,.232,0);pl(ry,.32,.042,.262,.002,.3);cl.position.set(0,.125,.02);cl.rotation.x=-.2;cla.add(cl);cla.position.z=.68;prop(cla,W=>6.5*W);
}
