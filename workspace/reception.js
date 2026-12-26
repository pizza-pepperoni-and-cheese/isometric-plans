'use strict';
function counterBand(p,r1,r2,top,h,finish){
 const path=new T.Shape();
 path.absarc(0,0,r2,0,turn,false);
 path.absarc(0,0,r1,turn,0,true);
 path.closePath();
 const geo=new T.ExtrudeGeometry(path,{depth:h,curveSegments:40,bevelEnabled:false}).rotateX(-turn);
 if(finish===veneer||finish===bulletin)remapArc(geo);
 return mesh(p,geo,0,top-h,0,1,1,1,finish);
}
function reception(){
 const root=item(world,'Mira’s desk',welcome.x,0,welcome.z,welcome.angle,'Mira’s reception desk. Try the computer, dial a number or check the yellow reminder.',2.55);
 const angle=-PI/4,place=(r,y=0,a=PI/4)=>group(root,r*Math.cos(a),y,-r*Math.sin(a),a-turn);
 const t=place(1.163,.749);
 root.info.point.set(.84,.969,-.84);root.info.yaw=welcome.angle+angle-.18;root.info.tilt=.62;
 counterBand(root,1.675,1.806,.145,.145,ink);counterBand(root,1.68,1.837,.999,.88,veneer);
 counterBand(root,1.576,1.917,1.055,.055,'#302e2b');counterBand(root,1.571,1.92,1.089,.04,speckle);
 counterBand(root,.788,1.678,.746,.051,stone);
 counterBand(root,1.594,1.679,.999,.253,bulletin);
 counterBand(root,1.582,1.662,.759,.013,'#322f2d');
 dressCounter(place);
 counterBand(root,.785,.803,.712,.016,'#474441');
 for(let i=0;i<=4;i++){
  const a=i*PI/8;let u=place(1.839,0,a);
  box(u,0,.571,0,.012,.882,.012,'#553e32');
  shadow(root,1.756*Math.cos(a),0,-1.756*Math.sin(a),.77,.77);
 }
 counterBand(root,1.832,1.847,.228,.032,champagne);
 counterBand(root,1.832,1.847,.919,.032,champagne);
 for(let i=0;i<28;i++){
  const rib=place(1.838,.569,(i+.5)*turn/28);
  box(rib,0,0,0,.021,.66,.014,darkWood);
 }
 for(const a of [.02,1.55])box(place(1.24,0,a),0,.348,0,.031,.697,.864,veneer);
 round(t,0,.002,0,.697,.005,.642,'#e1ded0');
 const pc=computer(t,0,-.167,'Mira');
 const phone=telephone(t,-.532,-.025,'Reception',.2);
 const ext=group(phone,.148,.052,0);phone.module=ext;ext.rotation.x=.27;
 round(ext,0,0,0,.074,.054,.197,'#26272b');
 round(ext,0,.027,0,.07,.009,.187,'#90918e');
 round(ext,0,.032,0,.047,.002,.164,'#282a2a');
 for(let j=0;j<12;j++)for(const side of [-1,1]){
  const z=(j-5.5)*.16/12;
  const dial=()=>speedDial(phone.info,j);
  tube(ext,side*.028,.032,z,.008,.004,'#202529').tap=dial;
  tube(ext,side*.028,.034,z,.005,.003,silver).tap=dial;
 }
 pens(t,-.313,0,-.171);deskLamp(t,.493,-.13);
 papers(t,.54,0,.136,7);mug(t,-.378,0,.15,'#587785');
 const photos=item(t,'Framed landscape',.309,.003,-.168,-.24,'A small mountain print beside the monitor.',.675);
 round(photos,0,.087,0,.19,.165,.021,darkWood);label(photos,0,.088,.012,.168,.139,paper);
 label(photos,0,.088,.014,.149,.116,landscape);
 const note=item(t,'Yellow reminder',-.284,.008,.23,.068,'A handwritten reminder on the desk mat.',.64);
 const message=paint(320,320,(c,w,h)=>{
  rect(c,'#ffe387',0,0,w,h);type(c,'Check the',27,84,45,'#344454',400,'Georgia');
  type(c,'delivery',32,149,51,'#344454',400,'Georgia');type(c,'at 3 pm!',33,219,44,'#344454',400,'Georgia');
  rect(c,'#b34d38',33,244,145,5);
 });
 tile(note,0,.001,0,.102,.104,message);
 note.info.aim=true;note.info.tilt=1.21;note.info.span=.41;note.info.point.y=.003;
 action(note,'Read note',()=>readCard('Yellow reminder','Check the delivery at 3 pm!'));
 const bowl=item(place(1.744,1.093,1.19),'Candy dish',0,0,0,0,'A fluted glass bowl of sweets on the visitor ledge.',.72);
 makeBowl(bowl);
 const sweets=[];
 for(let i=0;i<29;i++){
  const a=i*2.4,r=.007+.057*Math.sqrt(random()),y=.035+.04*(i/29);
  sweets.push(ball(bowl,r*Math.sin(a),y,r*Math.cos(a),.028,.026,.037,pick(['#cd4034','#f9af28','#418683','#684899','#faece1'])));
 }
 let n=sweets.length;
 action(bowl,()=>n?'Take candy':'Refill',()=>{
  if(n)sweets[--n].visible=false;
  else{for(const s of sweets)s.visible=true;n=sweets.length}
  return n+' sweets left.';
 });
 const plaque=item(place(1.742,1.094,.715),'Reception plaque',0,0,0,PI,'A small freestanding desk sign.',.96);
 signStand(plaque);
 const bouquet=item(place(1.692,1.09,.173),'Fresh flowers',0,0,0,0,'A small ceramic vase of pink and cream flowers.',1.02);
 bouquet.scale.setScalar(.83);bouquet.info.point.y=.174;
 surfaceOfRevolution(bouquet,[[0,0],[.037,0],[.05,.016],[.061,.056],[.058,.1],[.036,.151],[.028,.16],[.028,.192],[.022,.195],[.022,.143]],lacquer).tint.set('#416b60');
 tube(bouquet,0,.188,0,.058,.005,champagne);
 for(let j=0;j<14;j++){
  let a=2.4*j,r=.021+random()*.11,ht=.25+random()*.13;
  const x=r*Math.sin(a),z=r*Math.cos(a),c=pick(['#e59c96','#c84e5b','#fff5d9']);
  line(bouquet,[0,.173,0],[x,ht,z],.004,'#496a3a');
  const leaf=ball(bouquet,x*.76,.218+.022*Math.cos(j),z*.76,.027,.1,.012,'#4b713b');
  leaf.rotation.set(Math.cos(a),0,-Math.sin(a));
  for(let i=0;i<6;i++){
   const b=PI*i/3;
   ball(bouquet,x+.016*Math.cos(b),ht,z+.016*Math.sin(b),.026,.014,.02,c).rotation.y=-b;
  }
  ball(bouquet,x,ht+.009,z,.02,.022,.02,'#f4b240');
 }
 const seat=root.localToWorld(V(.327,0,-.337));
 chair(seat.x,seat.z,welcome.angle+angle,false,'#435660');
 const badge=place(1.855,.55,PI/4);
 badge.rotation.y+=PI;
 round(badge,0,0,0,.79,.27,.038,champagne);
 label(badge,0,0,.022,.752,.231,sign('ALDER MAPS','#194442','#ffedbb'));
 action(root,'Computer',()=>inspect(pc.info));action(root,'Phone',()=>inspect(phone.info));
 action(root,'Candy dish',()=>inspect(bowl.info));action(root,'Reminder',()=>inspect(note.info));
 return root.info;
}
