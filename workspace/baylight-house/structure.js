'use strict';
const floorRoot=item(world,'Main floor',0,0,0,0,'',6);floorObjects.push(floorRoot.info);
function foundation(){
 const p=floorRoot;
 box(p,8.4,-.19,5.15,16.81,.34,10.31,umber);
 box(p,8.4,-.3,5.15,16.84,.035,10.34,champagne);
 box(p,8.4,-.39,5.15,16.62,.12,10.14,black);
 box(p,8.4,-.02,5.15,16.8,.04,10.3,parquet);
 const bay=new T.Shape();bay.moveTo(4.2,0);bay.lineTo(6,-1.25);bay.lineTo(10,-1.25);bay.lineTo(12,0);bay.closePath();
 const geo=new T.ExtrudeGeometry(bay,{depth:.355,bevelEnabled:false}).rotateX(turn);
 const {position,uv}=geo.attributes;
 for(let i=0;i<position.count;i++)uv.setXY(i,position.getX(i)/16.8,1-position.getZ(i)/10.3);
 mesh(p,geo,0,0,0,1,1,1,parquet);
 tile(p,2.1,.008,1.9,4.2,3.8,slats);
 tile(p,2.1,.008,5.58,4.2,3.56,vinyl);
 tile(p,15.05,.008,5.825,3.5,3.15,vinyl);
 for(let i=0;i<7;i++)for(let j=0;j<4;j++){
  const x=4.94+.59*i,z=8.219+.59*j;
  box(p,x,.003,z,.587,.009,.587,marble);
  box(p,x-.293,.009,z-.293,.081,.009,.081,verde).rotation.y=PI/4;
 }
 for(const [x,z,w] of [[2.1,7.36,4.2],[6.71,7.923,4.14],[12.7,7.4,1.26],[12.7,4.25,1.26]]){
  box(p,x,.015,z,w,.018,.038,champagne);
 }
}
function segment(x,z,u,v,normal,trimAway=false){
 const g=group(world,(x+u)/2,0,(z+v)/2,-Math.atan2(v-z,u-x));
 const upper=group(g),w=Math.hypot(u-x,v-z);
 cuts.push({upper,x:g.position.x,z:g.position.z,normal,trimAway});
 return {g,upper,w};
}
function wall(x,z,u,v,n,c=bone,trim=false){
 const {g,upper,w}=segment(x,z,u,v,n,trim);
 box(g,0,.092,0,w+.03,.184,.158,oak);
 box(g,0,.163,0,w+.03,.023,.17,champagne);
 box(upper,0,1.49,0,w+.01,2.62,.145,c);
 box(upper,0,2.79,0,w+.02,.055,.162,darkWood);
 box(upper,0,2.7,0,w+.02,.07,.159,'#f2dfc2');
 return upper;
}
function bayWindow(){
 const p=item(world,'Harbor panorama',8.03,0,-1.23,0,'From the city roofs to a ferry cutting across the sound. Try the same view at blue hour.',7.15);
 focus(p,'Music bay',1.48,.13);p.info.yaw=0;p.info.narrow=3.35;
 switcherView(p);
 const pts=[[4.2,0],[5.1,-.625],[6,-1.25],[7.33,-1.25],[8.67,-1.25],[10,-1.25],[11,-.625],[12,0]];
 for(let i=0;i<7;i++){
  const [x,z]=pts[i],[u,v]=pts[i+1];
  const {g,w,upper}=segment(x,z,u,v,[(v-z)*.6,-(u-x)*.6]);
  upper.info=p.info;
  box(g,0,.09,0,w+.05,.18,.21,darkWood);
  box(upper,0,.245,0,w+.055,.148,.29,veneer);
  panelView(upper,w,2.39,1.505,i/7,(i+1)/7);
  for(const k of [-1,1])box(upper,k*(w/2-.012),1.51,.032,.053,2.48,.15,ink);
  for(const y of [.33,2.27,2.7])box(upper,0,y,.035,w,.056,.15,ink);
  box(upper,0,2.757,.02,w+.055,.12,.29,veneer);
  if(i===0||i===6)for(let j=0;j<7;j++){
   const dir=i===0?-1:1;
   ellipse(upper,dir*(w/2-j*.075),1.45,.174,.122,2.68,.141,j%2?ivory:linen);
  }
 }
}
function switcherView(g){
 action(g,()=>night?'Afternoon':'Blue hour',()=>setEvening(!night));
}
function windows(x,z,u,v,n,count,a,b){
 const {g,upper,w}=segment(x,z,u,v,n);
 box(g,0,.09,0,w,.18,.18,darkWood);
 box(upper,0,.45,0,w,.54,.15,bone);
 box(upper,0,.726,0,w,.07,.28,veneer);
 if(a!==null)panelView(upper,w,1.88,1.69,a,b);
 else box(upper,0,1.7,0,w,1.92,.03,glass);
 for(let i=0;i<=count;i++)box(upper,w*(i/count-.5),1.7,0,.06,1.98,.14,ink);
 for(const y of [2.31,2.685])box(upper,0,y,0,w,.061,.15,ink);
 box(upper,0,2.75,0,w,.1,.2,veneer);
 return upper;
}
function buildShell(){
 foundation();bayWindow();
 wall(0,3.8,0,10.3,[-1,0],'#bb9d82');
 wall(0,10.3,6,10.3,[0,1]);wall(7.45,10.3,16.8,10.3,[0,1]);
 const door=segment(6,10.3,7.45,10.3,[0,1]).upper;
 for(const k of [-1,1]){
  box(door,.36*k,1.18,0,.722,2.36,.08,darkWood);
  for(const y of [.58,1.75])box(door,.36*k,y,0,.56,.88,.109,veneer);
  ball(door,.096*k,1,-.087,.075,.075,.075,champagne);
 }
 box(door,0,2.59,0,1.45,.45,.16,bone);
 const backsplash=wall(0,3.8,2.99,3.8,[0,-1],'#78998e');
 backsplash.scale.y=.49;
 const top=segment(0,3.8,2.99,3.8,[0,-1],true).upper;
 box(top,0,2.094,0,2.99,1.432,.145,'#78998e');
 box(top,0,2.79,0,3,.055,.16,darkWood);
 const slider=segment(2.99,3.8,4.2,3.8,[0,-1],true).upper;
 box(slider,0,1.39,0,1.213,2.78,.018,glass);
 for(const x of [-.585,.585])box(slider,x,1.39,0,.049,2.78,.102,ink);
 box(slider,0,2.73,0,1.214,.097,.106,ink);
 windows(4.2,2.18,4.2,0,[-1,0],2,null,null);
 wall(4.2,3.8,4.2,3.34,[-1,0]);
 wall(12,0,16.8,0,[0,-1],'#597572');
 windows(16.8,0,16.8,4.25,[1,0],4,.37,.99);
 wall(16.8,4.25,16.8,7.4,[1,0],'#bed0c5');
 windows(16.8,7.4,16.8,10.3,[1,0],3,0,.4);
 wall(12,0,12,5.95,[1,0],'#9f8065',true);
 wall(12,7.4,12,10.3,[1,0],teal,true);
 wall(13.3,4.25,16.8,4.25,[0,-1],'#91aba0',true);
 wall(13.3,7.4,16.8,7.4,[0,-1],'#507774',true);
 wall(13.3,4.25,13.3,5.25,[-1,0],bone,true);
 wall(13.3,6.33,13.3,7.4,[-1,0],bone,true);
}
buildShell();
