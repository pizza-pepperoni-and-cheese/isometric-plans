'use strict';
const products=[['Cola','Lemon','Soda'],['Water','Juice','Tea'],['Chips','Nuts','Corn'],['Coffee','Mocha','Cocoa']];
const productColors=[['#9f3534','#658732','#2877a4'],['#5298b2','#d2722a','#5e7950'],
 ['#c76523','#8c3933','#2a655b'],['#6a442c','#9f693e','#912f34']];
const vendorPad=legends(288,408,c=>{
 c.textAlign='center';
 [...'123456789*0#'].forEach((key,i)=>type(c,key,48+96*(i%3),66+102*Math.floor(i/3),49,'#fffaee'));
});
const traySign=sign('PUSH  TO  COLLECT','#232321','#e2dace');
const productRow=paint(800,62,c=>{
 rect(c,'#313532',0,0,800,62);
 for(let j=0;j<4;j++){
  rect(c,'#eae4ca',19+j*200,6,162,50);
  type(c,'$ 0.75',42+j*200,45,39,'#28272a',600,'monospace');
 }
});
const canFace=new T.CylinderGeometry(.035,.035,.126,24,1,true,-1.48,2.96);
function packageLabel(name,color){
 return paint(222,275,(c,w,h)=>{
  rect(c,gradient(c,w,0,['#242323',color,color,color,'#292831']),0,0,w,h);
  c.textAlign='center';c.translate(111,138);c.rotate(-.155);
  c.beginPath();c.arc(0,0,81,0,2*PI);c.fillStyle='#ffffff29';c.fill();
  rect(c,'#f3c87d',-60,-44,120,4);rect(c,'#f3c87d',-60,44,120,4);
  type(c,name,0,18,53,'#fff6e5',700,'Georgia');
  type(c,'ORIGINAL',0,74,19,'#fff6e5');
 },{lit:true});
}
function vendor(index){
 const names=['Cold drinks','Chilled drinks','Snacks','Hot drinks'],bg=['#18577d','#247264','#984825','#673f2d'][index];
 const g=item(world,names[index]+' vending machine',.424,0,1.85+index*.89,turn,
  'Select a package or use a button, then collect from the tray. No payments.',3.72);
 g.info.point.y=.97;g.info.yaw=turn-.09;g.info.tilt=.205;g.info.narrow=1.74;
 const poster=paint(768,176,(c,w,h)=>{
  rect(c,gradient(c,w,h,[bg,bg,'#1e262b']),0,0,w,h);
  for(let j=0;j<6;j++)rect(c,'#ebc489',0,144+j*5,w,2);
  c.translate(35,108);c.transform(1,0,-.17,1,0,0);
  type(c,['ICE COLD','FRESH','SNACKS','BREW'][index],0,0,99,'#fff2d4',900);
  type(c,'24',555,0,87,'#e7b762',700,'Georgia');
 });
 const labels=products[index].map((s,i)=>packageLabel(s,productColors[index][i]));
 let snack='';
 const display=paint(360,161,c=>{
  rect(c,'#141b19',0,0,360,161);c.textAlign='center';
  type(c,snack?'COLLECT':'READY',180,73,60,'#b4e4a0',600,'monospace');
  type(c,snack||'$ 0.75',180,135,41,'#b4e4a0',500,'monospace');
 });
 shadow(g,0,0,0,1.31,1.09);
 round(g,0,.938,0,.82,1.865,.638,'#1f2124');
 round(g,0,.981,.32,.75,1.653,.025,'#35393a');
 box(g,-.07,1.105,.343,.556,1.026,.02,'#131417');
 label(g,0,1.705,.343,.723,.181,poster);
 const order=group(g,0,.61,.391);
 order.visible=false;
 function deliver(index){
  if(snack)return 'Collect '+snack+' first.';
  snack=productsForMachine[index];display.redraw();
  order.children.forEach((part,j)=>part.visible=j===index);
  order.visible=true;order.position.y=.61;move(order.position,'y',.32);
  return snack+' in the collection tray.';
 }
 const productsForMachine=products[index];
 function collect(){
  if(!snack)return 'Choose a product first.';
  order.visible=false;const s=snack;snack='';display.redraw();return s+' collected.';
 }
 function trigger(run){return ()=>{statusText(run());invalidate(true)}}
 function stock(parent,k,x,y,z,run){
  const part=group(parent,x,y,z);
  const col=productColors[index][k];
  if(index===2){
   round(part,0,0,0,.1,.139,.045,col);
   for(const side of [-1,1])box(part,0,.067*side,0,.104,.009,.024,col);
   label(part,0,0,.023,.096,.123,labels[k]);
  }else{
   tube(part,0,0,0,.068,.133,col);
   for(const side of [-1,1])tube(part,0,.065*side,0,.07,.006,polished);
   mesh(part,canFace,0,0,0,1,1,1,labels[k]);
  }
  for(const face of part.children)face.tap=trigger(run);
 }
 for(let i=0;i<5;i++){
  for(let j=0;j<4;j++){
   const k=(i+j)%3;
   stock(g,k,-.265+j*.131,.711+.2*i,.39,()=>deliver(k));
  }
  box(g,-.07,.616+i*.2,.387,.567,.032,.111,silver);
  label(g,-.07,.616+i*.2,.444,.54,.03,productRow);
 }
 for(const side of [-1,1])box(g,-.07+side*.286,1.107,.401,.012,1.044,.11,silver);
 box(g,-.07,1.104,.451,.566,1.041,.007,glass);
 round(g,.279,1.394,.351,.151,.086,.016,black);
 label(g,.279,1.394,.36,.142,.065,display);
 for(let i=0;i<12;i++)round(g,.237+i%3*.04,1.28-Math.floor(i/3)*.047,.36,.035,.038,.019,'#202225');
 label(g,.277,1.21,.37,.12,.188,vendorPad);
 round(g,.277,.939,.361,.123,.078,.016,silver);
 box(g,.277,.94,.371,.09,.017,.01,black);
 for(let i=0;i<10;i++)box(g,.277,.68+i*.014,.35,.095,.005,.013,'#121416');
 round(g,0,.341,.344,.557,.205,.024,black).tap=trigger(collect);
 box(g,0,.236,.38,.562,.018,.119,trim).tap=trigger(collect);
 label(g,0,.399,.359,.263,.043,traySign).tap=trigger(collect);
 productsForMachine.forEach((name,i)=>{
  stock(order,i,0,0,0,collect);action(g,name,()=>deliver(i));
 });
 action(g,'Collect',collect);return g;
}
