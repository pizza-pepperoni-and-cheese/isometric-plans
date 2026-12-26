'use strict';
const palette=['#915445','#cd8e40','#3a6671','#5c7555','#815c70','#465b79','#414b46'];
function mug(p,x,y,z,color=pick(accents)){
 const cup=item(p,'Coffee mug',x,y,z,0,'Ceramic mug. Top up the coffee or empty the cup.',.66);
 shadow(cup,0,0,0,.165,.165);
 mesh(cup,mugBody,0,-.003,0,1,1,1,lacquer).tint.set(color);
 mesh(cup,mugHandle,0,0,0,1,1,1,lacquer).tint.set(color);
 const drink=tube(cup,0,.084,0,.077,.003,coffeeFinish);
 cup.info.tilt=.84;cup.info.span=.414;cup.info.aim=true;
 const lip=mesh(cup,'ring',0,.096,0,.082,.082,.026,porcelain);lip.rotation.x=turn;
 action(cup,()=>drink.visible?'Empty mug':'Pour coffee',()=>{
  drink.visible=!drink.visible;return drink.visible?'Fresh coffee.':'Mug emptied.';
 });
}
function plant(x,z,size=1,p=world,y=0){
 const g=item(p,'Potted plant',x,y,z,0,'Clusters of bent leaves in a tapered stoneware planter.',size*2.53);
 g.scale.setScalar(size);g.info.point.y=.698;g.info.span=size*2.96;
 shadow(g,0,0,0,.76,.76);mesh(g,'pot',0,.169,0,.404,.336,.404,pick(['#b86641','#e1c4a3','#3e6061']));
 tube(g,0,.336,0,.416,.039,'#b88766');tube(g,0,.358,0,.375,.009,'#47372a');
 const leaves=group(g);
 for(let i=0;i<32;i++){
  const angle=i*2.4,dist=.12+random()*.3,ht=.94+random()*.63-.97*dist;
  const b=group(leaves,0,0,0,angle);
  line(b,[0,.35,0],[0,ht,dist*.63],.009,'#47623a');
  frond(b,ht,dist);
 }
 action(g,'Turn pot',()=>{move(leaves.rotation,'y',leaves.rotation.y+.93);return 'Leaves turned toward the light.'});
}
function chair(x,z,angle=0,guest=false,color=fabric){
 const g=item(world,guest?'Visitor chair':'Swivel chair',x,0,z,angle,guest?'Padded meeting chair with a tubular frame.':'Adjustable swivel chair with five casters.',2.05);
 g.info.point.y=.57;shadow(g,0,0,0,.98,.98);
 const seat=group(g);
 if(guest){
  for(let s of [-1,1])for(let k of [-1,1])line(g,[s*.216,.012,k*.2],[s*.185,.45,k*.16],.028,ink);
  swivel(g,seat,'rotation','y',0,.18,'Angle seat','Straighten');
 }else{
  tube(g,0,.26,0,.077,.38,ink);tube(g,0,.358,0,.05,.167,silver);
  for(let i=0;i<5;i++){
   const foot=group(g,0,0,0,PI*.4*i);
   line(foot,[0,.14,0],[0,.069,.283],.047,ink);ball(foot,0,.043,.285,.073,.081,.086,black);
  }
  for(let s of [-1,1]){
   round(seat,s*.248,.545,.034,.033,.221,.052,ink);
   round(seat,s*.248,.659,0,.056,.04,.246,charcoal);
  }
  action(g,'Swivel',()=>{move(seat.rotation,'y',seat.rotation.y+turn);return 'Turned one quarter.'});
 }
 round(seat,0,.427,0,.47,.075,.437,ink);round(seat,0,.47,0,.47,.073,.436,color);
 round(seat,0,.621,.203,.21,.357,.052,ink);
 round(seat,0,.798,.223,.465,.435,.074,ink).rotation.x=.098;
 round(seat,0,.798,.187,.437,.414,.081,color).rotation.x=.098;
}
function couch(x,z,w,angle){
 const p=item(world,'Waiting area seating',x,0,z,angle,'Woven upholstery, rolled seat edges and a timber base.',w+1.55);
 p.info.point.y=.5;shadow(p,0,0,0,w*1.35,1.45);
 round(p,0,.155,0,w-.11,.26,.74,darkWood);round(p,0,.307,0,w,.24,.81,fabric);
 for(let s of [-1,1])round(p,s*(w/2-.081),.527,0,.167,.425,.83,fabric);
 const n=w>1?3:1;
 for(let i=0;i<n;i++){
  const step=(w-.34)/n,a=(i-(n-1)/2)*step;
  round(p,a,.456,.064,step-.012,.15,.613,fabric);
  round(p,a,.697,-.282,step-.009,.56,.175,fabric).rotation.x=-.14;
 }
}
function papers(p,x,y,z,k=4){
 const g=item(p,'Purchase orders',x,y,z,-.12,'Sample sheets with line items and a fictional total.',.83);
 for(let i=0;i<k;i++)box(g,0,i*.005+.003,0,.195,.005,.25,i%2?shell:paper).rotation.y=i===k-1?0:i*.029;
 tile(g,0,k*.005+.002,0,.194,.249,forms);
 g.info.tilt=1.29;g.info.point.y=.04;g.info.span=.62;g.info.aim=true;action(g,'Read order',()=>readCard('Purchase order','24 cases of trail maps, 12 cases of road atlases and 8 cases of chart rolls. Sample total $1,426.00.'));
}
function pens(p,x,y,z){
 const g=item(p,'Pen cup',x,y,z,0,'Ballpoint pens and sharpened pencils in a metal cup.',.63);
 tube(g,0,.05,0,.081,.1,'#436775');tube(g,0,.101,0,.073,.002,ink);
 for(let i=0;i<8;i++){
  let a=PI*i/4;const dx=Math.cos(a)*.037,dz=Math.sin(a)*.037,h=.147+random()*.056;
  line(g,[0,.047,0],[dx,h,dz],.009,pick(['#28415d','#cc4336','#e2ab4d']));
  ball(g,dx,h,dz,.009,.016,.009,silver);
 }
}
function files(p,x,y,z,n){
 const g=item(p,'Reference binders',x,y,z,0,'Labeled ring binders with color-coded spines.',1.13);
 for(let i=0;i<n;i++){
  let u=(i-n/2+.5)*.063;
  const h=.258+random()*.046;
  round(g,u,h/2,0,.06,h,.195,pick(palette));
  box(g,u,h*.65,.098,.044,.094,.004,paper);
  label(g,u,h*.65,.1005,.042,.092,binderArt[i%binderArt.length]);
  ball(g,u,.046,.099,.023,.023,.004,ink);
 }
}
function storage(x,z,w,d,angle=0,tall=false){
 const h=tall?1.76:.71;
 const g=item(world,tall?'Stock shelves':'Filing cabinet',x,0,z,angle,tall?'Open shelving for survey charts, folders and boxed atlases.':'Steel drawers with inset pulls and label slots.',Math.max(2,w*1.7));
 g.info.point.y=h/2;shadow(g,0,0,0,w*1.5,d*1.85);
 box(g,0,h/2,0,w,h,d,'#727e7c');
 if(tall){
  box(g,0,.904,d/2,w-.08,1.593,.008,'#434f4b');
  for(let i=0;i<4;i++){
   let y=.12+i*.4;box(g,0,y,d/2-.118,w-.041,.041,.324,silver);
   if(i%2===0)files(g,0,y+.023,d/2+.024,Math.max(3,Math.floor((w-.07)/.064)));
   else for(let j of [-1,1]){
    const a=j*w/4;
    box(g,a,y+.149,d/2,w*.42,.24,.195,shell);
    box(g,a,y+.231,d/2+.099,w*.42,.037,.009,i===1?'#4c746a':'#436085');
    box(g,a,y+.15,d/2+.099,w*.21,.049,.009,paper);
   }
  }
 }else{
  for(let i=0;i<2;i++){
   const dr=group(g,0,.2+.32*i,d*.5);
   box(dr,0,0,-.156,w-.035,.26,.312,charcoal);
   box(dr,0,0,0,w-.018,.307,.024,'#a4ada8');
   round(dr,0,.056,.019,.148,.03,.027,silver);box(dr,0,-.035,.014,.093,.04,.007,paper);
   swivel(g,dr,'position','z',d/2,d/2+.195,i?'Open top':'Open lower',i?'Close top':'Close lower');
  }
 }
 return g;
}
function table(x,z,w,d=w,c=maple,circular=false){
 const p=item(world,circular?'Café table':'Side table',x,0,z,0,'Laminate top on a pedestal base.',Math.max(1.8,w*1.93));
 p.info.point.y=.69;
 shadow(p,0,0,0,w*1.47,d*1.47);tube(p,0,.025,0,w*.54,.045,ink);tube(p,0,.37,0,.07,.71,silver);
 if(circular){tube(p,0,.723,0,w,.056,ink);tube(p,0,.75,0,w,.022,c)}
 else round(p,0,.729,0,w,.061,d,c);
 return group(p,0,.762,0);
}
function desk(x,z,angle,name,w=1.676,d=.762){
 const p=item(world,name+'’s desk',x,0,z,angle,'A laminate worktop, steel pedestal and personal stationery. Select individual items to use them.',Math.max(2.6,w*1.71));
 p.info.point.y=.81;p.info.aim=true;
 shadow(p,0,0,0,w*1.4,d*1.76);
 round(p,0,.709,0,w,.031,d,'#624735');round(p,0,.738,0,w,.033,d,name==='Dorian'?darkWood:maple);
 box(p,0,.47,-d/2+.049,w-.097,.427,.035,'#626e70');
 for(let s of [-1,1])box(p,s*(w/2-.052),.359,0,.048,.71,d-.088,'#717e7f');
 if(w>1.39){
  const pt=V(-w/2+.245,0,.025).applyAxisAngle(V(0,1,0),angle);
  const f=storage(x+pt.x,z+pt.z,.334,d-.138,angle);f.scale.y=.97;
 }
 const top=group(p,0,.757,0);
 round(top,0,.002,.065,.664,.004,.496,'#576466');
 computer(top,0,-.123,name,d<.61?.82:1);
 telephone(top,-w*.318,.064,name);mug(top,w*.282,.001,.038);
 pens(top,-w*.224,0,-.207);
 if(w>1.29){
  papers(top,w*.403,0,.157,3+Math.floor(random()*8));files(top,w*.327,0,-.22,5);
  box(top,-.271,.006,.11,.077,.009,.074,'#ffdc67').rotation.y=.18;
 }
 return p;
}
