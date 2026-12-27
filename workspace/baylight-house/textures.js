'use strict';
const ink='#26343b',charcoal='#303a3d',silver='#97a3a3',shell='#ede7d8',paper='#f9f6e8',black='#151e24';
const accents=['#28777a','#c55034','#859d82','#253d57','#cf9531','#466e8f','#824740'];
function paint(w,h,draw,opt={}){
 const cv=document.createElement('canvas');const density=opt.density||1;
 cv.width=w*density;cv.height=h*density;
 const ctx=cv.getContext('2d');ctx.scale(density,density);draw(ctx,w,h);
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 if(opt.repeat){map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(...opt.repeat)}
 const Mat=opt.lit?T.MeshStandardMaterial:T.MeshBasicMaterial;
 const m=new Mat({map,transparent:!!opt.fade,depthWrite:!opt.fade});
 m.redraw=()=>{draw(ctx,w,h);map.needsUpdate=true};return m;
}
function rect(c,col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
function type(c,t,x,y,size,color=ink,weight=600,family='Arial'){
 c.font=weight+' '+size+'px '+family;c.fillStyle=color;c.fillText(t,x,y);
}
function gradient(c,x,y,stops){
 const g=c.createLinearGradient(0,0,x,y);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g;
}
function grain(c,w,h,amt=13){
 const d=c.getImageData(0,0,w,h);
 for(let i=0;i<d.data.length;i+=4){
  const k=(random()+random()-1)*amt;
  for(let j=0;j<3;++j)d.data[i+j]+=k;
 }
 c.putImageData(d,0,0);
}
function wood(base){
 return paint(512,256,(c,w,h)=>{
  rect(c,base,0,0,w,h);
  for(let i=0;i<430;i++){
   const y=random()*h;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(150,y+5,270,y-8,w,y);
   c.strokeStyle=random()>.5?'#582c170f':'#fff3bc14';c.lineWidth=random()*2;c.stroke();
  }grain(c,w,h,12);
 },{lit:true});
}
const oak=wood('#ad784b'),darkWood=wood('#754838');
function weave(base,repeat){
 return paint(512,512,(c,w,h)=>{
  rect(c,base,0,0,w,h);
  for(let k=0;k<512;k+=4){rect(c,'#2819280e',0,k,w,1);rect(c,'#ffffff10',k,0,1,h)}
  grain(c,w,h,27);
 },{lit:true,repeat});
}
const linen=weave('#ae997d',[1,1]);
const vinyl=paint(512,512,(c,w,h)=>{
 rect(c,'#bfccc0',0,0,w,h);
 for(let k=0;k<w;k+=128){rect(c,'#6a7d7350',0,k,w,2);rect(c,'#6a7d7350',k,0,2,h)}
 grain(c,w,h,24);
},{lit:true,repeat:[3,2]});
const shade=paint(128,128,(c,w,h)=>{
 const g=c.createRadialGradient(64,64,0,64,64,64);
 g.addColorStop(0,'#15141be0');g.addColorStop(.42,'#1c263288');g.addColorStop(1,'#23313900');
 rect(c,g,0,0,w,h);
},{fade:true});
function shadow(p,x,y,z,w,d){return tile(p,x,y+.003,z,w,d,shade)}
