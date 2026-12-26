// Objetos del suelo de la biblioteca escolar. Los altos van delante de los lápices o de los tablones para no tapar libros.
// Los que se mueven llevan userData.vivo(t,a): t en segundos, a = visibilidad de 0 a 1.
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

export function objetosCole(ctx){
  const {THREE,prop,cv,madera,TIT,LAP}=ctx,{M,v,pon,torno,bola,cil,caja,cuerda,azar}=herramientas(ctx);
  const mad=madera.clone(),lat=M('#d9a93f',{metalness:.9,roughness:.35,envMapIntensity:2}),cr=M('#cfd3da',{metalness:.85,roughness:.3,envMapIntensity:2});
  const mesa=(r,h)=>{const g=new THREE.Group();pon(g,mad,cil(r,r*.96,.026,0,h-.013,0,48),torno([[.001,0],[r*.72,0],[r*.7,.02],[.03,.05],[.022,.12],[.036,h*.45],[.02,h*.7],[.034,h-.05],[.09,h-.026]]));pon(g,lat,new THREE.TorusGeometry(r,.006,8,48).rotateX(Math.PI/2).translate(0,h-.013,0));return g};

  // Alfombras: rayuela delante del tablón y dos redondas
  const alf=(x,geo,t,z=1.25)=>{const o=new THREE.Mesh(geo.rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:t,roughness:1,transparent:true}));o.position.set(0,.012,z);o.receiveShadow=true;o.userData.siempre=true;prop(o,W=>x*W)};
  const ray=cv(1024,512,(g,w,h)=>{g.fillStyle='#2f9edb';g.beginPath();g.roundRect(0,0,w,h,60);g.fill();g.strokeStyle='#fff';g.lineWidth=12;g.beginPath();g.roundRect(22,22,w-44,h-44,44);g.stroke();
    const c=(x,y,n,q)=>{g.fillStyle=q;g.beginPath();g.roundRect(x,y,116,116,14);g.fill();g.strokeStyle='#fff';g.lineWidth=8;g.stroke();g.save();g.translate(x+58,y+62);g.rotate(0);g.fillStyle='#fff';g.font=`700 78px ${TIT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(n,0,0);g.restore()};
    c(80,198,1,LAP[1]);c(204,198,2,LAP[3]);c(328,136,3,LAP[5]);c(328,260,4,LAP[4]);c(452,198,5,LAP[0]);c(576,136,6,LAP[3]);c(576,260,7,LAP[1]);c(700,198,8,LAP[4]);c(824,198,9,LAP[5])});
  alf(2,new THREE.PlaneGeometry(2.3,1.15),ray);
  const red=(a,b,c)=>cv(512,512,(g)=>{[[250,a],[205,b],[160,c],[110,b],[60,a]].forEach(([r,q])=>{g.fillStyle=q;g.beginPath();g.arc(256,256,r,0,7);g.fill()});for(let i=0;i<9000;i++){g.fillStyle=i%2?'#0001':'#fff2';g.fillRect(Math.random()*512,Math.random()*512,2,1)}});
  alf(0,new THREE.CircleGeometry(.85,64),red('#ef5a4b','#ffe9c9','#ffc527'),1.35);alf(4,new THREE.CircleGeometry(.85,64),red('#43b25d','#eefad9','#ffc527'),1.35);alf(6,new THREE.PlaneGeometry(2.3,1.15),ray);alf(8.5,new THREE.CircleGeometry(.85,64),red('#8b63cf','#f1e8ff','#58b9dd'),1.35);

  // Gato negro sentado que mueve la cola
  const gato=new THREE.Group(),pelo=M('#1b1816',{roughness:.62,envMapIntensity:1.5}),iris=M('#e8c02e',{emissive:'#b98a10',emissiveIntensity:.7,roughness:.2}),pup=M('#070605',{roughness:.2});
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
  gato.userData.vivo(0);gato.position.z=.72;gato.rotation.y=.28;prop(gato,W=>1.52*W);

  // Globo terráqueo de pie
  const glo=new THREE.Group(),mapa=cv(1024,512,(g,w,h)=>{g.fillStyle='#4f7d86';g.fillRect(0,0,w,h);const P=(...l)=>{g.beginPath();l.forEach(([o,a],i)=>g[i?'lineTo':'moveTo']((o+180)/360*w,(90-a)/180*h));g.closePath();g.fill();g.stroke()};
    g.fillStyle='#d9bd80';g.strokeStyle='#8a6432';g.lineWidth=4;g.lineJoin='round';
    P([-165,65],[-130,70],[-85,72],[-60,58],[-66,45],[-80,32],[-82,26],[-97,27],[-95,17],[-83,9],[-105,20],[-118,33],[-125,48]);P([-80,8],[-62,10],[-50,0],[-35,-7],[-40,-22],[-55,-34],[-68,-53],[-74,-45],[-71,-18],[-81,-5]);
    P([-16,15],[-6,35],[10,37],[32,31],[43,12],[51,11],[40,-5],[35,-22],[20,-35],[12,-17],[9,4],[-8,5]);P([-9,37],[-9,43],[0,49],[8,55],[6,61],[20,70],[60,70],[105,77],[178,68],[160,60],[140,54],[128,40],[120,30],[108,20],[104,2],[98,15],[90,22],[79,8],[72,20],[57,26],[43,13],[35,30],[28,37],[22,38],[14,42],[4,43]);
    P([114,-22],[130,-12],[142,-11],[153,-27],[145,-38],[130,-32],[116,-34]);P([-50,60],[-22,70],[-20,82],[-60,81]);g.fillStyle='#efe4c8';g.fillRect(0,h*.95,w,h);g.strokeStyle='#ffffff30';g.lineWidth=2;for(let i=0;i<12;i++){g.beginPath();g.moveTo(i*w/12,0);g.lineTo(i*w/12,h);g.stroke()}for(let i=1;i<6;i++){g.beginPath();g.moveTo(0,i*h/6);g.lineTo(w,i*h/6);g.stroke()}});
  const mundo=pon(glo,new THREE.MeshStandardMaterial({map:mapa,roughness:.4}),new THREE.SphereGeometry(.145,40,28));mundo.position.y=.45;mundo.rotation.set(.15,-1.5,.35,'XYZ');
  pon(glo,lat,new THREE.TorusGeometry(.158,.006,8,48).rotateZ(.35).translate(0,.45,0));pon(glo,mad,torno([[.158,-.012],[.186,-.012],[.186,.012],[.158,.012],[.158,-.012]],48).translate(0,.45,0),...[0,1,2,3].map(i=>{const a=i*Math.PI/2+.78;return cuerda([v(Math.cos(a)*.172,.45,Math.sin(a)*.172),v(Math.cos(a)*.15,.24,Math.sin(a)*.15),v(Math.cos(a)*.16,0,Math.sin(a)*.16)],.012,10)}),cil(.15,.15,.014,0,.14,0));
  glo.userData.vivo=t=>{mundo.rotation.y=-1.5+t*.12};glo.position.z=.62;glo.scale.setScalar(.9);prop(glo,W=>4.5*W);

  // Papelera con papeles y un cartel enrollado
  const pap=new THREE.Group(),rej=cv(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#cfd2de';g.lineWidth=5;for(let i=-16;i<32;i++){g.beginPath();g.moveTo(i*16,0);g.lineTo(i*16+128,h);g.moveTo(i*16,0);g.lineTo(i*16-128,h);g.stroke()}});
  const mall=pon(pap,new THREE.MeshStandardMaterial({map:rej,alphaTest:.4,side:THREE.DoubleSide,metalness:.4,roughness:.4}),new THREE.CylinderGeometry(.145,.105,.33,36,1,true).translate(0,.167,0));mall.castShadow=false;
  pon(pap,cr,new THREE.TorusGeometry(.146,.008,8,40).rotateX(Math.PI/2).translate(0,.332,0),new THREE.TorusGeometry(.106,.008,8,40).rotateX(Math.PI/2).translate(0,.008,0));
  const arr=(x,y,z,r)=>{const q=new THREE.IcosahedronGeometry(r,1),p=q.attributes.position;for(let i=0;i<p.count;i++){const k=.86+.24*Math.abs(Math.sin(p.getX(i)*190+p.getY(i)*130+p.getZ(i)*170));p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,p.getZ(i)*k)}q.computeVertexNormals();return q.translate(x,y,z)};
  pon(pap,M('#f3efe4',{roughness:1}),arr(-.05,.09,.02,.06),arr(.05,.12,.03,.055),arr(-.03,.21,.05,.062),arr(.06,.26,0,.06),arr(-.05,.32,.01,.064),arr(.245,.045,.12,.046));pon(pap,M('#ffd95e',{roughness:1}),arr(.045,.33,.05,.055),arr(-.23,.04,.14,.042));
  pap.position.z=.68;pap.scale.setScalar(.9);prop(pap,W=>.5*W);

  // Pilas de libros
  const pag=M('#fff6df',{roughness:1}),pila=(n,s,x,z)=>{const g=new THREE.Group();let y=0;for(let i=0;i<n;i++){const h=.026+((i*7+s)%4)*.006,w=.25+((i*3+s)%4)*.015,a=((i*11+s)%7-3)*.07,m=M(LAP[(i*5+s)%6]);for(const [q,e] of [[pag,[w-.012,h-.01,.175]],[m,[w,.005,.19]],[m,[w,.005,.19]],[m,[.006,h,.19]]].entries()){const o=new THREE.Mesh(new THREE.BoxGeometry(...e[1]),e[0]);o.position.y=y+(q===1?.0025:q===2?h-.0025:h/2);const k=new THREE.Group();k.rotation.y=a;if(q===3)o.position.x=-w/2+.003;o.castShadow=o.receiveShadow=true;k.add(o);g.add(k)}y+=h}g.position.z=z;prop(g,W=>x*W)};
  pila(4,1,-.16,.74);pila(5,3,3.06,.76);pila(6,2,6.35,.8);pila(4,5,8.1,.74);
  // Mesita con lápices y una manzana
  const me=mesa(.17,.4);pon(me,M('#2f9edb',{roughness:.4}),torno([[.001,.4],[.045,.4],[.05,.41],[.05,.51],[.044,.51],[.042,.415],[.001,.412]]));
  LAP.forEach((c,i)=>{const a=i*1.05,x=Math.cos(a)*.024,z=Math.sin(a)*.024,q=new THREE.CylinderGeometry(.007,.007,.17,6).translate(0,.085,0).rotateZ(-x*7).rotateX(z*7).translate(x*.5-.0,.42,z*.5);pon(me,M(c),q);pon(me,M('#f3d3a0'),new THREE.ConeGeometry(.007,.022,6).translate(0,.181,0).rotateZ(-x*7).rotateX(z*7).translate(x*.5,.42,z*.5))});
  pon(me,M('#d8342f',{roughness:.25}),torno([[.001,.008],[.018,.0],[.036,.018],[.041,.042],[.03,.066],[.012,.069],[.001,.06]],28).translate(.095,.4,.05));pon(me,M('#5b3a1c'),cil(.003,.002,.03,.095,.475,.05,8));pon(me,M('#43b25d'),bola(.016,.11,.482,.05,1,.25,.55));me.position.z=.62;prop(me,W=>3.5*W);
  // Pufs
  const puf=(c,x,z)=>{const g=new THREE.Group();pon(g,M(c,{roughness:.9}),torno([[.001,0],[.2,0],[.265,.04],[.285,.1],[.25,.19],[.17,.255],[.08,.285],[.001,.28]],40));g.scale.set(1,.86,1);g.position.z=z;prop(g,W=>x*W)};
  puf('#ffc527',1.86,.86);puf('#ef5a4b',2.2,.98);puf('#8b63cf',5.95,.86);puf('#43b25d',6.12,1.05);puf('#2f9edb',9.5,.9);
  // Balón y avión de papel que planea
  const bal=new THREE.Group(),bt=cv(512,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#22304d';for(let y=0;y<4;y++)for(let x=0;x<7;x++){const X=x*78+(y%2)*39,Y=22+y*70;g.beginPath();for(let k=0;k<5;k++)g.lineTo(X+Math.cos(k*1.257-1.57)*18,Y+Math.sin(k*1.257-1.57)*18);g.fill()}});
  pon(bal,new THREE.MeshStandardMaterial({map:bt,roughness:.4}),new THREE.SphereGeometry(.105,32,22).translate(0,.105,0));bal.rotation.y=.6;bal.position.z=.98;prop(bal,W=>4.72*W);
  const avi=new THREE.Group(),ag=new THREE.BufferGeometry();ag.setAttribute('position',new THREE.Float32BufferAttribute([.13,0,0,-.11,.02,.085,-.1,.012,.012, .13,0,0,-.1,.012,-.012,-.11,.02,-.085, .13,0,0,-.1,.012,.012,-.09,-.045,0, .13,0,0,-.09,-.045,0,-.1,.012,-.012],3));ag.computeVertexNormals();
  const am=new THREE.Mesh(ag,new THREE.MeshStandardMaterial({color:'#fff',side:THREE.DoubleSide,roughness:.9}));am.userData.sinSombra=true;avi.add(am);let ax=0;avi.userData.vivo=t=>{const q=(t*.045)%1,a=q*Math.PI*2;am.position.set(Math.sin(a)*1.5,2.55+Math.sin(a*2)*.16,.75+Math.cos(a)*.25);const d=Math.cos(a);am.rotation.set(-.35-Math.sin(a*2)*.25,d>=0?-.15:Math.PI+.15,Math.cos(a*2)*.2*(d>=0?1:-1),'YXZ')};avi.userData.vivo(3);prop(avi,W=>2.3*W);
}
