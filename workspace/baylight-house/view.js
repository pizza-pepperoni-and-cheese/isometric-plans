'use strict';
const panorama=paint(3072,896,(c,w,h)=>swatch(1976,()=>{
 const skyColors=night?['#152048','#665388','#f59f84']:['#6199bf','#b5ddeb','#ffdeae'];
 rect(c,gradient(c,0,457,skyColors),0,0,w,h);
 for(let i=0;i<90;i++)oval(c,random()*w,random()*370,random()*245,random()*12,'#fff4eb22');
 oval(c,1224,290,59,59,night?'#ffe8cf':'#fff5c7');
 for(let j=0;j<4;j++){
  const outline=[[0,535]];
  for(let x=0;x<w+10;x+=8){
   const r=53*Math.sin(x*.009+j*3)+28*Math.sin(x*.031)+20*random()+9*Math.sin(x*.085);
   outline.push([x,335+j*46+r/(1+j*.4)]);
  }
  const shades=night?['#756487','#645875','#3e496a','#25374f']:['#b9bdc4','#91adbf','#6997aa','#416878'];
  path2(c,outline.concat([[w,535]]),shades[j]);
 }
 rect(c,gradient(c,0,h,night?['#ab8394','#212f51']:['#d1ebed','#4385a0']),0,502,w,h);
 for(let i=0;i<4100;i++){
  const x=random()*w,y=506+random()*391;
  rect(c,Math.abs(x-1224)<random()*156?'#ffe1acaa':'#fefbdb4a',x,y,random()*47,random()*3);
 }
 for(const [x,y,s] of [[1090,584,1.25],[1710,536,.55]]){
  c.save();c.translate(x,y);c.scale(s,s);
  path2(c,[[-298,8],[-7,-7],[128,5]],'#eaf9eb9a');
  path2(c,[[0,-14],[136,-14],[116,0],[12,0]],'#18494b');
  rect(c,'#eee9da',9,-36,112,23);rect(c,'#2b4c5b',13,-31,104,8);
  rect(c,'#faf0d8',55,-52,37,17);rect(c,ink,71,-63,5,11);c.restore();
 }
 function tower(x,y,wid,base){
  const face=pick(night?['#30334a','#4c4057','#313a54']:['#7c929d','#b79f89','#6b8090','#d5b398']);
  rect(c,face,x,y,wid,base-y);rect(c,'#061d364d',x,y,wid*.29,base-y);
  rect(c,face,x+wid*.28,y-12,wid*.5,16);
  for(let yy=y+11;yy<base-5;yy+=16)for(let xx=x+7;xx<x+wid-7;xx+=12){
   rect(c,random()>(night?.63:.93)?'#ffd99e':night?'#1e233a':'#33485b93',xx,yy,7,9);
  }
 }
 for(let i=0;i<56;i++){
  const x=random()*w;
  if(x<606||x>1920)tower(x,295+random()*336,43+random()*111,h);
 }
 const metal=night?'#393450':'#516576';
 for(const k of [-1,1])path2(c,[[790,270],[790+116*k,h],[790+144*k,h],[790+9*k,270]],metal);
 rect(c,metal,779,242,22,554);rect(c,metal,786,72,8,126);
 for(const [y,r,b,col] of [[293,53,11,metal],[267,118,20,metal],[244,140,15,'#ded3bc'],[227,109,21,metal],[205,93,12,'#efe0cb'],[185,43,13,metal]])oval(c,790,y,r,b,col);
 for(let i=0;i<18;i++)tower(random()*w,666+random()*213,121+random()*182,h);
 grain(c,w,h,7);
}));
const lamps=[];
function setEvening(dusk){
 night=dusk;panorama.redraw();sun.intensity=night?.34:1.49;sky.intensity=night?.57:1.34;
 sky.color.set(night?'#a3bafa':'#fffaf3');fill.intensity=night?.26:.46;
 for(const l of lamps)l.update();
 document.body.classList.toggle('evening',night);
 $('time').setAttribute('aria-pressed',String(night));$('time').title=night?'Afternoon (T)':'Blue hour (T)';
 invalidate(true);
}
function lampLight(g,x,y,z,power,distance,lit=true){
 const bulb=new T.PointLight(0xffb975,0,distance,1.6);scene.add(bulb);
 bulb.position.copy(g.localToWorld(V(x,y,z)));
 const l={lit,update(){bulb.intensity=l.lit?power*(night?1:.38):0}};
 lamps.push(l);l.update();return l;
}
function panelView(g,w,h,y,a,b){
 const plane=new T.PlaneGeometry(w,h),uv=plane.attributes.uv;
 for(let i=0;i<4;i++)uv.setX(i,a+uv.getX(i)*(b-a));
 mesh(g,plane,0,y,-.015,1,1,1,panorama);
}
