'use strict';
function detailRecep(t){
 const book=item(t,'Weekly planner',-.855,.001,.008,.596,'A printed week with sample appointments.',.741);
 book.info.aim=true;book.info.tilt=1.15;book.info.point.y=.026;book.info.span=.59;
 round(book,0,.008,0,.185,.016,.231,'#78382e');
 const calendar=paint(320,420,(c,w,h)=>{
  rect(c,'#f5e9d1',0,0,w,h);type(c,'THIS WEEK',35,52,34,'#924334',700,'Georgia');
  for(let [i,d] of ['Mon  10:00  Team','Tue   9:30  Coffee','Wed  15:00  Delivery','Thu  13:30  Sales','Fri  16:00  Review'].entries()){
   rect(c,'#b6afa3',27,81+i*66,264,1);type(c,d,35,126+i*66,20,ink,500,'monospace');
  }
 },{density:3,lit:true});
 tile(book,0,.017,0,.176,.223,calendar);
 for(let i=0;i<9;i++)mesh(book,'ring',-.084,.012,-.091+i*.023,.014,.019,.021,silver);
 action(book,'Read week',()=>readCard('Weekly planner','Monday 10:00 team meeting. Tuesday 09:30 coffee. Wednesday 15:00 delivery. Thursday 13:30 sales. Friday 16:00 review.'));
 const staple=item(t,'Stapler',.776,.004,-.059,-.655,'Metal desk stapler with a spring-loaded top.',.48);
 round(staple,0,.006,0,.046,.013,.155,ink);box(staple,0,.024,.06,.032,.037,.03,silver);
 const handle=group(staple,0,.037,.059);
 round(handle,0,0,-.059,.046,.026,.15,'#91342c');handle.rotation.x=.158;
 swivel(staple,handle,'rotation','x',.158,-.108,'Press','Release');
 const mail=item(t,'Mail trays',.83,.003,.18,.47,'Incoming correspondence. The upper tray contains a sample order.',1);
 mail.info.point.y=.12;
 for(let s of [-1,1])box(mail,s*.117,.093,0,.009,.19,.266,ink);
 for(let h of [.019,.098,.176]){
  box(mail,0,h,0,.241,.008,.281,charcoal);box(mail,0,h+.023,-.14,.241,.041,.009,ink);
  box(mail,0,h+.013,0,.202,.015,.252,paper);
 }
 tile(mail,0,.198,.009,.198,.248,forms);
 const stub=item(t,'Pencil',.4,.03,.142,.133,'A sharpened yellow pencil lying on the order pad.',.53);
 line(stub,[0,0,-.082],[0,0,.066],.008,'#d99824');line(stub,[0,0,.066],[0,0,.084],.006,'#dd827a');
 const tip=mesh(stub,'pot',0,0,-.09,.008,.019,.008,'#be9866');tip.rotation.x=turn;
}
function enrich(){
 const main=stations[0].info;
 detailRecep(main.node.parent);
 for(const info of objects){
  if(info.dial){
   const parent=info.node.children[0];
   const keys=tile(parent,.012,.0443,.033,.09,.094,phoneKeys);
   keys.tap=({x,y})=>{
    const i=clamp(Math.floor((1-y)*4),0,3)*3+clamp(Math.floor(x*3),0,2);
    statusText(info.dial(['1','2','3','4','5','6','7','8','9','End','0','Call'][i]));invalidate(true);
   };
   if(info.name==='Reception · Phone'){
    const side=info.node.module;
    const directory=tile(side,0,.0336,0,.043,.16,extensionKeys);
    directory.tap=({y})=>speedDial(info,Math.min(11,Math.floor((1-y)*12)));
   }
  }
  if(info.device){
   const display=info.node.children.find(n=>n.geometry===geom.card);
   display.tap=uv=>{
    if(!info.device.state.power)return;
    if(uv.x<.145&&uv.y>.32&&uv.y<.9){
     info.device.openApp(clamp(Math.floor(((1-uv.y)*720-75)/135),0,2));invalidate();
    }
   };
  }
 }
}
enrich();
