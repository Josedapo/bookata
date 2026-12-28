// Objetos sueltos que comparten varios escenarios. Cada función coloca uno; la posición va en estanterías.
// Los que se mueven llevan userData.vivo(t): t en segundos.
export function objetos({THREE,prop,cv,une,M,v,torno,bola,cil,caja,cuerda,blando}){
  const pon=(g,m,...l)=>{const o=new THREE.Mesh(l.length>1?une(l):l[0],m);o.castShadow=o.receiveShadow=true;g.add(o);return o};
  const mad=M('#6b4226',{roughness:.45}),lat=M('#d9a93f',{metalness:.9,roughness:.35,envMapIntensity:2});
  const mesa=(r,h)=>{const g=new THREE.Group();pon(g,mad,cil(r,r*.96,.026,0,h-.013,0,48),torno([[.001,0],[r*.72,0],[r*.7,.02],[.03,.05],[.022,.12],[.036,h*.45],[.02,h*.7],[.034,h-.05],[.09,h-.026]]));pon(g,lat,new THREE.TorusGeometry(r,.006,8,48).rotateX(Math.PI/2).translate(0,h-.013,0));return g};

  // Alfombras
  const alf=(x,geo,t,z=1.25)=>{const o=new THREE.Mesh(geo.rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:t,roughness:1,transparent:true}));o.position.set(0,.012,z);o.receiveShadow=true;o.userData.siempre=true;prop(o,W=>x*W)};
  let rayu;const ray=()=>rayu??=cv(1024,512,(g,w,h)=>{g.fillStyle='#2f9edb';g.beginPath();g.roundRect(0,0,w,h,60);g.fill();g.strokeStyle='#fff';g.lineWidth=12;g.beginPath();g.roundRect(22,22,w-44,h-44,44);g.stroke();
    const c=(x,y,n,q)=>{g.fillStyle=q;g.beginPath();g.roundRect(x,y,116,116,14);g.fill();g.strokeStyle='#fff';g.lineWidth=8;g.stroke();g.save();g.translate(x+58,y+62);g.rotate(0);g.fillStyle='#fff';g.font=`700 78px ${TIT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(n,0,0);g.restore()};
    c(80,198,1,LAP[1]);c(204,198,2,LAP[3]);c(328,136,3,LAP[5]);c(328,260,4,LAP[4]);c(452,198,5,LAP[0]);c(576,136,6,LAP[3]);c(576,260,7,LAP[1]);c(700,198,8,LAP[4]);c(824,198,9,LAP[5])});
  // Gato negro sentado que mueve la cola
  const gato=(x=1.52)=>{const gato=new THREE.Group(),pelo=M('#1b1816',{roughness:.62,envMapIntensity:1.5}),iris=M('#e8c02e',{emissive:'#b98a10',emissiveIntensity:.7,roughness:.2}),pup=M('#070605',{roughness:.2});
  const oreja=s=>new THREE.ConeGeometry(.032,.075,4).rotateY(Math.PI/4).scale(1,1,.55).rotateZ(-s*.2).translate(s*.047,.452,.03);
  pon(gato,pelo,torno([[.001,0],[.105,0],[.128,.04],[.128,.1],[.108,.18],[.08,.26],[.058,.32],[.001,.35]]),bola(.079,0,.385,.04,1.08,.92,.96),bola(.034,0,.362,.108,1.15,.75,.8),oreja(-1),oreja(1),
    ...[-1,1].flatMap(s=>[bola(.078,s*.07,.075,.035,.85,.95,1.2),new THREE.CylinderGeometry(.027,.024,.24,14).rotateX(-.1).translate(s*.04,.125,.108),bola(.032,s*.041,.018,.135,1,.62,1.35)]));
  pon(gato,M('#6b4a45'),...[-1,1].map(s=>new THREE.ConeGeometry(.017,.045,4).rotateY(Math.PI/4).scale(1,1,.4).rotateZ(-s*.2).translate(s*.047,.447,.043)),bola(.008,0,.372,.137,1.2,.8,.7,10));
  pon(gato,iris,...[-1,1].map(s=>bola(.0165,s*.034,.397,.1,1,.95,.7,14)));pon(gato,pup,...[-1,1].map(s=>bola(.012,s*.0345,.397,.1055,.42,1.05,.7,12)));
  pon(gato,M('#a5283a',{roughness:.5}),new THREE.TorusGeometry(.066,.009,8,32).rotateX(Math.PI/2+.12).translate(0,.316,.014));pon(gato,lat,bola(.015,0,.297,.082,1,1,1,14));
  const big=M('#cfc8bd'),bigote=pon(gato,big,...[-1,1].flatMap(s=>[-1,0,1].map(k=>cuerda([v(s*.022,.362,.126),v(s*.06,.364+k*.008,.128),v(s*.1,.36+k*.022,.112)],.0011,5,4))));bigote.castShadow=false;
  const cola=new THREE.Mesh(new THREE.BufferGeometry(),pelo);cola.userData.sinSombra=true;gato.add(cola);
  gato.userData.vivo=t=>{const p=[];for(let i=0;i<=9;i++){const s=i/9,o=Math.sin(t*2.1-s*2.2)*.075*s*s+Math.sin(t*.7)*.03*s;p.push(v(.07+.2*Math.sin(s*1.75)+o,.03+.3*s*s*s+Math.abs(o)*.15,-.05+.13*Math.sin(s*2.6)))}
    cola.geometry.dispose();cola.geometry=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),26,.02,9);const e=p[9],q=cola.children[0]||cola.add(new THREE.Mesh(new THREE.SphereGeometry(.0205,12,9),pelo)).children[0];q.position.copy(e);q.userData.sinSombra=true};
  gato.userData.vivo(0);gato.position.z=.72;gato.rotation.y=.28;prop(gato,W=>x*W)};

  // Globo terráqueo de pie
  const globo=(x=4.5)=>{const glo=new THREE.Group(),mapa=cv(1024,512,(g,w,h)=>{g.fillStyle='#4f7d86';g.fillRect(0,0,w,h);const P=(...l)=>{g.beginPath();l.forEach(([o,a],i)=>g[i?'lineTo':'moveTo']((o+180)/360*w,(90-a)/180*h));g.closePath();g.fill();g.stroke()};
    g.fillStyle='#d9bd80';g.strokeStyle='#8a6432';g.lineWidth=4;g.lineJoin='round';
    P([-165,65],[-130,70],[-85,72],[-60,58],[-66,45],[-80,32],[-82,26],[-97,27],[-95,17],[-83,9],[-105,20],[-118,33],[-125,48]);P([-80,8],[-62,10],[-50,0],[-35,-7],[-40,-22],[-55,-34],[-68,-53],[-74,-45],[-71,-18],[-81,-5]);
    P([-16,15],[-6,35],[10,37],[32,31],[43,12],[51,11],[40,-5],[35,-22],[20,-35],[12,-17],[9,4],[-8,5]);P([-9,37],[-9,43],[0,49],[8,55],[6,61],[20,70],[60,70],[105,77],[178,68],[160,60],[140,54],[128,40],[120,30],[108,20],[104,2],[98,15],[90,22],[79,8],[72,20],[57,26],[43,13],[35,30],[28,37],[22,38],[14,42],[4,43]);
    P([114,-22],[130,-12],[142,-11],[153,-27],[145,-38],[130,-32],[116,-34]);P([-50,60],[-22,70],[-20,82],[-60,81]);g.fillStyle='#efe4c8';g.fillRect(0,h*.95,w,h);g.strokeStyle='#ffffff30';g.lineWidth=2;for(let i=0;i<12;i++){g.beginPath();g.moveTo(i*w/12,0);g.lineTo(i*w/12,h);g.stroke()}for(let i=1;i<6;i++){g.beginPath();g.moveTo(0,i*h/6);g.lineTo(w,i*h/6);g.stroke()}});
  const mundo=pon(glo,new THREE.MeshStandardMaterial({map:mapa,roughness:.4}),new THREE.SphereGeometry(.145,40,28));mundo.position.y=.45;mundo.rotation.set(.15,-1.5,.35,'XYZ');
  pon(glo,lat,new THREE.TorusGeometry(.158,.006,8,48).rotateZ(.35).translate(0,.45,0));pon(glo,mad,torno([[.158,-.012],[.186,-.012],[.186,.012],[.158,.012],[.158,-.012]],48).translate(0,.45,0),...[0,1,2,3].map(i=>{const a=i*Math.PI/2+.78;return cuerda([v(Math.cos(a)*.172,.45,Math.sin(a)*.172),v(Math.cos(a)*.15,.24,Math.sin(a)*.15),v(Math.cos(a)*.16,0,Math.sin(a)*.16)],.012,10)}),cil(.15,.15,.014,0,.14,0));
  glo.userData.vivo=t=>{mundo.rotation.y=-1.5+t*.12};glo.position.z=.62;glo.scale.setScalar(.9);prop(glo,W=>x*W)};

  const butaca=(x,color,cojin,z=.86)=>{const g=new THREE.Group();pon(g,M(color,{roughness:.5,envMapIntensity:1.2}),blando(.5,.15,.46).translate(0,.19,0),blando(.5,.46,.13,.05).rotateX(-.14).translate(0,.44,-.17),blando(.11,.3,.46,.045).translate(-.285,.27,0),blando(.11,.3,.46,.045).translate(.285,.27,0),blando(.4,.09,.4,.035).translate(0,.295,.03));pon(g,mad,...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>cil(.02,.013,.12,a*.24,.06,b*.18,12)));pon(g,M(cojin,{roughness:.9}),blando(.24,.24,.08,.05).rotateZ(.2).rotateX(-.25).translate(.05,.45,-.04));g.position.z=z;g.scale.setScalar(.86);g.rotation.y=-.18;prop(g,W=>x*W)};
  const persa=()=>cv(1024,512,(g,w,h)=>{g.fillStyle='#6b2430';g.fillRect(0,0,w,h);const m=(d,c,l)=>{g.strokeStyle=c;g.lineWidth=l;g.strokeRect(d,d,w-2*d,h-2*d)};m(14,'#c9a05a',10);m(52,'#20392f',46);m(88,'#c9a05a',6);g.fillStyle='#d8b672';for(let x=52;x<w-40;x+=46)for(const y of [52,h-52]){g.beginPath();g.moveTo(x,y-13);g.lineTo(x+13,y);g.lineTo(x,y+13);g.lineTo(x-13,y);g.fill()}for(let y=98;y<h-60;y+=46)for(const x of [52,w-52]){g.beginPath();g.moveTo(x,y-13);g.lineTo(x+13,y);g.lineTo(x,y+13);g.lineTo(x-13,y);g.fill()}
    for(const [r,c] of [[1,'#20392f'],[.86,'#c9a05a'],[.8,'#7f3340'],[.5,'#d8b672'],[.42,'#20392f'],[.16,'#d8b672']]){g.fillStyle=c;g.beginPath();for(let a=0;a<=64;a++){const t=a/64*Math.PI*2,q=r*(1+.07*Math.cos(t*12));g.lineTo(w/2+Math.cos(t)*250*q,h/2+Math.sin(t)*140*q)}g.fill()}for(let i=0;i<16000;i++){g.fillStyle=i%2?'#0002':'#fff1';g.fillRect(Math.random()*w,Math.random()*h,2,1)}});
  const tapiz=(x,t,w=2.3,h=1.15,z)=>alf(x,new THREE.PlaneGeometry(w,h),t,z);
  return{gato,globo,butaca,persa,tapiz,mesa,lat,mad};
}
