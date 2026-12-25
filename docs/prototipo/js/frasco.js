/* Frasco en 3D: los dulces caen y se acomodan con choques entre esferas. Se dibuja solo mientras algo se mueve. */
(function(){var E=$('#esc');function sin(){E.innerHTML='<img src="img/frasco.webp" alt="">'}
if(!window.THREE){sin();return}var T=THREE,R;try{R=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){sin();return}
var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.92;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;E.appendChild(R.domElement);
var s=new T.Scene(),c=new T.PerspectiveCamera(27,1,.1,60),g=new T.Group();s.add(g);
/* estudio de luz */
var es=new T.Scene();function luz(x,y,z,w,h,k){var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(k,k,k*.97),side:2}));m.position.set(x,y,z);m.lookAt(0,1,0);es.add(m)}
es.background=new T.Color(.2,.195,.185);luz(-6,4,2.5,1.6,8,6);luz(6,4,1,.8,8,5);luz(0,9,0,5,5,2.4);luz(-1.5,2,9,.5,6,2);
var pm=new T.PMREMGenerator(R);s.environment=pm.fromScene(es,.03).texture;
var L=new T.DirectionalLight(0xfff4e4,1.5);L.position.set(-4,8,4.5);L.castShadow=true;L.intensity=1.15;L.shadow.mapSize.set(1024,1024);L.shadow.radius=7;L.shadow.bias=-.0006;var q=L.shadow.camera;q.left=-4;q.right=4;q.top=5;q.bottom=-3;s.add(L);
var sc=document.createElement('canvas');sc.width=sc.height=256;var sx=sc.getContext('2d'),gg=sx.createRadialGradient(128,128,40,128,128,128);gg.addColorStop(0,'rgba(35,25,15,.62)');gg.addColorStop(.45,'rgba(35,25,15,.24)');gg.addColorStop(1,'rgba(35,25,15,0)');sx.fillStyle=gg;sx.fillRect(0,0,256,256);var pi=new T.Mesh(new T.PlaneGeometry(4.3,4.3),new T.MeshBasicMaterial({map:new T.CanvasTexture(sc),transparent:true,depthWrite:false}));pi.rotation.x=-Math.PI/2;pi.position.set(.15,-.03,0);s.add(pi);
var RJ=1.18,H=3.05,r=.2,N=130;
var V=T.Vector2,pr=[[0,.02],[RJ-.12,.02],[RJ+.02,.1],[RJ+.07,.26],[RJ+.07,H-.55],[RJ+.02,H-.3],[RJ-.13,H-.12],[RJ-.13,H]].map(function(a){return new V(a[0],a[1])});
var vid=new T.MeshPhysicalMaterial({color:0xdfe6e2,roughness:.02,metalness:0,transparent:true,opacity:.17,envMapIntensity:2.1,side:T.DoubleSide,depthWrite:false,clearcoat:1});
var fr=new T.Mesh(new T.LatheGeometry(new T.SplineCurve(pr).getPoints(60),72),vid);fr.renderOrder=3;g.add(fr);
var gr=new T.MeshPhysicalMaterial({color:0xb9c4be,roughness:.04,transparent:true,opacity:.62,envMapIntensity:1.6});[[RJ-.13,H,.045],[RJ-.02,.09,.06]].forEach(function(a){var t=new T.Mesh(new T.TorusGeometry(a[0],a[2],14,72),gr);t.rotation.x=Math.PI/2;t.position.y=a[1];t.renderOrder=4;g.add(t)});
var ta=new T.Group(),ma=new T.MeshStandardMaterial({color:0x17130f,roughness:.42,metalness:.15}),t1=new T.Mesh(new T.CylinderGeometry(RJ-.02,RJ-.02,.2,72),ma),t2=new T.Mesh(new T.SphereGeometry(.17,32,24),new T.MeshStandardMaterial({color:0xb98b4a,roughness:.25,metalness:.9}));t2.position.y=.24;ta.add(t1,t2);g.add(ta);
/* etiqueta */
var cv=document.createElement('canvas');cv.width=1024;cv.height=512;var x=cv.getContext('2d'),tx=new T.CanvasTexture(cv);tx.encoding=T.sRGBEncoding;tx.anisotropy=8;
var et=new T.Mesh(new T.CylinderGeometry(RJ+.085,RJ+.085,.74,48,1,true,-.45,.9),new T.MeshStandardMaterial({map:tx,roughness:.85}));et.position.y=2.02;et.renderOrder=5;g.add(et);
function rot(n){x.fillStyle='#FAF9F6';x.fillRect(0,0,1024,512);x.strokeStyle='#17130F';x.lineWidth=3;x.strokeRect(26,26,972,460);x.fillStyle='#17130F';x.textAlign='center';x.font='400 168px "Bodoni Moda",Didot,Georgia,serif';x.fillText('Almíbar',512,262);x.font='500 52px "Instrument Sans",sans-serif';x.fillText(n+' piezas',512,386);tx.needsUpdate=true}
/* dulces */
var ge=new T.SphereGeometry(r*.97,30,22),p=ge.attributes.position,v=new T.Vector3();for(var i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();var b=Math.sin(v.x*8+v.y*4)*Math.sin(v.y*10+v.z*3)*Math.sin(v.z*9+v.x*5);v.multiplyScalar(r*(.955+.05*b));p.setXYZ(i,v.x,v.y,v.z)}ge.computeVertexNormals();
var M=new T.InstancedMesh(ge,new T.MeshStandardMaterial({roughness:.42,envMapIntensity:.8}),N);M.castShadow=M.receiveShadow=true;M.frustumCulled=false;g.add(M);
var P=[],O=new T.Object3D(),rn=(function(a){return function(){a=(a*16807)%2147483647;return a/2147483647}})(77);
for(i=0;i<N;i++)P.push({x:0,y:-9,z:0,a:0,b:-9,c:0,k:0,t:0,on:0,rx:rn()*6,ry:rn()*6,f:rn()});
var meta=0,col=[],tapa=H+4,cerr=0,quie=0,raf=0,gx=0,ox=0,C=new T.Color();
function pinta(){P.forEach(function(d,i){C.set(col[Math.floor(d.f*col.length)]).convertSRGBToLinear();M.setColorAt(i,C)});M.instanceColor.needsUpdate=true}
function paso(){var n=0,mv=0,i,j,d,e;for(i=0;i<N;i++){d=P[i];if(!d.on)continue;n++;var vx=(d.x-d.a)*.985,vy=(d.y-d.b)*.992,vz=(d.z-d.c)*.985;d.a=d.x;d.b=d.y;d.c=d.z;d.x+=vx;d.y+=vy-.0052;d.z+=vz}
 for(var it=0;it<5;it++){for(i=0;i<N;i++){d=P[i];if(!d.on)continue;for(j=i+1;j<N;j++){e=P[j];if(!e.on)continue;var X=e.x-d.x,Y=e.y-d.y;if(Y>.4||Y<-.4)continue;var Z=e.z-d.z,D=X*X+Y*Y+Z*Z;if(D<.16&&D>1e-6){D=Math.sqrt(D);var k=(.4-D)/D*.5;X*=k;Y*=k;Z*=k;d.x-=X;d.y-=Y;d.z-=Z;e.x+=X;e.y+=Y;e.z+=Z}}
  var W=(d.y>H-.3?RJ-.2:RJ-.02)-r,h=Math.hypot(d.x,d.z);if(h>W){d.x*=W/h;d.z*=W/h}if(d.y<r+.05)d.y=r+.05}}
 for(i=0;i<N;i++){d=P[i];if(!d.on)continue;var m=Math.abs(d.x-d.a)+Math.abs(d.y-d.b)+Math.abs(d.z-d.c);if(m>.004)mv++;if(d.y<H-.4&&d.y-d.b<0&&m<.03){d.a+=(d.x-d.a)*.35;d.c+=(d.z-d.c)*.35;d.b+=(d.y-d.b)*.2}d.rx+=(d.z-d.c)*3;d.ry+=(d.x-d.a)*3}
 return mv}
function pon(n,k){meta=n;col=k;pinta();rot(n);cerr=0;quie=0;var on=P.filter(function(d){return d.on});if(on.length>n)on.sort(function(a,b){return b.y-a.y}).slice(0,on.length-n).forEach(function(d){d.on=0;d.t=-1});
 if(quieto){for(var i=0;i<700;i++){suelta(2);paso()}cerr=1;tapa=H+.1}arranca()}
function suelta(m){var on=0;P.forEach(function(d){on+=d.on});for(var i=0;i<N&&on<meta&&m;i++){var d=P[i];if(d.on)continue;d.on=1;d.t=0;var a=rn()*6.28,h=rn()*.55;d.x=d.a=Math.cos(a)*h;d.z=d.c=Math.sin(a)*h;d.y=H+1.3+rn()*1.1;d.b=d.y+.07;on++;m--}return on>=meta}
var tic=0;function cuadro(){raf=0;tic++;var todos=meta?(tic%2?suelta(1):0):1,mv=paso()+0;paso();var on=0;P.forEach(function(d){on+=d.on});if(on>=meta&&mv<meta*.25)quie++;else quie=0;if(quie>14)cerr=1;
 var vivo=!(cerr&&Math.abs(tapa-(H+.1))<.004);tapa+=((cerr?H+.1:H+4)-tapa)*(cerr?.09:.16);dib();gx+=(ox-gx)*.08;if(vivo||Math.abs(ox-gx)>.002)arranca()}
function dib(){P.forEach(function(d,i){O.position.set(d.x,d.y,d.z);O.rotation.set(d.rx,d.ry,0);d.k+=((d.on?1:0)-d.k)*(quieto?1:.22);O.scale.setScalar(Math.max(d.k,.0001));O.updateMatrix();M.setMatrixAt(i,O.matrix)});M.instanceMatrix.needsUpdate=true;ta.position.y=tapa;ta.visible=tapa<H+3.4;g.rotation.y=gx;R.render(s,c)}
function arranca(){if(!raf&&E.offsetParent)raf=requestAnimationFrame(cuadro)}
function mide(){var w=E.clientWidth,h=E.clientHeight;if(!w)return;R.setPixelRatio(Math.min(devicePixelRatio||1,1.75));R.setSize(w,h,false);c.aspect=w/h;var z=Math.max(9.4,7.4/c.aspect);c.position.set(0,3.1,z);c.lookAt(0,1.72,0);c.updateProjectionMatrix();dib();arranca()}
var ro=new ResizeObserver(mide);ro.observe(E);if(!quieto)E.addEventListener('pointermove',function(e){var b=E.getBoundingClientRect();ox=((e.clientX-b.left)/b.width-.5)*.5;arranca()});
window.frasco={pon:pon,mide:mide,listo:function(){return cerr&&!raf},cuadros:function(){return tic}};pon(TA[S.ta].z,TE[S.te].k);mide();document.fonts&&document.fonts.load('168px "Bodoni Moda"').then(function(){rot(meta);dib()});
})();
