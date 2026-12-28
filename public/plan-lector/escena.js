// Sala en 3D de la biblioteca de clase: estanterías de 15 libros de frente y tablones de anuncios. El decorado lo pone «tema» (escuela.js).
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const ROOF=3.3,LOW=-.16,DEPTH=.34,FOV=28,TAN=Math.tan(FOV/2*Math.PI/180);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Medidas del mueble en las unidades del diseño de Raulo (alto: del 1037 en el suelo al -38 en la cornisa; un tramo mide 388 de ancho)
const SUELO=1037,TOPE=-38,U=ROOF/(SUELO-TOPE),Y=y=>(SUELO-y)*U,ANCHO=388,HUECO=300,LADO=.17;
const BALDA=[[294,300],[464,470],[634,640],[804,810],[974,980]],ALTO=139; // apoyo y canto de las cinco baldas, y alto máximo de un libro
const num=n=>String(n).replace('.',',');

export function crearEscena(canvas,{onLibro,onVista,onLista,onNota},tema){
  const gl=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  gl.toneMapping=THREE.NeutralToneMapping;gl.toneMappingExposure=1;
  gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFSoftShadowMap;gl.shadowMap.autoUpdate=false;
  const scene=new THREE.Scene();scene.background=new THREE.Color('#1a0f09');
  const cam=new THREE.PerspectiveCamera(FOV,1,.1,40);
  const pm=new THREE.PMREMGenerator(gl);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.3;
  const hemi=new THREE.HemisphereLight('#ffe8c8','#5a3a20',1.15);scene.add(hemi);
  const sun=new THREE.DirectionalLight('#ffdcae',2.6);sun.castShadow=true;sun.shadow.mapSize.setScalar(gl.capabilities.maxTextureSize<8192||matchMedia('(pointer:coarse)').matches?2048:3072);
  Object.assign(sun.shadow.camera,{left:-7,right:7,top:4,bottom:-4,near:1,far:20});sun.shadow.bias=-.0004;sun.shadow.normalBias=.008;sun.shadow.radius=5;
  scene.add(sun,sun.target);

  // Rótulos y portadas: color propio, sin luz encima, y algo más de definición de lejos
  const nitido=o=>{const m=new THREE.MeshBasicMaterial({toneMapped:false,...o});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',THREE.ShaderChunk.map_fragment.replace('texture2D( map, vMapUv )','texture2D( map, vMapUv, -.8 )'))};m.customProgramCacheKey=()=>'nitido';return m};
  let dirty=3;const paint=()=>{dirty=Math.max(dirty,2);gl.shadowMap.needsUpdate=true};
  const mgr=new THREE.LoadingManager();mgr.onLoad=()=>{paint();onLista()};mgr.onError=()=>paint();
  const tl=new THREE.TextureLoader(mgr);
  // Cajas de madera con la veta a lo largo y a tamaño real
  const box=(w,h,d,x,y,z)=>{
    const g=new THREE.BoxGeometry(w,h,d),u=g.attributes.uv,s=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
    for(let f=0;f<6;f++){const [a,b]=s[f],ox=Math.random(),oy=Math.random();
      for(let i=f*4;i<f*4+4;i++){const p=u.getX(i)*a*.9,q=u.getY(i)*b*.9;b>=a?u.setXY(i,ox+p,oy+q):u.setXY(i,ox+q,oy+p)}}
    return g.translate(x,y,z)};
  const mesh=(l,m,cast=true)=>{const o=new THREE.Mesh(l.length?mergeGeometries(l):new THREE.BufferGeometry(),m);o.castShadow=cast;o.receiveShadow=true;return o};
  const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
  const wrap=(g,s,max)=>{const o=[];let l='';for(const w of s.split(/\s+/)){const n=l?l+' '+w:w;if(g.measureText(n).width>max&&l){o.push(l);l=w}else l=n}o.push(l);return o};

  // Sombra suave del fondo de cada balda
  const ao=cv(256,128,(g,w,h)=>{let a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'#000c');a.addColorStop(.4,'#0004');a.addColorStop(.8,'#0002');a.addColorStop(1,'#0008');g.fillStyle=a;g.fillRect(0,0,w,h);a=g.createLinearGradient(0,0,w,0);a.addColorStop(0,'#000b');a.addColorStop(.14,'#0000');a.addColorStop(.86,'#0000');a.addColorStop(1,'#000b');g.fillStyle=a;g.fillRect(0,0,w,h)});
  const aoM=new THREE.MeshBasicMaterial({map:ao,transparent:true,opacity:.42,depthWrite:false});
  const plane=new THREE.PlaneGeometry(1,1),cube=new THREE.BoxGeometry(1,1,1);

  const props=[],prop=(o,f)=>{scene.add(o);props.push({o,f});return o};
  // Piezas del mueble: se tallan una vez para cada ancho y se reutilizan en cada tramo
  const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
  const une=l=>mergeGeometries(l.map(g=>g.index?g.toNonIndexed():g));
  const veta=(g,ku,kv)=>{const u=g.attributes.uv,o=Math.random();for(let i=0;i<u.count;i++)u.setXY(i,o+u.getY(i)*kv,u.getX(i)*ku);return g};
  const tubo=(pts,rad)=>{const c=new THREE.CatmullRomCurve3(pts,false,'centripetal');return veta(new THREE.TubeGeometry(c,Math.max(2,pts.length-1),rad,7,false),c.getLength()*.9,.06)};
  const barra=(a,b,rad)=>veta(new THREE.TubeGeometry(new THREE.LineCurve3(a,b),1,rad,8,false),a.distanceTo(b)*.9,.06);
  const talla=(sh,z0,z1,bisel=.004)=>{const g=new THREE.ExtrudeGeometry(sh,{depth:z1-z0-bisel*2,bevelEnabled:true,bevelSize:bisel,bevelOffset:-bisel,bevelThickness:bisel,bevelSegments:1,curveSegments:14}),u=g.attributes.uv,o=Math.random();for(let i=0;i<u.count;i++)u.setXY(i,o+u.getY(i)*.9,o+u.getX(i)*.9);return g.translate(0,0,z0+bisel)};
  let pieza=null;

  // Portadas
  const covers=new Map();
  const cover=b=>{const k=b.cover||'t'+b.title+b.author;let c=covers.get(k);if(!c)covers.set(k,c=T.cover(b));return c};

  // Notas
  const placas=new Map();
  const placa=n=>{const k=num(n);if(!placas.has(k))placas.set(k,T.placa(k));return placas.get(k)};

  // Rótulos: todos con el mismo tamaño de letra, en una o dos filas
  const RH=94*U,FR=n=>T.FR(n),med=document.createElement('canvas').getContext('2d');
  const filasDe=(name,s,max)=>{med.font=FR(s);if(med.measureText(name).width<=max)return[name];
    const w=name.split(' ');let best=null;for(let i=1;i<w.length;i++){const l=[w.slice(0,i).join(' '),w.slice(i).join(' ')],m=Math.max(...l.map(t=>med.measureText(t).width));if(m<=max&&(!best||m<best.m))best={l,m}}return best?.l};
  let letra=100;
  const esMural=d=>d?.mural!==undefined,RM=150; // el tablón ocupa medio tramo; su rótulo mide RM y lleva su propia letra
  const ancho=d=>esMural(d)?385:900;
  const letraDe=d=>{let n=letra;if(esMural(d))while(n>40&&!filasDe(d.name,n,ancho(d)))n-=2;return n};
  const plaque=(d,w)=>{
    const {name}=d,max=ancho(d),n=letraDe(d),o=new THREE.Mesh(plane,T.rotulo()(cv(...(k=>[Math.round(w*k),Math.round(RH*k)])(1024/(322*W/ANCHO)),(g,a,h)=>T.pinta(g,a,h,d,n,filasDe(name,n,max)||[name]))));o.scale.set(w,RH,1);return o};

  // Un apartado = una estantería vertical
  let sunX=null,W=1.25,bays=[],data=[],view={w:1,h:1,top:84};
  const tmp=new THREE.Color();
  // Los tramos se cuentan por su número (u, con el centro en el entero); X da su sitio en la pared y N hace la cuenta inversa
  const parte=i=>esMural(data[i])?.5:1,borde=i=>{let x=-.5;for(let k=0;k<i;k++)x+=parte(k);return i<0?i-.5:x};
  const X=u=>{const i=Math.floor(u+.5);return(borde(i)+(u+.5-i)*parte(i))*W},N=x=>{const p=x/W;if(p<-.5)return p;let i=0,b=-.5;while(p>=b+parte(i))b+=parte(i++);return i-.5+(p-b)/parte(i)};
  const T=tema({THREE:{...THREE,mergeGroups:l=>mergeGeometries(l,true)},scene,hemi,sun,prop:(o,f)=>prop(o,()=>f(W)),cv,box,mesh,une,wrap,tl,V,tubo,barra,talla,U,Y,ANCHO,HUECO,BALDA,plane,cube,paint,num,ancho,nitido}),tallar=T.tallar;
  const none=new THREE.MeshBasicMaterial({visible:false});
  const build=(d,i)=>{
    if(pieza?.W!==W){if(pieza){for(const q of ['b','k'])pieza[q].dispose();for(const [q] of pieza.x)q.dispose()}pieza=tallar(W)}
    const ux=W/ANCHO,w=W*parte(i),g=new THREE.Group(),books=[],cw=HUECO/3*ux;
    const fija=(q,m,x=0,cast=true)=>{const o=new THREE.Mesh(q,m);o.position.x=x;o.castShadow=cast;o.receiveShadow=true;o.userData.fijo=true;g.add(o)};
    const poste=(x,n)=>{const f=T.poste(n);f.position.x=x;g.add(f)};poste(-w/2,i);if(i===data.length-1)poste(w/2,i+1);
    const p=plaque(d,(esMural(d)?RM:322)*ux);p.position.set(0,Y(62),.366);g.add(p);T.cornisa(g,w,i,esMural(d)?4:7);
    if(esMural(d))T.mural(g,W,d.mural);
    else{
      fija(pieza.k,T.fondo(d,i),0,false);fija(pieza.b,T.mueble);pieza.x.forEach(([q,m])=>fija(q,m));
      let y0=122;for(const [t] of BALDA){const a=new THREE.Mesh(plane,aoM);a.scale.set(HUECO*ux,(t-y0)*U,1);a.position.set(0,Y((t+y0)/2),.021);g.add(a);y0=t+13}
      d.puestos.forEach((b,j)=>{if(!b)return;
        const c=cover(b),[apoyo,canto]=BALDA[Math.floor(j/3)],t=(j%3+.5)/3*2-1,x=t*(HUECO/2-3)*ux,y=Y(apoyo),bh=ALTO*U,o=new THREE.Mesh(T.libro,[c.mat,c.tela,T.paginas]);
        const fit=()=>{const w=Math.min(bh*c.ar,cw*.9),h=Math.min(bh,w/c.ar);o.scale.set(w,h,Math.min(.05,w*.18));o.position.y=y+h/2*.995+.002};fit();c.fit.add(fit);
        o.position.x=x;o.position.z=.215;o.rotation.set(-.09,-t*.12,0,'YXZ');o.castShadow=o.receiveShadow=true;o.userData={book:b,bay:i,fijo:true};g.add(o);
        books.push({b,x,y:y+bh/2,o});
        if(b.pend){const s=new THREE.Mesh(plane,T.sello);s.scale.set(.235,.075,1);s.position.set(x,y+bh*.16,.268);s.rotation.set(-.09,-t*.12,.1,'YXZ');s.userData={...o.userData};g.add(s)}
        if(b.rating){const n=new THREE.Mesh(cube,placa(b.rating));n.scale.set(...T.nota,.006);n.position.set(x,Y(canto),.334);n.userData={...o.userData,placa:true};g.add(n)}});
    }
    const hit=new THREE.Mesh(plane,none);hit.scale.set(w,ROOF,1);hit.position.set(0,ROOF/2,.004);hit.userData={bay:i};g.add(hit);
    scene.add(g);return{g,d,books,cx:0}};

  const rebuild=()=>{
    if(sobre){sobre=null;onNota(null)}
    for(const c of covers.values())c.fit.clear();
    for(const b of bays){scene.remove(b.g);b.g.traverse(o=>{if(!o.isMesh||o.userData.fijo)return;if(o.geometry!==plane&&o.geometry!==cube)o.geometry.dispose();if(o.geometry===plane&&![aoM,none].includes(o.material)){o.material.map?.dispose();o.material.dispose()}})}
    const alto=1024*RH/(W*322/ANCHO);for(letra=Math.floor((alto-44)*.435);letra>40&&!data.every(d=>esMural(d)||filasDe(d.name,letra,ancho(d)));letra-=2);bays=data.map(build);place();paint()};

  // Cámara: posición (x,y) y distancia d a la pared
  const at={x:0,y:1.7,d:9},to={x:0,y:1.7,d:9};let total=3.5,D=9;
  const near=()=>Math.min(D*.8,Math.max(W*1.12/2/TAN/(view.w/view.h),.42/TAN));
  const clamp=o=>{o.d=Math.min(D,Math.max(.62,o.d));const hh=o.d*TAN;o.y=Math.min(LOW+total-hh,Math.max(LOW+hh,o.y));const hw=hh*view.w/view.h;if(data.length)o.x=Math.min(o.x,X(data.length-.5)+LADO/2*W-hw);o.x=Math.max(o.x,hw-W/2-LADO/2*W)};
  const place=()=>{const aqui=N(at.x),w=(x,n)=>{const u=x/W;return X(u+n*Math.max(0,Math.round((aqui-u)/n)))};bays.forEach((b,i)=>{const x=b.g.position.x=X(i);b.g.visible=Math.abs(x-at.x)<D*TAN*view.w/view.h+W*2});for(const p of props)p.o.position.x=w(p.f(),p.o.luz||12);const sx=Math.round(at.x/W)*W;if(sx!==sunX){sunX=sx;sun.position.set(sx-3.2,5.6,7.5);sun.target.position.set(sx,1.3,0);gl.shadowMap.needsUpdate=true}};
  let faded=-1,seen=true;
  const fade=()=>{const a=Math.min(1,Math.max(0,(at.d/D-.62)/.25));if(a===faded&&props.length===fade.n)return;faded=a;fade.n=props.length;if(a>.5!==seen){seen=a>.5;gl.shadowMap.needsUpdate=true}for(const {o} of props){if(o.userData.siempre||o.luz)continue;o.visible=a>0;o.traverse(m=>{if(m.isMesh){m.material.transparent=a<1;m.material.opacity=a*(m.material.userData.op??1);m.castShadow=a>.5&&!m.userData.sinSombra}if(m.isSprite)m.material.opacity=a})}};
  // Ancho de cada estantería: caben enteras las abiertas y, si hay más a la derecha, asoma la siguiente para que se intuya que la pared sigue
  const ASOMA=.42,MIN=1.08,MAX=1.7;
  const medida=()=>{const libre=view.w/((view.h-view.top)/(ROOF-LOW)),n=borde(Math.min(5,data.length))+.5+Math.max(0,5-data.length),mas=data.length>5;
    if(!mas&&libre/(n+LADO)>=MIN)return Math.min(MAX,libre/(n+LADO));
    if(mas&&libre/(n+LADO+ASOMA)>=MIN)return Math.min(MAX,libre/(n+LADO+ASOMA));
    const v=libre/MIN-LADO,f=v%1;return f>.3&&f<.85||v<1?MIN:Math.min(MAX,libre/(Math.max(1,Math.floor(v-.3))+LADO+ASOMA))};
  const layout=()=>{
    if(!canvas.clientWidth||!canvas.clientHeight)return;view.w=canvas.clientWidth;view.h=canvas.clientHeight;
    gl.setPixelRatio(Math.min(2,matchMedia('(pointer:coarse)').matches?devicePixelRatio:Math.max(1.5,devicePixelRatio)));gl.setSize(view.w,view.h,false);cam.aspect=view.w/view.h;cam.updateProjectionMatrix();
    const wasFar=to.d>=D*.98,S=(view.h-view.top)/(ROOF-LOW);total=view.h/S;D=total/2/TAN;
    const nw=medida(),bay=at.x/W,tb=to.x/W;
    if(Math.abs(nw-W)>.02||!bays.length){W=nw;at.x=bay*W;to.x=tb*W;rebuild()}
    if(wasFar)to.d=at.d=D;clamp(to);clamp(at);place();fade();paint()};
  const placasA=()=>{const a=Math.min(1,Math.max(0,(.78-at.d/D)/.2));for(const m of placas.values()){m.opacity=a;m.visible=a>0}};
  let sobre=null;const v3=new THREE.Vector3();
  const nube=()=>{if(!sobre)return;const {o,b}=sobre,r=canvas.getBoundingClientRect(),pr=y=>{v3.set(0,y,.5).applyMatrix4(o.matrixWorld).project(cam);return[r.left+(v3.x+1)/2*r.width,r.top+(1-v3.y)/2*r.height]};onNota(b.nube,pr(.5),pr(-.5))};
  const apunta=h=>{const b=h?.object.userData.book,ok=b?.nube&&at.d<D*.7;if(!ok){if(sobre){sobre=null;onNota(null)}return}if(sobre?.b===b)return;const f=bays[h.object.userData.bay].books.find(x=>x.b===b);sobre={b,o:f.o};nube()};
  let far=null;
  const report=()=>{const f=to.d>D*.9;if(f!==far)onVista(far=f)};
  let last=0,vivo=0,abierta=true;const RITMO=matchMedia('(pointer:coarse)').matches?80:45; // el gato, el vaho y las luces se mueven a pocos fotogramas para no gastar batería
  const tick=t=>{
    if(!abierta)return;requestAnimationFrame(tick);const dt=Math.min(.12,(t-last)/1000);last=t;if(canvas.hidden)return;
    const dx=to.x-at.x,dy=to.y-at.y,dd=to.d-at.d;
    if(Math.abs(dx)+Math.abs(dy)+Math.abs(dd)>.0006){const k=calm?1:1-Math.exp(-dt*7);at.x+=dx*k;at.y+=dy*k;at.d+=dd*k;place();fade();dirty=Math.max(dirty,1)}
    if(!calm&&t-vivo>RITMO&&faded>0&&!document.querySelector('dialog[open],.pagina:not([hidden])')){vivo=t;const hw=at.d*TAN*view.w/view.h+.5;for(const {o} of props)if(o.userData.vivo&&Math.abs(o.position.x-at.x)<hw){o.userData.vivo(t/1000,faded);dirty=Math.max(dirty,1)}}
    if(!dirty)return;dirty--;
    cam.position.set(at.x,at.y,at.d+DEPTH);cam.lookAt(at.x,at.y,0);placasA();gl.render(scene,cam);if(sobre&&at.d>D*.75)apunta(null);nube()};
  const go=(x,y,d)=>{to.x=x;to.y=y;to.d=d;clamp(to);report()};
  const near0=i=>bays[i].g.position.x+bays[i].cx;

  // Ratón, dedos y rueda
  const ray=new THREE.Raycaster(),v2=new THREE.Vector2();
  const pick=(px,py)=>{const r=canvas.getBoundingClientRect();v2.set((px-r.left)/r.width*2-1,1-(py-r.top)/r.height*2);ray.setFromCamera(v2,cam);return ray.intersectObjects(bays.map(b=>b.g)).find(h=>h.object.userData.bay!==undefined)};
  const unit=()=>2*to.d*TAN/view.h;
  const zoom=(f,px,py)=>{const r=canvas.getBoundingClientRect(),ox=(px-r.left-r.width/2)*unit(),oy=(r.top+r.height/2-py)*unit(),d0=to.d;to.d=Math.min(D,Math.max(.62,to.d*f));const k=1-to.d/d0;to.x+=ox*k;to.y+=oy*k;clamp(to);report()};
  const pts=new Map();let moved=0,gap=0;
  canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1)moved=0;gap=0});
  canvas.addEventListener('pointermove',e=>{
    const p=pts.get(e.pointerId);if(!p){const h=e.pointerType==='mouse'?pick(e.clientX,e.clientY):null;if(e.pointerType==='mouse')apunta(h);canvas.style.cursor=h?'pointer':'grab';return}
    const dx=e.clientX-p[0],dy=e.clientY-p[1];moved+=Math.abs(dx)+Math.abs(dy);pts.set(e.pointerId,[e.clientX,e.clientY]);
    const n=pts.size;to.x-=dx*unit()/n;to.y+=dy*unit()/n;clamp(to);
    if(n===2){const [a,b]=[...pts.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)zoom(gap/g,(a[0]+b[0])/2,(a[1]+b[1])/2);gap=g;moved=99}
    if(moved>6){apunta(null);canvas.style.cursor='grabbing';if(!calm){at.x+=(to.x-at.x)*.5;at.y+=(to.y-at.y)*.5;place();dirty=2}}});
  const up=e=>{
    const was=pts.delete(e.pointerId);gap=0;if(!was||moved>6||e.type!=='pointerup')return;
    const h=pick(e.clientX,e.clientY);if(!h)return;const {bay,book}=h.object.userData;
    if(book&&to.d<near()*1.5){if(e.pointerType==='touch'&&book.nube&&sobre?.b!==book)return apunta(h);apunta(null);return onLibro(book)}
    apunta(null);
    go(near0(bay),h.point.y,near())};
  canvas.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')apunta(null)});
  canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
  canvas.addEventListener('wheel',e=>{e.preventDefault();const m=e.deltaMode?30:1;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey){to.x+=(e.deltaX||e.deltaY)*m*unit();clamp(to);return}zoom(Math.exp(Math.max(-90,Math.min(90,e.deltaY*m))*.0022),e.clientX,e.clientY)},{passive:false});
  const mira=new ResizeObserver(layout);mira.observe(canvas);
  requestAnimationFrame(tick);

  return{
    datos(d){const first=!data.length;data=d;if(first){layout();to.x=at.x=0;clamp(to);clamp(at);place()}else{const nw=medida();if(Math.abs(nw-W)>.02){at.x*=nw/W;to.x*=nw/W;W=nw}rebuild();clamp(to);clamp(at);place()}report()},
    margen(px){view.top=px;layout()},
    lejos(){go(0,1.6,D)},
    bay(i,y=2.4){go(near0(i),y,near())},
    libro(id,i){const f=bays[i]?.books.find(x=>x.b.id===id);if(f)go(near0(i),f.y-.03,near())},
    mover(n){const m=to.d>D*.9?to.x+n*W:X(Math.min(data.length-1,Math.max(0,Math.round(N(to.x))+n)));go(m,to.y,to.d)},
    subir(n){go(to.x,to.y+n*.48,to.d)},
    acercar(f){const r=canvas.getBoundingClientRect();zoom(f,r.left+r.width/2,r.top+r.height/2)},
    cierra(){abierta=false;mira.disconnect();onNota(null);scene.traverse(o=>{if(o.isMesh)o.geometry.dispose()});pm.dispose();gl.dispose();gl.forceContextLoss()},
    estado:()=>({W,visibles:view.w*2*to.d*TAN/view.h/W,lejos:to.d>D*.9,info:gl.info.render})
  };
}
