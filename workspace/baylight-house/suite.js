'use strict';
function bedroom(){
 const area='Bedroom',g=focus(item(world,'Platform bed',14.349,0,1.486,.0,'Quilted ivory cotton, a wine red throw and a walnut frame.',4.59),area,.704,.601);
 g.info.narrow=3.09;
 tile(floorRoot,14.376,.012,2.185,3.76,2.87,runner);
 shadow(g,0,.015,0,3.214,3.47);
 box(g,0,.244,0,1.932,.379,2.149,darkWood);
 box(g,0,.692,-1.19,2.122,1.381,.121,veneer);
 for(let k=0;k<7;k++)round(g,(k-3)*.281,.853,-1.116,.269,.851,.077,moss);
 round(g,0,.491,0,1.934,.32,2.18,ivory);
 const duvet=group(g,0,.629,.341);
 round(duvet,0,0,0,1.972,.211,1.581,ivory);round(duvet,0,.071,-.651,1.997,.154,.284,ivory);
 for(const s of [-1,1])round(duvet,s*.978,-.104,0,.077,.383,1.533,ivory);
 const throwRug=group(g,0,.77,.662);
 round(throwRug,0,0,0,2.054,.099,.556,claret);
 for(const s of [-1,1]){
  round(throwRug,s*1.013,-.182,0,.056,.427,.543,claret);
  for(let i=0;i<3;i++)box(throwRug,0,.05,s*(.192+i*.029),1.932,.005,.008,gold);
  round(g,s*.465,.769,-.749,.849,.298,.545,ivory).rotation.x=.294;
  round(g,s*.435,.828,-.442,.589,.295,.269,moss).rotation.y=s*.096;
  const p=group(g,s*1.413,0,-.812);
  box(p,0,.313,0,.641,.539,.532,veneer);
  for(const y of [.211,.454]){
   box(p,0,y,.268,.593,.225,.034,darkWood);ball(p,0,y,.301,.04,.04,.041,champagne);
  }
  lamp(p,0,.582,0,s<0?'West bedside lamp':'East bedside lamp',area);
 }
 switcher(g,'Add throw','Remove throw',on=>throwRug.visible=on,true);
 const art=group(world,14.36,0,.109);
 const nocturne=paint(560,320,(c,w,h)=>{
  rect(c,'#eedac0',0,0,w,h);oval(c,382,112,67,67,'#d76438');
  for(let k=0;k<5;k++){
   const a=[[0,h]];
   for(let i=0;i<=560;i+=4)a.push([i,139+k*34+Math.sin(i*.014-k)*34+Math.sin(i*.031+k)*15]);
   path2(c,a.concat([[w,h]]),['#a29075','#647c77','#39516a','#243343','#152831'][k]);
  }
  grain(c,w,h,27);
 },{lit:true});
 box(art,0,2.069,0,1.731,1.02,.063,ebony);
 box(art,0,2.069,.035,1.663,.951,.017,paper);
 label(art,0,2.069,.045,1.469,.804,nocturne);
 pot(world,16.285,3.484,1.297);
 const bench=group(world,14.348,0,3.282);legs(bench,1.328,.34,.396);
 round(bench,0,.419,0,1.48,.164,.459,hideLeather);
 const armoire=focus(item(world,'Cedar wardrobe',12.432,0,2.393,turn,'Cedar-lined storage with a sliding panel and linen shelves.',4.59),area,1.141,.212,.984);
 armoire.info.narrow=2.862;
 box(armoire,0,1.135,-.061,1.696,2.27,.452,veneer);
 box(armoire,0,1.135,.169,1.606,2.146,.024,umber);
 for(let i=0;i<6;i++){
  box(armoire,0,.095+i*.347,.212,1.608,.035,.104,oak);
  for(let j=0;j<3;j++)round(armoire,-.395,.156+i*.347+j*.081,.212,.605,.08,.085,j%2?ivory:moss);
 }
 for(const s of [-1,1]){
  const p=group(armoire,s*.411,1.137,s===1?.301:.372);
  box(p,0,0,0,.817,2.238,.053,darkWood);
  for(let j=-5;j<=5;j++)box(p,j*.066,0,.036,.026,2.172,.023,veneer);
  upright(p,s*.277,.08,.018,.356,champagne,-.184);
  if(s===-1)swivel(armoire,p,'position','x',-.411,.411,'Slide open','Slide shut');
 }
}
function bathroom(){
 const area='Bathroom';
 const tub=focus(item(world,'Soaking bath',15.546,0,4.928,-.08,'A porcelain oval with brass taps and a cedar caddy.',2.89),area,.412,.833);
 shadow(tub,0,.015,0,2.61,1.578);
 const rim=surfaceOfRevolution(tub,[[0,.061],[.36,.061],[.504,.557],[.503,.59],[.459,.59],[.328,.115],[0,.115]],porcelain);
 rim.scale.set(1.856,1,.947);
 const water=ellipse(tub,0,.137,0,1.654,.009,.851,'#72b3b0');water.visible=false;
 switcher(tub,'Fill bath','Drain',on=>{water.visible=on;water.position.y=.514});
 box(tub,.395,.621,0,.256,.041,.988,oak);tube(tub,.395,.699,-.184,.096,.121,porcelain);
 for(const x of [-.136,.136])tube(tub,x,.409,-.532,.038,.812,champagne);
 cable(tub,[[0,.768,-.533],[0,.897,-.467],[0,.786,-.347]],.021,champagne);
 box(tub,0,.781,-.53,.319,.032,.034,champagne);
 const wc=group(world,13.977,0,4.776);
 box(wc,0,.448,-.296,.454,.806,.187,porcelain);ellipse(wc,0,.246,0,.374,.396,.516,porcelain);
 ellipse(wc,0,.451,.029,.415,.057,.577,enamel);tube(wc,0,.853,-.295,.05,.012,polished);
 const counter=focus(item(world,'Washstand',16.366,0,6.419,-turn,'Wall mirror, hand towels and a marble ledge.',3.25),area,1.009,.393,.763);
 box(counter,0,.493,0,1.463,.719,.537,veneer);box(counter,0,.88,0,1.537,.069,.62,marble);
 ellipse(counter,0,.961,.059,.578,.139,.401,porcelain);ellipse(counter,0,1.03,.059,.505,.008,.348,'#a5bcb6');
 faucet(counter,0,.976,-.159);
 tube(counter,0,1.793,-.268,.907,.066,champagne).rotation.x=turn;
 tube(counter,0,1.793,-.227,.842,.026,polished).rotation.x=turn;
 for(let i=0;i<3;i++)round(counter,.49,.961+.085*i,0,.32,.085,.38,i%2?linen:ivory);
 tile(floorRoot,14.96,.022,6.489,1.264,.7,moss);
 pot(world,13.721,6.94,.704);
}
bedroom();bathroom();
