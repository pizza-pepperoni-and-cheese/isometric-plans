'use strict';
const salon='Salon';
tile(floorRoot,8.08,.013,4.8,5.76,4.47,medallion);
function upholstered(g,w,m,n){
 shadow(g,0,.013,0,w*1.46,1.56);legs(g,w-.225,.59,.212,veneer,.064);
 round(g,0,.229,0,w,.208,.792,m);
 round(g,0,.521,-.327,w,.531,.202,m).rotation.x=-.115;
 for(let j=0;j<n;j++){
  const s=(w-.252)/n,x=s*(j-(n-1)/2);
  round(g,x,.366,.084,s-.009,.157,.642,m);
  round(g,x,.614,-.21,s-.009,.418,.188,m).rotation.x=-.155;
  for(const k of [-1,1])ball(g,x+k*s*.226,.605,-.112,.023,.023,.015,m);
 }
 for(const k of [-1,1])round(g,k*(w/2-.066),.434,.015,.15,.398,.802,m);
}
const sofa=focus(item(world,'Linen settee',6.32,0,4.95,turn,'Woven flax, walnut feet and a mismatched pair of cushions.',3.48),salon,.468,.44);
upholstered(sofa,2.3,ivory,3);
for(const k of [-1,1]){
 const cushion=round(sofa,k*.797,.609,.041,.394,.39,.212,k>0?claret:moss);
 cushion.rotation.set(-.33,-k*.48,k*.23);
}
const hearthSeats=[];
for(const [z,a,title] of [[2.995,-.89,'Window chair'],[6.42,-2.32,'Fireside chair']]){
 const g=focus(item(world,title,9.58,0,z,a,'Saddle leather on a low revolving base.',1.98),salon,.448,.39);
 const base=group(g);upholstered(base,.914,hideLeather,1);
 tube(g,0,.071,0,.602,.106,ebony);tube(g,0,.127,0,.267,.072,champagne);
 swivel(g,base,'rotation','y',0,.89,'Turn chair','Turn back');hearthSeats.push(g);
}
const table=focus(item(world,'Marble coffee table',8.055,0,4.79,turn,'Green stone, an old exhibition catalogue and two glasses.',2.42),salon,.41,.8);
shadow(table,0,.016,0,2.16,1.33);
for(const x of [-.545,.545])for(const z of [-.204,.204])upright(table,x,z,.039,.385,champagne);
ellipse(table,0,.34,0,1.56,.056,.841,champagne);ellipse(table,0,.384,0,1.6,.069,.867,verde);
const catalog=group(table,-.37,.42,.04,-.22);
box(catalog,0,.024,0,.305,.047,.355,paper);tile(catalog,0,.049,0,.31,.366,artPrint);
const leaf=group(catalog,-.155,.055,0);
box(leaf,.155,.002,0,.31,.004,.366,ebony);
const print=paint(256,312,(c,w,h)=>{
 rect(c,'#f0dbb8',0,0,w,h);oval(c,128,155,107,109,'#b84b31');
 type(c,'FORMS',13,70,58,'#18393d',700,'Georgia');type(c,'Vol. II    /    1995',19,290,18);
});
tile(leaf,.155,.005,0,.309,.36,print);
swivel(table,leaf,'rotation','z',0,PI-.11,'Open book','Close book');
vessel(table,.31,.42,-.099,.94,clearEdge);tube(table,.31,.518,-.099,.186,.115,'#9d5323');
glassCup(table,.45,.42,.118);glassCup(table,.223,.42,.155);
const fire=focus(item(world,'Travertine hearth',11.9,0,3.17,-turn,'A low stone firebox under a print from the collection.',4.97),salon,1.2,.304,1.14);
fire.info.narrow=2.79;
box(fire,0,1.377,-.008,2.186,2.754,.148,'#46605a');
box(fire,0,.084,.272,2.36,.166,.811,marble);
box(fire,0,.571,.116,1.66,.86,.166,ebony);
for(const k of [-1,1])box(fire,k*.883,.586,.242,.342,.903,.41,marble);
box(fire,0,1.016,.243,2.125,.221,.42,marble);box(fire,0,1.148,.259,2.249,.073,.539,veneer);
picture(fire,0,1.962,.121,1.02,1.362);vessel(fire,-.79,1.187,.336,1.22,teal);vessel(fire,.836,1.187,.319,.97,red);
for(let i=-1;i<2;i++)line(fire,[-.57,.25+i*.035,.32],[.58,.25+i*.041,.29+i*.092],.107,umber);
const flames=group(fire);
const flameColor=new T.MeshBasicMaterial({color:0xff6c23});
for(let j=0;j<18;j++){
 const x=j*.061-.529,h=.128+random()*.235;
 const f=mesh(flames,'pot',x,.302+h*.24,.35,.081,h*.64,.059,flameColor);
 f.rotation.z=PI+random()*.31-.15;
 ball(flames,x,.337,.392,.062,h*.51,.042,glow);
}
for(const k of [-1,1])line(fire,[k*.502,.187,.421],[k*.509,.317,.364],.024,ebony);
for(let k=-6;k<=6;k++)line(fire,[k*.091,.196,.449],[k*.091,.302,.427],.019,ebony);
box(fire,0,.228,.454,1.218,.039,.026,ebony);
const ember=lampLight(fire,0,.48,.625,3.3,3.65);ember.update();
switcher(fire,'Light fire','Put out',on=>{flames.visible=on;ember.lit=on;ember.update()},true);
casework(world,11.71,1.038,-turn,'Arts library',salon,1.84);
casework(world,11.71,5.116,-turn,'Travel library',salon,1.61);
const tallFig=group(world);pot(tallFig,10.53,.654,1.72);
const stand=group(world,6.195,0,6.683);
tube(stand,0,.321,0,.268,.642,darkWood);tube(stand,0,.664,0,.654,.07,marble);
lamp(stand,0,.7,0,'Reading lamp',salon);
action(sofa,'Face the fire',()=>inspect(fire.info));
