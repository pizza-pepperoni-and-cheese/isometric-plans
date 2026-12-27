'use strict';
function upright(p,x,z,w,h,c=veneer,y=0){
 box(p,x,y+h/2,z,w,h,w,c);
}
function legs(p,w,d,h,c=darkWood,size=.05){
 for(const x of [-w/2,w/2])for(const z of [-d/2,d/2])upright(p,x,z,size,h,c);
}
function vessel(p,x,y,z,s,c=teal){
 const g=group(p,x,y,z);g.scale.setScalar(s);
 surfaceOfRevolution(g,[[0,0],[.09,0],[.137,.121],[.129,.204],[.052,.28],[.051,.351],[.039,.35],[.037,.24]],c,30);
 tube(g,0,.264,0,.095,.005,ink);return g;
}
function bouquet(p,x,y,z,s){
 const vase=vessel(p,x,y,z,s,porcelain);
 for(let i=0;i<15;i++){
  const r=.16*Math.sqrt(random()),a=i*2.4,u=r*Math.cos(a),v=r*Math.sin(a),h=.68-r*1.1+random()*.073;
  line(vase,[0,.31,0],[u,h,v],.006,'#3e5d34');
  ball(vase,u,h,v,.075,.083,.075,pick(['#b93e26','#d98738','#f6c577',paper]));
 }
}
function pot(g,x,z,h=1,c=porcelain,y=0){
 const p=group(g,x,y,z);p.scale.setScalar(h);
 shadow(p,0,0,0,.75,.75);
 mesh(p,'pot',0,.157,0,.395,.315,.395,c);
 trimRing(p,0,.305,0,.375,.375,champagne);tube(p,0,.32,0,.372,.01,umber);
 for(let i=0;i<37;i++){
  const t=group(p,0,0,0,i*2.4);
  const v=.25+.53*random(),d=.45-v*.31;
  line(t,[0,.3,0],[0,v,d*.64],.01,'#36522d');frond(t,v,d);
 }
}
function lamp(p,x,y,z,name,area){
 const g=item(p,name,x,y,z,0,'A pleated linen shade over a turned brass stem.',1.48);
 focus(g,area,.31,.29);
 tube(g,0,.023,0,.232,.04,champagne);tube(g,0,.24,0,.026,.48,champagne);
 ball(g,0,.175,0,.148,.234,.148,teal);
 const fabricShade=mesh(g,'pot',0,.485,0,.394,.26,.394,glow);fabricShade.rotation.x=PI;
 for(const r of [.148,.194])trimRing(g,0,r===.148?.614:.359,0,r*2,r*2,gold);
 const lit=lampLight(g,0,.303,.04,.66,2.63);
 switcher(g,'Turn on','Turn off',on=>{lit.lit=on;lit.update();fabricShade.tint.set(on?'#ffffff':'#b4a794')},true);
 return g;
}
function bookRun(g,x,y,z,count){
 for(let j=0;j<count;j++){
  const h=.19+random()*.107,col=pick([ink,teal,red,umber,'#a69167','#732938','#d4b382','#345570']);
  box(g,x+j*.048,y+h/2,z,.046,h,.188,col);
  for(const f of [.17,.77])box(g,x+j*.048,y+h*f,z+.095,.04,.008,.003,champagne);
 }
}
function casework(p,x,z,a,name,area,w=1.5){
 const g=item(p,name,x,0,z,a,'Travel journals, art folios and a handful of glazed vessels.',4.36);
 focus(g,area,1.156,.26,w*.54);g.info.narrow=w*1.5;
 shadow(g,0,0,0,w*1.4,1);
 box(g,0,1.145,-.149,w,2.29,.048,umber);
 for(let k=0;k<7;k++){
  const y=.1+k*.353;
  box(g,0,y,0,w,.046,.348,veneer);if(k===6)continue;
  const s=k%2===0?1:-1;
  bookRun(g,-w/2+.103+(s>0?.37:0),y+.024,.031,Math.floor((w-.53)/.048));
  if(k%3===0)vessel(g,s*(.29-w/2),y+.024,.025,.82,k===0?teal:bone);
  else for(let j=0;j<4;j++)box(g,s*(.29-w/2),y+.042+j*.046,0,.28,.043,.196,pick(accents));
 }
 for(const k of [-1,1])box(g,k*(w/2-.034),1.14,0,.07,2.28,.35,veneer);
 return g;
}
function picture(g,x,y,z,w,h){
 box(g,x,y,z,w,h,.054,ebony);box(g,x,y,z+.028,w-.044,h-.044,.01,champagne);
 box(g,x,y,z+.034,w-.063,h-.063,.009,paper);label(g,x,y,z+.04,w*.81,h*.81,artPrint);
}
function mug(p,x,y,z){
 const g=group(p,x,y,z);mesh(g,mugBody,0,0,0,1,1,1,porcelain);mesh(g,mugHandle,0,0,0,1,1,1,porcelain);
 return tube(g,0,.073,0,.073,.003,coffeeFinish);
}
function glassCup(g,x,y,z){
 const p=group(g,x,y,z);
 tube(p,0,.006,0,.066,.007,clearEdge);tube(p,0,.055,0,.009,.098,clearEdge);
 mesh(p,'pot',0,.135,0,.087,.105,.087,clearDish);trimRing(p,0,.189,0,.081,.081,clearEdge);
}
function chair(p,x,z,a,c=moss){
 const g=group(p,x,0,z,a);
 shadow(g,0,.01,0,.95,.93);legs(g,.38,.378,.445,darkWood,.038);
 round(g,0,.451,0,.487,.103,.48,c);
 for(const k of [-1,1])upright(g,.203*k,-.198,.033,.463,darkWood,.421);
 round(g,0,.782,-.215,.482,.261,.078,c).rotation.x=-.09;return g;
}
