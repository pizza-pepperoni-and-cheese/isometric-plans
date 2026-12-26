'use strict';
function supplies(){
 const bins=[[5.85,.71],[10.14,1.51],[19.47,1.46],[20.48,9.56],[.55,13.19],[11.24,14.89],[20.51,14.57],[17.34,14.53],[13.2,.85]];
 for(let [x,z] of bins){
  const p=item(world,'Recycling bin',x,0,z,0,'Discarded sample sheets. Empty or restore the bin.',1.42);
  p.info.point.y=.263;
  shadow(p,0,0,0,.619,.619);mesh(p,'pot',0,.209,0,.344,.407,.344,'#3a5863');
  tube(p,0,.414,0,.356,.017,ink);tube(p,0,.425,0,.311,.008,'#172c32');
  const trash=group(p);
  for(let i=0;i<6;i++)ball(trash,.082*Math.sin(i),.435,.082*Math.cos(i),.106,.074,.073,paper);
  action(p,()=>trash.visible?'Empty':'Restore',()=>{trash.visible=!trash.visible;return trash.visible?'Paper returned.':'Recycling collected.'});
 }
 for(let [x,z,yaw] of [[7.02,4.73,0],[22.83,4.772,0]]){
  const p=item(world,'Water cooler',x,0,z,yaw,'Refill the small cup under the spout.',2.33);
  p.info.point.y=.787;p.info.aim=true;
  round(p,0,.479,0,.418,.95,.408,shell);box(p,0,.639,.203,.288,.275,.027,ink);
  round(p,0,.522,.237,.289,.023,.151,silver);
  for(let s of [-1,1])round(p,s*.063,.756,.237,.053,.066,.061,s===1?'#2482b4':'#d14933');
  mesh(p,'pot',.059,.581,.251,.073,.09,.073,paper);
  const water=tube(p,.061,.678,.251,.015,.116,'#76ceed');water.visible=false;
  tube(p,0,1.017,0,.168,.174,'#45809c');ball(p,0,1.148,0,.296,.211,.296,'#77b6d2');
  tube(p,0,1.278,0,.298,.301,'#619ab8');
  for(let j of [1.145,1.212,1.347,1.408])tube(p,0,j,0,.31,.026,'#8abbd0');
  action(p,()=>water.visible?'Stop water':'Fill cup',()=>{water.visible=!water.visible;return water.visible?'Dispensing water.':'Water stopped.'});
 }
 const clock=item(world,'Wall clock',19.59,1.816,4.509,0,'The clock reads 9:25, the same time as the desktop clock.',1.221);
 clock.info.aim=true;clock.info.point.y=0;
 const face=paint(320,320,(c,w,h)=>{
  c.beginPath();c.arc(160,160,159,0,2*PI);c.fillStyle=ink;c.fill();
  c.beginPath();c.arc(160,160,144,0,2*PI);c.fillStyle=paper;c.fill();c.textAlign='center';
  for(let i=1;i<=12;i++)type(c,String(i),160+115*Math.sin(i*PI/6),171-115*Math.cos(i*PI/6),27);
  for(let [a,r,col] of [[.7847,75,ink],[5/12,107,ink],[.163,119,'#ce3f31']]){
   c.beginPath();c.moveTo(160,160);c.lineTo(160+r*Math.sin(a*2*PI),160-r*Math.cos(a*2*PI));c.strokeStyle=col;c.lineWidth=r===119?3:8;c.stroke();
  }
 },{fade:true});label(clock,0,0,0,.451,.451,face);
 cuts.push({upper:clock,axis:'z',x:19.59,z:4.4,w:.47});
 for(let i=0;i<workstations.length;i++){
  const [x,z,a,n,w=1.676,d=.762]=workstations[i],p=group(world,x,0,z,a);
  if(w>1.5&&d>.6){
   const tower=item(p,n+' · Computer tower',w/2-.164,.01,-.053,0,'Desktop tower connected to this workstation. Use the monitor for files and notes.',1.441);
   tower.info.aim=true;tower.info.point.y=.236;
   round(tower,0,.236,0,.179,.457,.394,charcoal);
   for(let j=0;j<3;j++)box(tower,0,.397-j*.04,.202,.149,.031,.012,black);
   for(let j=0;j<7;j++)box(tower,0,.063+j*.023,.2,.123,.009,.011,black);
   ball(tower,.05,.25,.202,.012,.012,.004,'#5dbe87');
   action(tower,'Display',()=>inspect(stations[i+1].info));
  }
  if(i>0&&i%3===0){
   const stack=item(p,'Expense files',-.59,.756,-.207,.03,'Receipts grouped into colored files.',.91);
   for(let j=0;j<4;j++){
    box(stack,0,j*.013+.006,0,.273,.011,.168,paper);
    box(stack,0,j*.013+.012,0,.291,.003,.173,palette[(j+i)%palette.length]);
   }
  }
  if(i%4===2)plant(.272,-.268,.159,p,.758);
 }
 const manager=workstations.find(row=>row[3]==='Dorian');
 const base=group(world,manager[0],0,manager[1],manager[2]);
 const fan=item(base,'Desk fan',-.742,.757,-.254,0,'Oscillating desk fan at the manager’s desk.',1.04);
 fan.info.point.y=.19;fan.info.aim=true;
 round(fan,0,.01,0,.187,.022,.139,black);tube(fan,0,.107,0,.022,.218,ink);
 const head=group(fan,0,.237,0);mesh(head,'ring',0,0,0,.256,.256,.104,ink);
 for(let j=0;j<10;j++){
  const a=j*PI/10;line(head,[.127*Math.cos(a),.127*Math.sin(a),.028],[-.127*Math.cos(a),-.127*Math.sin(a),.028],.0029,silver);
 }
 const blades=group(head);
 for(let i=0;i<3;i++){
  const pivot=group(blades);pivot.rotation.z=2*PI*i/3;
  ball(pivot,0,.065,0,.056,.114,.021,'#384246');
 }
 ball(head,0,0,.023,.071,.071,.042,ink);
 action(fan,'Spin',()=>{move(blades.rotation,'z',blades.rotation.z+8.25);return 'Blades spinning.'});
}
supplies();
bake();
