'use strict';
function legends(w,h,draw){
 const m=paint(w,h,draw);
 m.alphaTest=.37;
 m.map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 return m;
}
const legendsForEnd=legends(120,68,c=>type(c,'END',15,48,41,'white'));
const phoneKeys=legends(624,624,c=>{
 c.textAlign='center';
 const letters=['','ABC','DEF','GHI','JKL','MNO','PQRS','TUV','WXYZ','END','+','CALL'];
 [...'123456789*0#'].forEach((key,i)=>{
  const x=(i%3+.5)*208,y=Math.floor(i/3)*156;
  type(c,key,x,y+81,70,'#f7f7ec',700);
  type(c,letters[i],x,y+116,28,i===9?'#ffac93':i===11?'#a6f9d1':'#eceade',600);
 });
});
function speedDial(info,row){
 const code={0:'100',1:'210',4:'310'}[row];
 if(!code){statusText('No simulated extension assigned.');return}
 info.dial('End');
 for(const digit of code)info.dial(digit);
 statusText(info.dial('Call'));invalidate(true);
}
const extensionKeys=paint(206,784,(c,w,h)=>{
 rect(c,'#bbc2a2',0,0,w,h);
 ['Reception','Sales','Admin','Manager','Accounts','Support','Freight','HR','Print','Hold','Kitchen','Dispatch'].forEach((s,i)=>{
  const y=i*h/12;
  rect(c,'#79826c',0,y,w,2);type(c,s,13,y+42,34,'#24311f',600);
 });
},{density:2});
function keyLayout(){
 const rows=[];
 function add(x,y,s){
  for(const token of s.split(' ')){
   const [key,size='1',depth='1']=token.split('|'),w=Number(size),h=Number(depth);
   if(key!=='_')rows.push({key,x:(x+w/2-11.625)*.0185,z:(y+h/2-3.28)*.020,w:w*.0185,d:h*.02});
   x+=w;
  }
 }
 add(0,0,'Esc _ F1 F2 F3 F4 _|.5 F5 F6 F7 F8 _|.5 F9 F10 F11 F12');
 add(0,1.5,'~ 1 2 3 4 5 6 7 8 9 0 - = Back|2');
 add(0,2.5,'Tab|1.5 Q W E R T Y U I O P [ ] \\|1.5');
 add(0,3.5,"Caps|1.75 A S D F G H J K L ; ' Enter|2.25");
 add(0,4.5,'Shift|2.25 Z X C V B N M , . / Shift|2.75');
 add(0,5.5,'Ctrl|1.5 Sys|1.25 Alt|1.25 Space|6.25 Alt|1.25 Sys|1.25 List|1.25 Ctrl');
 add(15.6,0,'Prt Scr Pause');
 add(15.6,1.5,'Ins Home PgUp');add(15.6,2.5,'Del End PgDn');
 add(16.6,4.5,'↑');add(15.6,5.5,'← ↓ →');
 add(19.2,1.5,'Num / * -');add(19.2,2.5,'7 8 9 +|1|2');
 add(19.2,3.5,'4 5 6');add(19.2,4.5,'1 2 3 Ent|1|2');add(19.2,5.5,'0|2 .');
 return rows;
}
const caps=keyLayout();
const capShape=(()=>{
 const points=[];
 for(const {x,z,w,d} of caps){
  const section=(y,r)=>{
   const a=w/2-r,b=d/2-r,t=.0012;
   return [[-a+t,-b],[a-t,-b],[a,-b+t],[a,b-t],[a-t,b],[-a+t,b],[-a,b-t],[-a,-b+t]]
    .map(([dx,dz])=>[dx+x,y,dz+z]);
  };
  const bottom=section(.014,.00073),edge=section(.024,.0021),top=section(.025,.003);
  for(const [low,high] of [[bottom,edge],[edge,top]]){
   for(let i=0;i<8;i++){
    const j=(i+1)%8;
    points.push(...low[i],...high[i],...high[j],...low[i],...high[j],...low[j]);
   }
  }
  for(let i=1;i<7;i++)points.push(...top[0],...top[i+1],...top[i]);
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.computeVertexNormals();
 return g;
})();
const keyPrint=legends(2150,725,(c,w,h)=>{
 c.textAlign='center';
 for(const k of caps){
  if(k.key==='Space')continue;
  const size=k.key.length===1?35:k.key.length>=4&&k.w<.02?19:23;
  type(c,k.key,k.x*5000+w/2,k.z*5000+h/2+size*.29,size,'#eeeee6',500);
 }
});
function keyboardKeys(kb){
 round(kb,0,.005,0,.45,.019,.156,'#24262a');
 round(kb,0,.014,0,.437,.004,.139,'#121316');
 mesh(kb,capShape,0,0,0,1,1,1,'#343539');
 tile(kb,0,.0253,0,.43,.145,keyPrint);
 for(let i=0;i<3;i++)box(kb,.158+i*.014,.0162,-.052,.006,.001,.003,i?'#536151':'#90cf8c');
 round(kb,0,.001,.089,.431,.018,.036,'#3c3d42');
 shadow(kb,0,-.008,0,.56,.24);
}
