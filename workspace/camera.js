'use strict';
const homePose={x:studioX,y:.76,z:8.4,a:-.365,e:.735,w:36};
let pose={...homePose},flight=null,frame=0,update=true,active=null,overview=true,needsCut=true;
const historyViews=[],pointerList=new Map(),stage=$('stage'),lowMotion=matchMedia('(prefers-reduced-motion: reduce)');
function invalidate(dirty=false){
 if(dirty)update=true;
 if(!frame)frame=requestAnimationFrame(renderFrame);
}
function orientation(g){
 const q=g.getWorldQuaternion(new T.Quaternion()),r=V(0,0,1).applyQuaternion(q);
 return Math.atan2(r.x,r.z);
}
function homeBounds(){
 const portrait=innerWidth/innerHeight<.81;
 homePose.a=portrait?-1.42:-.365;homePose.e=portrait?.926:.735;
 const a=homePose.a,e=homePose.e,aspect=innerWidth/innerHeight;
 const X=[],Y=[];
 for(const [x,z] of planCorners){
  for(const y of [-.46,2.55]){
   X.push(Math.cos(a)*x-Math.sin(a)*z);
   Y.push(y*Math.cos(e)-(Math.sin(a)*x+Math.cos(a)*z)*Math.sin(e));
  }
 }
 const mid=r=>(Math.min(...r)+Math.max(...r))/2,extent=r=>Math.max(...r)-Math.min(...r);
 const cx=mid(X),cz=(.76*Math.cos(e)-mid(Y))/Math.sin(e);
 homePose.x=cx*Math.cos(a)+cz*Math.sin(a);homePose.z=-cx*Math.sin(a)+cz*Math.cos(a);
 homePose.w=Math.max(extent(X)*1.054,extent(Y)*aspect/Math.max(.51,1-132/innerHeight));
}
function resize(){
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.85,Math.sqrt(3500000/(innerWidth*innerHeight))));renderer.setSize(innerWidth,innerHeight,false);
 homeBounds();if(overview){flight=null;pose={...homePose}}
 invalidate();
}
const blockers=objects.filter(i=>['Stock shelves','Potted plant','Visitor chair','Swivel chair','Café table','Washroom stall','Fabric divider','Waiting area seating','Map table','Water cooler'].includes(i.name));
function updatePanels(){
 const cutDepth=pose.e<.42 ? 11 : 6;
 let changed=false;
 for(const entry of cuts){
  const {upper,x,z,axis,w}=entry,dx=x-pose.x,dz=z-pose.z;
  const side=axis==='x'?Math.sin(pose.a):Math.cos(pose.a);
  const depth=dx*Math.sin(pose.a)+dz*Math.cos(pose.a);
  const edge=axis==='z'?((z>=footprint[0][3]&&side>0)||(z<=.2&&side<0)):
   ((x<=.2&&side<0)||(x>=planWidth-.2&&side>0));
  const near=depth>.18&&depth<cutDepth&&Math.hypot(dx,dz)<w*.5+cutDepth;
  const mask=edge||(pose.w<13&&near);
  const selectedPanel=active&&(active.node.children.includes(upper)||active.node===upper);
  const visible=wallMode===2||(wallMode===0&&!mask)||!!selectedPanel;
  if(visible!==upper.visible){upper.visible=visible;changed=true}
 }
 for(const ob of blockers){
  const {x,z}=ob.node.getWorldPosition(V()),dx=x-pose.x,dz=z-pose.z;
  const depth=dx*Math.sin(pose.a)+dz*Math.cos(pose.a);
  const side=Math.abs(dx*Math.cos(pose.a)-dz*Math.sin(pose.a));
  const visible=wallMode===2||pose.w>4.3||depth<.22||depth>cutDepth||side>pose.w*.42+.58||
   (active&&(active===ob||ob.node.getObjectById(active.node.id)));
  if(ob.node.visible!==!!visible){ob.node.visible=!!visible;changed=true}
 }
 needsCut=false;if(changed)update=true;
}
function project(point){
 const v=point.clone().project(camera);return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2];
}
function renderFrame(now){
 frame=0;
 if(flight){
  const t=lowMotion.matches?1:clamp((now-flight.start)/flight.duration,0,1);
  const f=t*t*t*(t*(t*6-15)+10);
  for(const k of Object.keys(pose)){
   const a=flight.from[k],b=flight.to[k];pose[k]=k==='w'?a*Math.pow(b/a,f):a+(b-a)*f;
  }
  if(t===1)flight=null;needsCut=true;
 }
 if(motions.size){advance(now);update=true}
 if(needsCut)updatePanels();
 if(update){sync();update=false}
 const {a,e,w,x,y,z}=pose,h=w*innerHeight/innerWidth;
 const phone=innerWidth<=700;
 const shift=active?(phone?Math.min(.175,93/innerHeight):.035):0;
 const dx=active&&!phone&&innerWidth>=960?.049:0;
 Object.assign(camera,{left:-(.5+dx)*w,right:(.5-dx)*w,top:(.5-shift)*h,bottom:-(.5+shift)*h});
 camera.position.set(x+64*Math.sin(a)*Math.cos(e),y+64*Math.sin(e),z+64*Math.cos(a)*Math.cos(e));
 camera.lookAt(x,y,z);camera.updateProjectionMatrix();camera.updateMatrixWorld();
 packView();composite(pose,h);
 $('load').hidden=true;
 $('pin').hidden=!overview||!!flight;
 if(overview&&!flight){
  const p=$('pin'),[px,py]=project(receptionDesk.node.localToWorld(receptionDesk.point.clone()));
  p.style.setProperty('--stem',Math.max(14,px-clamp(px-p.offsetWidth/2,6,innerWidth-p.offsetWidth-6))+'px');
  p.style.transform='translate('+Math.round(clamp(px-p.offsetWidth/2,6,innerWidth-p.offsetWidth-6))+'px,'+Math.round(py-p.offsetHeight-35)+'px)';
 }
 if(flight||motions.size)invalidate();
}
function remember(){
 if(historyViews.length>=24)historyViews.shift();
 historyViews.push({p:{...(flight?.to||pose)},selected:active,overview,where:$('location').textContent});
 $('back').disabled=false;
}
function fly(target,duration=845){
 const to={...target};to.a=pose.a+Math.atan2(Math.sin(to.a-pose.a),Math.cos(to.a-pose.a));
 flight={from:{...pose},to,start:performance.now(),duration};
 $('hint').hidden=true;invalidate();
}
function startHome(save=true){
 wallMode=0;$('walls').title='Walls · Auto';needsCut=true;
 if(save&&!overview)remember();overview=true;active=null;display();$('location').textContent='Main floor';fly(homePose);
}
function back(){
 const snap=historyViews.pop();
 if(!snap){startHome(false);return}
 active=snap.selected;overview=snap.overview;$('location').textContent=snap.where;
 $('back').disabled=!historyViews.length;display();fly(overview?homePose:snap.p,615);
}
function inspect(info,extra=false){
 if(!info)return;
 if(active!==info)remember();
 overview=false;active=info;display();
 const center=info.node.localToWorld(info.point.clone());
 const tilt=info.tilt??(info.device?.state?.app!==undefined?.189:info.dial?.885:info.span<1.1?.87:.64);
 const yaw=info.yaw??(info.aim?orientation(info.node)+(info.device?.state||info.dial?0:-.14):pose.a);
 const aspect=innerWidth/innerHeight;
 const size=info.device?(aspect<1?.48:.799):aspect<.8&&info.narrow?info.narrow:info.span;
 const width=size*Math.max(1,aspect/1.66)*(extra?.74:1);
 fly({...center,a:yaw,e:tilt,w:width},info===receptionDesk?1400:795);
}
function goPoint(x,z,w,name,yaw=-.41){
 remember();overview=false;active=null;display();$('location').textContent=name;
 fly({x,z,w:w*Math.max(1,innerWidth/innerHeight/1.48),a:yaw,y:.67,e:.748});
}
function rotate(delta){
 const p=flight?.to||pose;overview=false;fly({...p,a:p.a+delta},470);
}
function zoomBy(factor,x=innerWidth/2,y=innerHeight/2){
 flight=null;overview=false;
 const size=clamp(pose.w*factor,.32,Math.max(46,homePose.w*1.45));
 const centerX=-camera.left/(camera.right-camera.left);
 const centerY=camera.top/(camera.top-camera.bottom);
 const u=(x/innerWidth-centerX)*(pose.w-size);
 const v=(y-innerHeight*centerY)/innerWidth*(pose.w-size)/Math.sin(pose.e);
 offset(u,v);pose.w=size;needsCut=true;invalidate();
}
function offset(dx,dz){
 pose.x=clamp(pose.x+dx*Math.cos(pose.a)+dz*Math.sin(pose.a),-.5,planWidth+.5);
 pose.z=clamp(pose.z-dx*Math.sin(pose.a)+dz*Math.cos(pose.a),-.5,planDepth+.5);
 needsCut=true;
}
let dragged=false,hoverAt=0;
stage.addEventListener('contextmenu',e=>e.preventDefault());
stage.onpointerdown=e=>{
 stage.setPointerCapture(e.pointerId);pointerList.set(e.pointerId,[e.clientX,e.clientY]);
 dragged=pointerList.size>1;flight=null;$('hint').hidden=true;
};
stage.onpointermove=e=>{
 const x=e.clientX,y=e.clientY,point=pointerList.get(e.pointerId);
 if(!point){
  if(flight||performance.now()-hoverAt<51||e.pointerType==='touch')return;
  hoverAt=performance.now();
  const found=hit(x,y),h=$('hint');
  const displayTip=found&&!floorObjects.includes(found.owner);
  h.hidden=!displayTip;stage.style.cursor=displayTip?'pointer':'grab';
  if(displayTip){
   h.textContent=found.owner.name;
   h.style.transform='translate('+Math.min(x+13,innerWidth-h.offsetWidth-8)+'px,'+Math.max(6,y-40)+'px)';
  }
  return;
 }
 const dx=x-point[0],dy=y-point[1];
 if(!dragged&&Math.hypot(dx,dy)<4)return;
 dragged=true;overview=false;
 if(pointerList.size===2){
  const [a,b]=[...pointerList.values()].find(p=>p!==point);
  zoomBy(Math.hypot(point[0]-a,point[1]-b)/Math.max(1,Math.hypot(x-a,y-b)),(x+a)/2,(y+b)/2);
 }else if(e.buttons===2||e.shiftKey){
  pose.a-=dx*.008;pose.e=clamp(pose.e+dy*.007,.16,1.51);
 }else offset(-dx*pose.w/innerWidth,-dy*pose.w/innerWidth/Math.sin(pose.e));
 pointerList.set(e.pointerId,[x,y]);needsCut=true;invalidate();
};
stage.onpointerup=e=>{
 pointerList.delete(e.pointerId);if(dragged||e.button!==0)return;
 const result=hit(e.clientX,e.clientY);
 if(!result)return;
 if(result.owner===active&&result.node.tap){result.node.tap(result.uv);return}
 if(floorObjects.includes(result.owner))goPoint(result.point.x,result.point.z,Math.min(pose.w,6),'Main floor',pose.a);
 else inspect(result.owner);
};
stage.onpointercancel=e=>pointerList.delete(e.pointerId);
stage.onpointerleave=()=>$('hint').hidden=true;
stage.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.exp(clamp(e.deltaY*(e.deltaMode?18:1)*.0018,-.49,.49)),e.clientX,e.clientY)},{passive:false});
window.addEventListener('resize',resize);
