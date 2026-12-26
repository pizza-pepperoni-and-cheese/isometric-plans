'use strict';
function swatch(seedValue,draw){
 const prior=seed;seed=seedValue;const value=draw();seed=prior;return value;
}
function physical(map,roughness,bumpScale=0,metalness=0){
 map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 map.wrapS=map.wrapT=T.RepeatWrapping;
 const m=new T.MeshStandardMaterial({map,roughness,metalness});
 if(bumpScale){m.bumpMap=map;m.bumpScale=bumpScale}
 return m;
}
function laminate(tone,marks){
 return swatch(89723,()=>{
  const sheet=paint(1024,1024,(c,w,h)=>{
   rect(c,tone,0,0,w,h);grain(c,w,h,21);
   for(let i=0;i<32800;i++){
    const x=random()*w,y=random()*h,weight=random()**4;
    c.beginPath();c.ellipse(x,y,.55+weight*1.68,.5+weight*1.19,random()*PI,0,2*PI);
    c.fillStyle=pick(marks);c.fill();
   }
  });
  return physical(sheet.map,.53,.00024);
 });
}
const stone=laminate('#a2a998',['#f3ead86b','#49413455','#80664950','#ebe9da84','#5c514442']);
const speckle=laminate('#a6aa9b',['#ded9c78b','#66584478','#54493744','#94855f66','#ebe9e58a']);
const bulletin=swatch(218,()=>{
 const cloth=paint(512,512,(c,w,h)=>{
  rect(c,'#383437',0,0,w,h);grain(c,w,h,29);
  for(let x=0;x<w;x+=4){
   rect(c,'#16162563',x,0,1,h);rect(c,'#78756e3f',0,x,w,1);
  }
 });
 cloth.map.repeat.set(2.4,2.4);return physical(cloth.map,.93,.0006);
});
function cutOak(){
 const veneer=swatch(2837,()=>paint(1024,1024,(c,w,h)=>{
  rect(c,'#a47851',0,0,w,h);
  for(let i=0;i<2700;i++){
   const x=random()*w;
   c.lineWidth=.5+random()**3*4.4;c.strokeStyle=pick(['#66351e2b','#3d230e1e','#ffc9853b','#ffdaa333']);
   c.beginPath();
   for(let y=0;y<=h;y+=8){
    const bend=Math.sin(x*.006)*Math.sin(y*PI*2/h)*7+Math.sin(x*.039+y*.011)*Math.sin(y*PI/h)*1.9;
    c.lineTo(x+bend,y);
   }
   c.stroke();
  }
  grain(c,w,h,24);
 }));
 return physical(veneer.map,.49,.00043);
}
const veneer=cutOak(),enamel=new T.MeshStandardMaterial({color:'#e4e1d5',roughness:.28});
const champagne=new T.MeshStandardMaterial({color:'#c6aa73',metalness:.73,roughness:.27});
const polished=new T.MeshStandardMaterial({color:'#b4babe',metalness:.83,roughness:.19});
const porcelain=new T.MeshStandardMaterial({color:'#eceadf',roughness:.2});
const coffeeFinish=new T.MeshStandardMaterial({color:'#32170d',roughness:.12});
const clearDish=new T.MeshStandardMaterial({
 color:0xe6ece5,transparent:true,opacity:.33,roughness:.1,metalness:.09,side:T.DoubleSide,depthWrite:false
});
const clearEdge=clearDish.clone();clearEdge.opacity=.64;
function surfaceOfRevolution(p,profile,material,sides=56){
 const points=profile.map(([x,y])=>new T.Vector2(x,y));
 return mesh(p,new T.LatheGeometry(points,sides),0,0,0,1,1,1,material);
}
const mugBody=new T.LatheGeometry([[0,.004],[.034,.004],[.039,.005],[.042,.011],[.043,.072],
 [.044,.097],[.043,.099],[.041,.1],[.039,.099],[.038,.098],[.038,.014],[0,.014]].map(p=>new T.Vector2(...p)),56);
const mugHandle=new T.TubeGeometry(new T.CatmullRomCurve3([
 V(.04,.076,0),V(.065,.078,0),V(.073,.066,0),V(.065,.041,0),V(.04,.024,0)
]),22,.0053,9,false);
function makeBowl(p){
 surfaceOfRevolution(p,[[0,0],[.054,0],[.056,.005],[.056,.011],[.082,.04],[.096,.071],[.096,.077],
  [.092,.077],[.078,.042],[.051,.013],[0,.013]],clearDish);
 mesh(p,'ring',0,.076,0,.186,.186,.041,clearEdge).rotation.x=turn;
 mesh(p,'ring',0,.006,0,.109,.109,.036,clearEdge).rotation.x=turn;
 for(let i=0;i<44;i++){
  const a=i*PI/22;
  line(p,[.056*Math.cos(a),.012,.056*Math.sin(a)],[.095*Math.cos(a),.071,.095*Math.sin(a)],.0013,clearEdge);
 }
 shadow(p,0,0,0,.211,.205);
}
function remapArc(geo){
 const pos=geo.getAttribute('position'),uv=geo.getAttribute('uv');
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i),a=Math.atan2(-z,x);
  const normal=geo.attributes.normal;
  const atEnd=(a<.0001&&Math.abs(normal.getZ(i))>.99)||(a>turn-.0001&&Math.abs(normal.getX(i))>.99);
  uv.setXY(i,atEnd?Math.hypot(x,z):a*1.78,pos.getY(i));
 }
}
for(const m of [fabric,linen,rug,vinyl,maple,oak,darkWood]){
 m.roughness=m===rug||m===fabric||m===linen?.91:.56;
 m.bumpMap=m.map;m.bumpScale=m===rug?.00072:.00025;
}
