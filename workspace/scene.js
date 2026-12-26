'use strict';
const T=THREE, $=s=>document.getElementById(s), PI=Math.PI, turn=PI/2, rad=PI/180;
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
let seed=1713;
function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const pick=list=>list[Math.floor(random()*list.length)];
const scene=new T.Scene(), world=new T.Group(), camera=new T.OrthographicCamera(-1,1,1,-1,.05,145);
const renderer=new T.WebGLRenderer({canvas:$('stage'),alpha:true,antialias:true,powerPreference:'high-performance'});
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFShadowMap;
renderer.shadowMap.autoUpdate=false;
const sun=new T.DirectionalLight(0xffedd8,1.49);
sun.position.set(-3,24,17);
sun.target.position.set(10,0,7);
sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-18,right:18,bottom:-16,top:16,near:1,far:60});
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.mapSize.set(2048,2048);
sun.shadow.bias=-.00016;sun.shadow.normalBias=.011;
const sky=new T.HemisphereLight(0xfffaf3,0xd1bdab,1.34);
scene.add(sun,sun.target,sky);
const fill=new T.DirectionalLight(0xe1eeff,.46);
fill.position.set(8,10,-7);scene.add(fill);
const geom={
 box:new T.BoxGeometry(),tube:new T.CylinderGeometry(.5,.5,1,36),
 pot:new T.CylinderGeometry(.5,.38,1,32),orb:new T.SphereGeometry(.5,14,10),
 wire:new T.CylinderGeometry(.5,.5,1,6),ring:new T.TorusGeometry(.5,.065,12,48),
 card:new T.PlaneGeometry(),tile:new T.PlaneGeometry().rotateX(-turn)
};
const soft=new T.Shape();
soft.moveTo(-.46,-.42);
soft.quadraticCurveTo(-.46,-.46,-.42,-.46);
for(const [x,z,dx,dz,ex,ez] of [[.42,-.46,.46,-.46,.46,-.42],[.46,.42,.46,.46,.42,.46],
 [-.42,.46,-.46,.46,-.46,.42],[-.46,-.42,-.46,-.46,-.42,-.46]]){
  soft.lineTo(x,z);soft.quadraticCurveTo(dx,dz,ex,ez);
}
geom.soft=new T.ExtrudeGeometry(soft,{depth:.92,bevelSize:.04,bevelThickness:.04,bevelSegments:2,curveSegments:2}).translate(0,0,-.46);
const glass=new T.MeshPhongMaterial({color:0xb4e6ee,transparent:true,opacity:.23,shininess:80,depthWrite:false});
function group(parent,x=0,y=0,z=0,yaw=0){
 const g=new T.Group();parent.add(g);g.position.set(x,y,z);g.rotation.y=yaw;return g;
}
function mesh(parent,kind,x,y,z,w,h,d,finish){
 const mat=surface(kind,finish);
 const obj=new T.Mesh(typeof kind==='string'?geom[kind]:kind,mat);
 obj.position.set(x,y,z);obj.scale.set(w,h,d);
 obj.tint=new T.Color(finish?.isMaterial||mat===alloy?0xffffff:finish);
 parent.add(obj);return obj;
}
const box=(p,x,y,z,w,h,d,c)=>mesh(p,'box',x,y,z,w,h,d,c);
const round=(p,x,y,z,w,h,d,c)=>mesh(p,'soft',x,y,z,w,h,d,c);
const tube=(p,x,y,z,w,h,c)=>mesh(p,'tube',x,y,z,w,h,w,c);
const ball=(p,x,y,z,w,h,d,c)=>mesh(p,'orb',x,y,z,w,h,d,c);
const label=(p,x,y,z,w,h,c)=>mesh(p,'card',x,y,z,w,h,1,c);
const tile=(p,x,y,z,w,d,c)=>mesh(p,'tile',x,y,z,w,1,d,c);
function line(p,a,b,width,c){
 const v=V(...a),d=V(...b).sub(v),mid=v.addScaledVector(d,.5);
 const m=mesh(p,'wire',mid.x,mid.y,mid.z,width,d.length(),width,c);
 m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return m;
}
function cable(p,points,width,c){
 const g=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>V(...a))),24,width,6,false);
 return mesh(p,g,0,0,0,1,1,1,c);
}
const objects=[],floorObjects=[],cuts=[],motions=new Map();
function item(p,name,x,y,z,yaw,description,span=2.65){
 const g=group(p,x,y,z,yaw);
 g.info={name,node:g,description,span,actions:[],point:V(0,.1,0),yaw:null};
 objects.push(g.info);return g;
}
function action(g,title,run){g.info.actions.push({title,run});return g}
function swivel(g,hinge,prop,key,from,to,verb='Open',undo='Close'){
 let open=false;
 action(g,()=>open?undo:verb,()=>{
  open=!open;move(hinge[prop],key,open?to:from);return open?undo+' to return it.':'Back in place.';
 });
}
function move(target,key,end){
 let m=motions.get(target);if(!m){m={};motions.set(target,m)}
 m[key]={start:target[key],end,time:performance.now()};invalidate();
}
function advance(now){
 for(const [node,set] of motions){
  for(const [key,m] of Object.entries(set)){
   const t=clamp((now-m.time)/420,0,1);node[key]=m.start+(m.end-m.start)*t*t*(3-2*t);
   if(t===1)delete set[key];
  }
  if(!Object.keys(set).length)motions.delete(node);
 }
}
const batches=[],ray=new T.Raycaster();
function bake(){
 const grouped=new Map();
 function visit(node,owner){
  owner=node.info||owner;
  if(node.isMesh){
   const key=node.geometry.id+':'+node.material.id;
   if(!grouped.has(key))grouped.set(key,[]);
   grouped.get(key).push({node,owner});
  }
  for(const child of node.children)visit(child,owner);
 }
 visit(world,null);
 for(const list of grouped.values()){
  const {geometry,material}=list[0].node,b=new T.InstancedMesh(geometry,material,list.length);
  b.castShadow=!material.transparent&&!material.isMeshBasicMaterial;
  b.receiveShadow=!material.isMeshBasicMaterial;
  b.parts=list;b.entries=[];
  if(!geometry.boundingSphere)geometry.computeBoundingSphere();
  for(const part of list)part.bounds=new T.Sphere();
  scene.add(b);batches.push(b);
 }
 sync();
}
function sync(){
 world.updateMatrixWorld(true);
 function visibility(node,parent){
  node.drawn=parent&&node.visible;
  for(const c of node.children)visibility(c,node.drawn);
 }
 visibility(world,true);
 for(const batch of batches){
  for(const part of batch.parts){
   part.bounds.copy(batch.geometry.boundingSphere).applyMatrix4(part.node.matrixWorld);
  }
 }
 renderer.shadowMap.needsUpdate=true;
}
const viewVolume=new T.Frustum(),clipTransform=new T.Matrix4();
function packView(){
 clipTransform.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
 viewVolume.setFromProjectionMatrix(clipTransform);
 for(const plane of viewVolume.planes)plane.constant+=2.25;
 for(const batch of batches){
  let n=0;
  for(const part of batch.parts){
   if(!part.node.drawn||!viewVolume.intersectsSphere(part.bounds))continue;
   batch.entries[n]=part;
   batch.setMatrixAt(n,part.node.matrixWorld);
   batch.setColorAt(n++,part.node.tint);
  }
  batch.entries.length=batch.count=n;
  batch.visible=n>0;
  if(n){
   batch.instanceMatrix.needsUpdate=batch.instanceColor.needsUpdate=true;
   batch.computeBoundingSphere();
  }
 }
}
function hit(x,y){
 ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},camera);
 for(const h of ray.intersectObjects(batches,false)){
  const entry=h.object.entries[h.instanceId];
  if(entry.owner&&entry.node.drawn&&!entry.node.material.transparent)return {...entry,point:h.point,uv:h.uv};
 }
}
