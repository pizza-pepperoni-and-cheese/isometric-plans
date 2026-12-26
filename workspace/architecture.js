'use strict';
const plaster='#ddd9c8',trim='#345657',cream='#f8edda';
let wallMode=0;
function wall(x,z,endX,endZ,kind='solid',side=1,color=plaster){
 const w=Math.hypot(endX-x,endZ-z),yaw=-Math.atan2(endZ-z,endX-x)+(side<0?PI:0);
 const a=(x+endX)/2,b=(z+endZ)/2;
 const p=item(world,({window:'Exterior window',glass:'Glass partition',door:'Interior door',solid:'Partition wall'})[kind],
  a,0,b,yaw,'Wall and trim from the main-floor layout. Use the wall control for a clear view.',Math.max(3.85,w+1.3));
 p.info.point.y=1;p.info.aim=true;
 const upper=group(p),h=2.46;
 const axis=Math.abs(endX-x)<.01?'x':'z';
 const cut={upper,axis,x:a,z:b,w};cuts.push(cut);
 if(kind==='door'){
  p.info.description='Swing door with a push plate, vision panel and lever handle.';
  for(let m of [-1,1])box(upper,m*(w/2-.03),1.06,0,.06,2.12,.119,trim);
  box(upper,0,2.28,0,w,.36,.1,color);box(upper,0,2.102,0,w,.06,.126,trim);
  const leaf=group(upper,-w/2+.047,0,0);const width=w-.094;
  box(leaf,width/2,.49,0,width,.94,.047,oak);box(leaf,width/2,2.013,0,width,.111,.047,oak);
  for(let i of [.056,width-.056])box(leaf,i,1.46,0,.112,1,.047,oak);
  box(leaf,width/2,1.46,0,width-.22,.99,.018,glass);
  for(let s of [-1,1]){
   box(leaf,width-.078,1,.031*s,.105,.206,.012,silver);
   box(leaf,width-.14,1,.063*s,.156,.024,.029,trim);
  }
  swivel(p,leaf,'rotation','y',0,-1.32);
 }else{
  box(p,0,.093,0,w,.186,.14,trim);
  for(let s of [-1,1])shadow(p,0,.003,s*.095,w*1.37,.51);
  const pane=kind==='window'||kind==='glass';
  if(pane){
   const c=kind==='glass'?trim:cream;
   box(upper,0,.461,0,w,.55,.112,color);
   box(upper,0,2.286,0,w,.348,.116,color);
   box(upper,0,.743,0,w,.049,.176,c);
   box(upper,0,2.112,0,w,.046,.159,c);
   const divisions=Math.max(1,Math.round(w/1.034));
   for(let i=0;i<=divisions;i++)box(upper,w*(i/divisions-.5),1.421,0,.041,1.395,.124,c);
   const panel=group(upper,0,2.088,.072);
   for(let i=0;i<15;i++)box(panel,0,-.046-i*.084,0,w-.043,.013,.046,'#c8c7b3').rotation.x=-.24;
   for(let k of [-1,1])box(panel,w*.37*k,-.639,0,.007,1.236,.006,'#918b7c');
   if(kind==='window'){
    label(upper,0,1.43,-.04,w,1.38,skyline);
    box(upper,0,1.36,0,w,.039,.108,c);
   }else box(upper,0,1.427,0,w,1.359,.012,glass);
   panel.scale.y=kind==='glass'?.24:.61;
   swivel(p,panel,'scale','y',panel.scale.y,1,'Lower blinds','Raise blinds');
  }else box(upper,0,1.313,0,w,2.265,.113,color);
 }
 box(upper,0,h,0,w+.026,.054,.145,'#f3eedc');
 return upper;
}
function walls(){
 function run(axis,fixed,start,ends,side=1){
  for(const piece of ends){
   const [end,kind]=Array.isArray(piece)?piece:[piece,'solid'];
   if(kind!=='gap'){
    if(axis==='z')wall(start,fixed,end,fixed,kind,side);
    else wall(fixed,start,fixed,end,kind,side);
   }
   start=end;
  }
 }
 const across=(z,x,ends,side)=>run('z',z,x,ends,side);
 const along=(x,z,ends,side)=>run('x',x,z,ends,side);
 across(0,0,[6.4,7.24,[9.84,'window'],10.6,11.04,[12.2,'window'],14.2,[15.36,'window'],
  15.8,16.55,[19.13,'window'],20,23,26]);
 along(0,0,[6.2,6.65,[7.65,'window'],9.61,[10.61,'window'],11.1,11.7,[14.81,'window'],15.6],-1);
 along(26,0,[4.4,[6,'window'],6.54,[10.24,'window'],11.1,15.6]);
 across(15.6,0,[.78,[4.7,'window'],6.4,[9.6,'window'],10.18,[12.15,'glass'],
  [14.25,'gap'],[16.24,'glass'],16.8,[20,'window'],21.6,[24.48,'window'],26],-1);
 across(6.2,0,[1.5,[4.2,'glass'],6.4]);
 across(11.1,0,[1.24,4.8,[5.9,'glass'],6.4]);
 along(6.4,0,[2,[4.27,'glass'],4.44,[5.78,'gap'],6.2,6.54,[7.68,'door'],[10.64,'glass'],
  11.1,11.42,[12.68,'gap'],[14.79,'glass'],15.6]);
 for(const x of [10.6,15.8])along(x,0,[2.62,[4.4,'glass']]);
 across(4.4,6.4,[7.44,[9.12,'glass'],[10.25,'door'],10.6],-1);
 across(4.4,15.8,[16.15,[17.28,'door'],[19.21,'glass'],20],-1);
 along(20,0,[4.4,[6,'gap'],6.45,[7.78,'gap'],[10.45,'glass'],11.1,
  11.58,[12.79,'door'],[14.88,'glass'],15.6],-1);
 along(23,0,[4.4]);
 across(4.4,20,[20.48,[21.59,'door'],23,23.48,[24.59,'door'],26],-1);
 across(6,20,[21.37,[24.79,'glass'],26]);
 across(11.1,20,[23.4,26]);
 along(9.6,15.6,[[17.95,'window']],-1);
 along(16.8,15.6,[16.13,[17.3,'door'],17.95]);
 across(17.95,9.6,[12.3,[14.1,'gap'],16.8],-1);
 along(12.3,17.95,[19.8],-1);
 along(14.1,17.95,[19.8]);
 across(19.8,12.3,[14.1],-1);
 const lift=item(world,'Elevator',studioX,0,17.95,PI,'Call the lift to open its doors. Travel between floors is unavailable.',3.8);
 lift.info.point.y=.94;lift.info.aim=true;
 const doors=[];
 for(const s of [-1,1]){
  box(lift,s*.762,1.16,0,.218,2.32,.19,trim);
  doors.push(box(lift,.325*s,1.033,0,.643,2.066,.078,silver));
 }
 box(lift,0,2.23,0,1.67,.355,.205,trim);placard(lift,0,2.224,.107,.564,'03');
 let open=false;
 action(lift,()=>open?'Close doors':'Call elevator',()=>{
  open=!open;doors.forEach((d,i)=>move(d.position,'x',(i?1:-1)*(open?.994:.325)));return open?'Main floor.':'Doors closed.';
 });
 const dir=item(world,'Suite directory',10.94,1.39,17.84,PI,'Alder Maps · Visitor directory and floor guide.',2.7);
 dir.info.aim=true;dir.info.point.y=0;
 box(dir,0,0,0,1.91,1.06,.068,oak);
 ['ALDER MAPS   /   03','WEST    /    MEETINGS','EAST    /    PRINT ROOM'].forEach((s,i)=>placard(dir,0,.29-i*.29,.044,1.46,s));
 cuts.push({upper:dir,x:10.94,z:17.95,axis:'z',w:1.91});
}
function floors(){
 for(const [a,b,w,d] of footprint){
  const g=item(world,'Floor',a+w/2,0,b+d/2,0,'Select to center this part of the floor.',6);
  floorObjects.push(g.info);
  box(g,0,-.235,0,w,.369,d,'#304849');
  box(g,0,-.039,0,w,.078,d,'#cead70');
  tile(g,0,.001,0,w,d,rug);
  shadow(g,.084,-.45,.142,w*1.75,d*1.87);
 }
 for(const [a,b,w,d] of [[0,0,6.4,6.2],[20,0,6,6],[20,11.1,6,4.5],[9.6,15.6,7.2,2.35],[12.3,17.95,1.8,1.85]]){
  tile(world,a+w/2,.002,b+d/2,w,d,vinyl);
 }
 const amber=weave('#a8694e',[3,2]),pine=weave('#346562',[4,3]);
 function inlay(x,z,w,d,cloth){
  tile(world,x,.003,z,w,d,cloth);
  for(const side of [-1,1]){
   tile(world,x,.004,z+side*(d/2-.105),w-.19,.018,'#e5c894');
   tile(world,x+side*(w/2-.105),.004,z,.018,d-.19,'#e5c894');
  }
 }
 inlay(3.02,8.65,4.61,3.47,pine);
 inlay(8.31,13.7,3.24,3.16,amber);
 inlay(studioX,10.54,3.79,9.97,pine);
 inlay(studioX,16.68,2.17,1.64,pine);
}
