// Herramientas comunes para modelar los escenarios. Medidas en metros: el mueble va de 0 a 3,3 de alto.
export const taller=({THREE,cv,une,prop,scene})=>{
  const M=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.7,envMapIntensity:.6,...o}),v=(x,y,z=0)=>new THREE.Vector3(x,y,z);
  const azar=s=>()=>(s=(s*16807)%2147483647)/2147483647;
  const torno=(p,n=32)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n);
  const bola=(r,x=0,y=0,z=0,sx=1,sy=1,sz=1,n=18)=>new THREE.SphereGeometry(r,n,Math.ceil(n*.7)).scale(sx,sy,sz).translate(x,y,z);
  const cil=(r0,r1,h,x=0,y=0,z=0,n=24)=>new THREE.CylinderGeometry(r0,r1,h,n).translate(x,y,z);
  const disco=(r,h,x=0,y=0,z=0,n=28)=>new THREE.CylinderGeometry(r,r,h,n).rotateX(Math.PI/2).translate(x,y,z); // cilindro que mira al frente
  const caja=(w,h,d,x=0,y=0,z=0)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z);
  const cono=(r,h,x=0,y=0,z=0,n=20)=>new THREE.ConeGeometry(r,h,n).translate(x,y,z);
  const aro=(r,t,x=0,y=0,z=0,n=36)=>new THREE.TorusGeometry(r,t,8,n).translate(x,y,z);              // de frente
  const anillo=(r,t,x=0,y=0,z=0,n=36)=>new THREE.TorusGeometry(r,t,8,n).rotateX(Math.PI/2).translate(x,y,z); // tumbado
  const cuerda=(pts,r,n=24,k=8)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),n,r,k);
  const blando=(w,h,d,r=.03)=>{r=Math.min(r,w*.45,h*.45);const s=new THREE.Shape(),a=w/2-r,b=h/2-r,q=r,e=Math.min(r*.7,d*.4);s.moveTo(-a,-b-q);s.lineTo(a,-b-q);s.quadraticCurveTo(a+q,-b-q,a+q,-b);s.lineTo(a+q,b);s.quadraticCurveTo(a+q,b+q,a,b+q);s.lineTo(-a,b+q);s.quadraticCurveTo(-a-q,b+q,-a-q,b);s.lineTo(-a-q,-b);s.quadraticCurveTo(-a-q,-b-q,-a,-b-q);return new THREE.ExtrudeGeometry(s,{depth:d-e*2,bevelEnabled:true,bevelSize:e,bevelOffset:-e,bevelThickness:e,bevelSegments:3,curveSegments:5}).translate(0,0,-d/2+e)};
  const recorte=(pts,d=.01)=>{const s=new THREE.Shape();pts.forEach((p,i)=>s[i?'lineTo':'moveTo'](...p));s.closePath();return new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}).translate(0,0,-d/2)};
  const plano=(w,h,x=0,y=0,z=0)=>new THREE.PlaneGeometry(w,h).translate(x,y,z);
  const uv=(g,a,b)=>{const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*a,u.getY(i)*b);return g};
  // Superficie irregular: tronco, roca
  const rugoso=(g,f)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const q=f(p.getX(i),p.getY(i),p.getZ(i));p.setXYZ(i,...q)}g.computeVertexNormals();return g};
  const tronco=(R,h,s=0)=>rugoso(uv(new THREE.CylinderGeometry(1,1,h,28,40,true).translate(0,h/2,0),2,h*1.4),(x,y,z)=>{const a=Math.atan2(z,x),r=R*(1+.1*Math.sin(a*5+y*1.7+s)+.06*Math.sin(a*9-y*3+s*2)+.05*Math.sin(y*5+s))+.045*Math.exp(-y*5)*(1.2+Math.sin(a*4+s));return[x*r+.012*Math.sin(y*2+s),y,z*r]});
  const roca=(r,x,y,z,s=1,sy=.7)=>rugoso(new THREE.IcosahedronGeometry(r,2),(a,b,c)=>{const k=1+.13*Math.sin(a/r*3+s)+.11*Math.sin(b/r*4+s*2)+.1*Math.sin(c/r*3.5+s*3);return[a*k+x,b*k*sy+y,c*k+z]});
  const hoja=(l,a=.42)=>new THREE.SphereGeometry(1,7,5).scale(l*a,l,l*.07).translate(0,l*.9,0);
  const estrella=(r,k=.42,d=.02,n=5)=>recorte(Array.from({length:n*2},(_,i)=>{const a=i*Math.PI/n+Math.PI/2,q=i%2?r*k:r;return[Math.cos(a)*q,Math.sin(a)*q]}),d);

  // Lote: junta por material todas las piezas de un objeto
  const lote=()=>{const m=new Map(),f=(mat,...g)=>{m.set(mat,[...(m.get(mat)||[]),...g]);return f};f.fin=()=>[...m].map(([k,g])=>[une(g),k]);return f};
  const pieza=f=>{const l=lote();f(l);return l.fin()};
  // Los objetos del suelo se desvanecen al acercarse: usan copia de los materiales para no arrastrar al mueble
  const copias=new Map(),suelto=m=>{if(!copias.has(m)){const c=m.clone();if(m.userData.siempreT)translucido(c);copias.set(m,c)}return copias.get(m)};
  const translucido=m=>{Object.defineProperty(m,'transparent',{get:()=>true,set(){}});m.userData.siempreT=m.userData.sinSombra=true;m.userData.op??=m.opacity;return m};
  const luz=(color,f=1.5,o={})=>{const m=M(color,{emissive:color,emissiveIntensity:f,...o});return m};
  const brillo=(color,o={})=>translucido(new THREE.MeshBasicMaterial({color,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,...o}));
  const arma=(f,sombra=true)=>{const g=new THREE.Group(),l=lote();f(l,g);for(const [q,m] of l.fin()){const o=new THREE.Mesh(q,suelto(m)),s=sombra&&!m.userData.sinSombra;o.castShadow=s;o.receiveShadow=true;if(!s)o.userData.sinSombra=true;g.add(o)}return g};
  const cosa=(x,z,f,{gi=0,k=1,y=0,vivo}={})=>{const g=arma(f);g.position.set(0,y,z);g.rotation.y=gi;g.scale.setScalar(k);if(vivo){g.userData.vivo=t=>vivo(g,t);vivo(g,0)}prop(g,W=>x*W);return g};
  // Muchas copias pequeñas por todo el suelo: hierba, guijarros
  const siembra=(geo,mat,n,{z=[.4,1.3],s=[.7,1.3],gira=true,y=0,x=[-3,34]}={},q=7)=>{const r=azar(q),o=new THREE.InstancedMesh(geo,mat,n),m=new THREE.Object3D();for(let i=0;i<n;i++){const e=s[0]+r()*(s[1]-s[0]);m.position.set(x[0]+r()*(x[1]-x[0]),y,z[0]+r()*(z[1]-z[0]));m.rotation.set(gira?r()*.5-.25:0,r()*6.28,gira?r()*.5-.25:0);m.scale.set(e,e*(.7+r()*.6),e);m.updateMatrix();o.setMatrixAt(i,m.matrix)}o.receiveShadow=true;o.frustumCulled=false;scene.add(o);return o};

  // Dibujo
  const deg=(g,y0,y1,...c)=>{const a=g.createLinearGradient(0,y0,0,y1);c.forEach((q,i)=>a.addColorStop(i/(c.length-1),q));return a};
  const foco=(g,x,y,r,c0,c1='#0000')=>{const a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c0);a.addColorStop(1,c1);g.fillStyle=a;g.fillRect(x-r,y-r,r*2,r*2)};
  const P=(g,c,...l)=>{g.fillStyle=c;g.beginPath();l.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.fill()};
  const O=(g,c,x,y,a,b=a,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};
  const R=(g,c,x,y,w,h,r=0)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
  const L=(g,c,n,...l)=>{g.strokeStyle=c;g.lineWidth=n;g.beginPath();l.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.stroke()};
  const rep=(t,a=1,b=1)=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(a,b);return t};
  // Madera con la veta a lo largo
  const madera=(base,vetas,{n=420,motas=0,s=17,nudos=0}={})=>{const r=azar(s);return rep(cv(512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){const y=r()*h;g.strokeStyle=vetas[i%vetas.length];g.lineWidth=.6+r()*2.4;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+r()*14-7,w*.6,y+r()*14-7,w,y);g.stroke()}for(let i=0;i<nudos;i++){const x=r()*w,y=r()*h;for(let k=5;k>0;k--){g.strokeStyle=vetas[0];g.lineWidth=2;g.beginPath();g.ellipse(x,y,k*5,k*2.4,0,0,7);g.stroke()}}for(let i=0;i<motas;i++){g.fillStyle=vetas[i%vetas.length];g.fillRect(r()*w,r()*h,4+r()*9,1.4)}}))};
  const grano=(g,w,h,r,n,...c)=>{for(let i=0;i<n;i++){g.fillStyle=c[i%c.length];g.fillRect(r()*w,r()*h,1+r()*3,1+r()*2)}};
  // Sillares o ladrillos
  const sillar=(tonos,junta,{w=512,h=512,f=6,c=4,j=5,s=5,mota='#0001'}={})=>{const r=azar(s);return rep(cv(w,h,g=>{g.fillStyle=junta;g.fillRect(0,0,w,h);const a=h/f,b=w/c;for(let y=0;y<f;y++)for(let x=-1;x<=c;x++){const q=x<0?c-1:x%c,t=tonos[(q*7+y*5+q*y)%tonos.length];R(g,t,x*b+(y%2)*b/2+j/2,y*a+j/2,b-j,a-j,Math.min(6,j))}grano(g,w,h,r,2600,mota,'#ffffff14')}))};
  return{THREE,cv,une,prop,scene,M,v,azar,torno,bola,cil,disco,caja,cono,aro,anillo,cuerda,blando,recorte,plano,uv,rugoso,tronco,roca,hoja,estrella,lote,pieza,suelto,translucido,luz,brillo,arma,cosa,siembra,deg,foco,P,O,R,L,rep,madera,grano,sillar};
};
