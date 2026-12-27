'use strict';
const scope=focus(item(world,'Brass telescope',2.707,0,1.054,-.18,'A folding tripod and a long brass tube aimed over the rail.',3.14),'Terrace',.931,.36);
function garden(){
 const p=group(world);
 for(const [a,n] of [[0,4.2],[-turn,3.8]]){
  const rail=group(p,0,0,0,a);
  for(let i=0;i<=24;i++)upright(rail,i*n/24,0,i%6?.018:.053,1.037,ink);
  for(const y of [.125,1.032])box(rail,n/2,y,0,n,.06,.072,y>1?oak:ink);
 }
 for(let k=0;k<3;k++){
  const a=k*PI*2/3;
  line(scope,[.48*Math.sin(a),0,.48*Math.cos(a)],[0,1.272,0],.052,veneer);
  line(scope,[.277*Math.sin(a),.554,.277*Math.cos(a)],[0,.499,0],.015,champagne);
 }
 tube(scope,0,1.301,0,.136,.15,ebony);
 const body=group(scope,0,1.392,0);body.rotation.x=.261;
 for(const [z,d,h,c] of [[-.124,.139,.708,champagne],[.325,.074,.256,champagne],[.485,.103,.091,black],[-.483,.172,.09,ebony],[-.532,.139,.012,teal]]){
  tube(body,0,0,z,d,h,c).rotation.x=turn;
 }
 swivel(scope,body,'rotation','x',.261,.654,'Raise barrel','Lower barrel');
 action(scope,'Harbor view',()=>inspect(objects.find(o=>o.name==='Harbor panorama')));
 for(const [x,z,h] of [[.44,.498,1.622],[1.324,.444,.812],[3.77,.489,1.354],[.396,3.303,.923]])pot(p,x,z,h,red);
 const bistro=focus(item(world,'Terrace breakfast',1.434,0,2.506,.304,'Two cups and the last quiet corner before the city wakes up.',3.19),'Terrace',.57,.652);
 tube(bistro,0,.37,0,.11,.704,ink);tube(bistro,0,.728,0,.858,.065,marble);
 tube(bistro,0,.04,0,.423,.054,ebony);bouquet(bistro,0,.765,0,.508);
 for(const k of [-1,1]){
  mug(bistro,k*.276,.762,0);chair(bistro,k*.734,0,-k*turn,ivory);
 }
 switcherView(bistro);
}
garden();
