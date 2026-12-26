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
const maple=wood('#d5ad78'),oak=wood('#ad784b'),darkWood=wood('#754838');
function weave(base,repeat){
 return paint(512,512,(c,w,h)=>{
  rect(c,base,0,0,w,h);
  for(let k=0;k<512;k+=4){rect(c,'#2819280e',0,k,w,1);rect(c,'#ffffff10',k,0,1,h)}
  grain(c,w,h,27);
 },{lit:true,repeat});
}
const rug=weave('#b1a897',[6,4]),fabric=weave('#62584f',[1,1]),linen=weave('#ae997d',[1,1]);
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
const skyline=paint(512,512,(c,w,h)=>{
 rect(c,gradient(c,0,h,['#9ac9ea','#fbf9e7','#bcc2ae']),0,0,w,h);
 for(let i=0;i<15;i++){
  const x=random()*w,y=300+random()*90;
  rect(c,pick(['#b1bec3','#d4cec2','#bfc4bc']),x,y,130,240);
  rect(c,'#a6a599',x,y,130,6);
  for(let a=0;a<5;a++)rect(c,'#8c9c9d',x+5+a*25,y+20,15,22);
 }
 c.filter='blur(3px)';
 for(let i=0;i<90;i++){
  c.beginPath();c.arc(random()*w,h-random()*100,10+random()*45,0,2*PI);
  c.fillStyle=pick(['#97af7a','#88996d','#a4b683','#697f62']);c.fill();
 }
});
const forms=paint(768,984,(c,w,h)=>{
 rect(c,'#f8f6ef',0,0,w,h);
 type(c,'ALDER  /  MAPS',43,82,42,'#203952',900);type(c,'PO  09314',553,74,29,'#2b4d65',600,'monospace');
 rect(c,'#608992',42,112,684,9);type(c,'PURCHASE ORDER',44,188,34);
 type(c,'FIELD GUIDES  /  SHIPPING',44,234,23,'#61706f');
 const lines=[['ITEM','QTY','UNIT','AMOUNT'],['Trail maps','24','42.00','1,008.00'],['Road atlases','12','14.50','174.00'],['Chart rolls','8','30.50','244.00']];
 for(let i=0;i<9;i++){
  const y=304+i*48;
  rect(c,i?i%2?'#dfe8e2':'#eff1ea':'#325463',42,y,684,48);
  if(i<lines.length)lines[i].forEach((s,j)=>type(c,s,[58,346,438,578][j],y+33,25,i?ink:'#fff',500,'monospace'));
 }
 rect(c,'#396771',42,742,684,3);
 type(c,'TOTAL     $1,426.00',367,806,29,ink,600,'monospace');
 rect(c,'#939693',43,895,287,2);type(c,'RECEIVED BY',43,926,20);
 type(c,'SAMPLE     /     1 OF 1',526,926,18,'#6a7779',500,'monospace');
},{lit:true});
const binderArt=['Orders','Sales','Invoices','Reports','Stock'].map((title,n)=>paint(224,488,(c,w,h)=>{
 rect(c,'#ebe7d8',0,0,w,h);rect(c,'#883c32',0,38,w,17);
 c.textAlign='center';type(c,'0'+(n+1),112,167,84,ink,700,'Georgia');type(c,title,112,252,43);
 rect(c,'#77908b',23,301,178,6);type(c,'FILE',112,424,32);
},{lit:true}));
function sign(title,bg='#183c51',fg=paper){
 return paint(512,96,(c,w,h)=>{
  rect(c,bg,0,0,w,h);rect(c,fg,9,8,w-18,2);rect(c,fg,9,h-10,w-18,2);
  c.textAlign='center';type(c,title,w/2,64,Math.min(45,790/title.length),fg,700);
 });
}
function placard(p,x,y,z,w,t,yaw=0){const s=group(p,x,y,z,yaw);box(s,0,0,0,w,w*.19,.025,ink);label(s,0,0,.014,w,w*.187,sign(t))}
const chart=paint(620,420,(c,w,h)=>{
 rect(c,'#f2eee1',0,0,w,h);type(c,'NORTHEAST    /    QUARTERLY SALES',25,47,25);
 for(let i=0;i<12;i++){
  let n=45+random()*250;rect(c,i===9?'#c45933':'#42757d',40+46*i,361-n,25,n);
  type(c,String(i+1).padStart(2,'0'),41+46*i,387,13);
 }
 for(let i=1;i<8;i++)rect(c,'#212b3625',27,361-i*38,561,1);
});
const landscape=paint(380,262,(c,w,h)=>{
 rect(c,gradient(c,0,h,['#5682a5','#ffdda6','#e9a762']),0,0,w,h);
 c.beginPath();c.arc(240,80,32,0,PI*2);c.fillStyle='#ffefa3';c.fill();
 for(let [i,col] of ['#9b8980','#647979','#33595a','#193842'].entries()){
  c.beginPath();c.moveTo(0,h);
  for(let x=0;x<=w;x+=5)c.lineTo(x,110+35*i+Math.sin(x/52+i*2)*27+random()*6);
  c.lineTo(w,h);c.fillStyle=col;c.fill();
 }grain(c,w,h,21);
});
