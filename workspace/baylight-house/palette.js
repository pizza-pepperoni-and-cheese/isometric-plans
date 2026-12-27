'use strict';
const planWidth=16.8,planDepth=10.3,planCorners=[[0,0],[6,-1.25],[10,-1.25],[16.8,0],[16.8,10.3],[0,10.3]];
let night=false,wallMode=0;
const ivory=weave('#f5debb',[2,2]),moss=weave('#38615f',[2,2]),claret=weave('#8e3841',[2,2]);
const bone='#e3cdac',teal='#226968',umber='#563629',red='#b34929',gold='#cc9148';
const ebony=new T.MeshStandardMaterial({color:'#16171b',metalness:.17,roughness:.19});
const hideLeather=new T.MeshStandardMaterial({color:'#b65632',roughness:.47});
const glow=new T.MeshBasicMaterial({color:'#ffe8a8'});
function path2(c,points,tone){
 c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.closePath();c.fillStyle=tone;c.fill();
}
function oval(c,x,y,a,b,col){
 c.beginPath();c.ellipse(x,y,a,b,0,0,PI*2);c.fillStyle=col;c.fill();
}
function boards(colors,repeat){
 const m=paint(1024,512,(c,w,h)=>{
  rect(c,'#583a29',0,0,w,h);
  for(let i=0;i<16;i++)for(let j=-1;j<2;j++){
   const x=j*512+i*169%512,y=i*32;
   rect(c,pick(colors),x,y,511,31);
   for(let k=0;k<23;k++){
    const t=y+random()*30;
    c.beginPath();c.moveTo(x,t);c.bezierCurveTo(x+225,t+3,x+284,t-3,x+510,t);
    c.lineWidth=random()*1.8;c.strokeStyle=pick(['#ffe4c217','#653a251c']);c.stroke();
   }
  }
  grain(c,w,h,18);
 },{repeat});
 return physical(m.map,.48,.00032);
}
const parquet=boards(['#bc8860','#bf8d62','#cf9f71','#cd976c','#bc865a'],[3.85,4.7]);
const slats=boards(['#835947','#8a6252','#8c604e'],[1,1.6]);
function vein(base,streak){
 const m=paint(512,512,(c,w,h)=>{
  rect(c,base,0,0,w,h);
  for(let j=0;j<30;j++){
   let x=random()*720-250;c.beginPath();
   for(let y=0;y<520;y+=3){x+=1.5+5*(random()-.5)+Math.sin(y*.05)*1.6;c.lineTo(x,y)}
   c.strokeStyle=streak;c.lineWidth=random()*3;c.stroke();c.lineWidth=12;c.globalAlpha=.16;c.stroke();c.globalAlpha=1;
  }
  grain(c,w,h,22);
 });
 return physical(m.map,.24,.00015);
}
const marble=vein('#e5d6bc','#72563330'),verde=vein('#214340','#f3ead84d');
function carpet(ground,trim){
 return paint(1024,768,(c,w,h)=>{
  const sand='#e9bd80',rust='#b55033';
  for(const [i,col] of [[0,ground],[6,sand],[10,trim],[28,sand],[33,ground],[84,sand],[89,trim],[101,sand],[105,ground]]){
   rect(c,col,i,i,w-i*2,h-i*2);
  }
  function flower(x,y,r,a,b){
   for(let i=0;i<8;i++){
    const t=i*PI/4;
    path2(c,[[x,y],[x+r*.48*Math.cos(t-.28),y+r*.48*Math.sin(t-.28)],
     [x+r*Math.cos(t),y+r*Math.sin(t)],[x+r*.48*Math.cos(t+.28),y+r*.48*Math.sin(t+.28)]],i%2?a:b);
   }
   oval(c,x,y,r*.13,r*.13,sand);
  }
  for(let y=56;y<740;y+=41)for(let x=61;x<980;x+=41){
   if(y<85||y>680||x<85||x>940)flower(x,y,24,trim,sand);
   else if(Math.hypot(x-512,y-384)>244)flower(x,y,11,'#d6b38594','#fff0cf62');
  }
  for(const [r,a,b] of [[428,sand,rust],[408,trim,trim],[314,sand,sand],[306,ground,ground],
   [225,rust,trim],[135,sand,ground],[83,trim,rust]])flower(512,384,r,a,b);
  for(let i=0;i<h;i+=3)rect(c,'#ead7ba26',0,i,w,1);
  grain(c,w,h,43);
 },{lit:true});
}
const medallion=carpet('#214947','#983f30'),runner=carpet('#773831','#254749');
const artPrint=paint(480,600,(c,w,h)=>{
 rect(c,'#ead4ac',0,0,w,h);
 oval(c,290,200,156,156,'#bf502f');rect(c,'#133a43',55,106,86,448);
 path2(c,[[0,380],[245,226],[405,600],[0,600]],'#317278');
 path2(c,[[0,600],[370,277],[480,326],[480,600]],'#d28a39');
 for(let x=80;x<485;x+=13)rect(c,'#2a2933',x,460,5,200);
 oval(c,320,420,108,39,'#eee3c9');grain(c,w,h,34);
},{lit:true});
function focus(g,area,y,tilt=.6,block=0){
 Object.assign(g.info,{area,aim:true,tilt,block});g.info.point.y=y;return g;
}
function switcher(g,off,on,apply,initial=false){
 let flag=initial;
 action(g,()=>flag?on:off,()=>{flag=!flag;apply(flag)});
}
function ellipse(g,x,y,z,w,h,d,m){return mesh(g,'tube',x,y,z,w,h,d,m)}
function trimRing(g,x,y,z,w,d,c){
 const m=mesh(g,'ring',x,y,z,w,d,.035,c);m.rotation.x=turn;return m;
}
function badge(g,x,y,z,w,h,bg,fg,s){
 const face=paint(384,122,(c,a,b)=>{
  rect(c,bg,0,0,a,b);c.textAlign='center';type(c,s,192,80,43,fg,500,'Georgia');
 });
 return label(g,x,y,z,w,h,face);
}
