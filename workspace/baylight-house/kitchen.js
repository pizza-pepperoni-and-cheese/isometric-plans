'use strict';
function faucet(g,x,y,z){
 const p=group(g,x,y,z);
 cable(p,[[0,0,0],[0,.249,0],[0,.305,.091],[0,.281,.161],[0,.22,.172]],.014,polished);
 for(const k of [-1,1]){
  tube(p,k*.097,.034,0,.032,.073,polished);box(p,k*.111,.072,0,.084,.016,.015,champagne);
 }
 const flow=tube(p,0,.095,.172,.014,.25,'#a3e4ec');flow.visible=false;
 switcher(g,'Run tap','Stop tap',on=>flow.visible=on);
}
let backCabinets,fridgeUnit,rangeUnit;
function kitchen(){
 const unit='Kitchen';
 const back=backCabinets=group(world,1.895,0,4.226);
 box(back,0,.452,0,2.104,.88,.61,veneer);
 box(back,0,.9,0,2.165,.064,.706,marble);
 const high=group(back);
 cuts.push({upper:high,x:1.895,z:4.226,normal:[0,-1],trimAway:true});
 for(let i=-1;i<=1;i++){
  const x=i*.69;
  box(back,x,.474,.312,.661,.762,.043,oak);
  box(back,x,.474,.339,.571,.678,.018,veneer);box(back,x,.745,.358,.212,.02,.024,champagne);
  box(high,x,1.929,-.138,.682,.884,.327,veneer);
  box(high,x,1.928,.032,.622,.786,.025,teal);
  box(high,x,1.618,.067,.154,.017,.034,champagne);
 }
 for(let j=0;j<4;j++)for(let i=0;i<12;i++)box(back,(i-5.5)*.175,1.003+j*.139,-.292,.168,.132,.017,pick(['#427b73','#699184','#4a7468']));
 const sink=focus(item(back,'Kitchen sink',.163,.933,.02,0,'A deep basin with a curved mixer tap.',1.32),unit,.127,.68);
 round(sink,0,.014,0,.724,.025,.462,polished);round(sink,0,.029,0,.658,.014,.418,ink);
 tube(sink,0,.036,0,.068,.006,polished);faucet(sink,0,.041,-.176);
 for(let i=0;i<3;i++){
  tube(back,.647+.135*i,1.044,-.12,.114,.224,i%2?teal:porcelain);
  tube(back,.647+.135*i,1.172,-.12,.12,.034,veneer);
 }
 const fridge=fridgeUnit=focus(item(world,'Icebox',.474,0,4.309,0,'Chilled bottles, preserves and a bowl of citrus.',3.69),unit,1,.296,1);
 fridge.info.narrow=2.2;
 round(fridge,0,1,0,.715,1.943,.709,ink);box(fridge,0,.804,.359,.631,1.409,.023,porcelain);
 for(let j=0;j<5;j++){
  box(fridge,0,.147+.281*j,.414,.62,.024,.177,polished);
  for(let i=-1;i<=1;i++){
   const y=.164+.281*j;
   if(j===0||j===3){
    tube(fridge,i*.167,y+.063,.409,.116,.127,j?'#803129':'#dd9f40');
    tube(fridge,i*.167,y+.135,.409,.118,.019,champagne);
    tube(fridge,i*.167,y+.063,.409,.118,.045,bone);
   }else if(j===2){
    ball(fridge,i*.102,y+.078,.408,.104,.112,.104,i?gold:red);
   }else vessel(fridge,i*.18,y,.407,.571,i===0?teal:porcelain);
  }
  if(j===2)ellipse(fridge,0,.778,.411,.385,.059,.174,enamel);
 }
 round(fridge,0,1.738,.411,.721,.451,.193,polished);
 const door=group(fridge,-.359,.8,.518);
 round(door,.36,0,.031,.717,1.421,.115,polished);round(door,.621,.31,.114,.029,.436,.053,ink);
 swivel(fridge,door,'rotation','y',0,-1.66);
 const range=rangeUnit=focus(item(world,'Gas range',.401,0,6.035,turn,'Four enamel grates and a copper kettle.',1.72),unit,.76,.766);
 box(range,0,.474,0,.841,.894,.64,ink);round(range,0,.502,.332,.771,.637,.052,polished);
 box(range,0,.475,.36,.66,.403,.013,ebony);box(range,0,.729,.393,.679,.03,.067,champagne);
 const jets=[];
 for(const k of [-1,1])for(const j of [-1,1]){
  const x=.203*k,z=.144*j;
  tube(range,x,.928,z,.194,.022,black);jets.push(trimRing(range,x,.948,z,.126,.126,ink));
  for(let i=0;i<3;i++)box(range,x,.958,z,.238,.022,.013,ebony).rotation.y=i*PI/3;
  tube(range,x+.072*j,.866,.35,.049,.062,polished).rotation.x=turn;
 }
 ball(range,.203,1.038,-.144,.221,.173,.226,'#be703b');
 cable(range,[[.103,1.064,-.144],[.18,1.221,-.144],[.309,1.076,-.144]],.011,black);
 line(range,[.15,1.02,-.124],[.049,1.143,-.098],.043,champagne);
 switcher(range,'Heat kettle','Turn off',on=>jets[2].tint.set(on?'#15bdfc':ink));
 const island=group(world,2.281,0,6.288);
 box(island,0,.456,0,.799,.902,1.658,teal);
 box(island,0,.924,0,.951,.064,1.818,marble);
 for(let j=-3;j<=3;j++)box(island,.403,.47,j*.225,.017,.77,.017,champagne);
 for(const z of [-.325,.391]){
  tube(island,.763,.055,z,.417,.061,ebony);tube(island,.763,.369,z,.042,.626,champagne);
  trimRing(island,.763,.24,z,.339,.339,champagne);tube(island,.763,.679,z,.445,.092,hideLeather);
 }
 const bar=focus(item(island,'Espresso machine',-.04,.956,-.473,turn,'A morning ritual. Fill the demitasse, then clear the cup.',1.089),unit,.21,.469);
 round(bar,0,.216,-.133,.349,.431,.199,ebony);round(bar,0,.368,-.026,.369,.142,.354,polished);
 round(bar,0,.032,.011,.36,.054,.452,polished);
 for(let k=-4;k<=4;k++)box(bar,k*.034,.063,.111,.009,.004,.169,ink);
 for(let i=-1;i<=1;i++)tube(bar,.091*i,.373,.157,.037,.024,i?black:red).rotation.x=turn;
 tube(bar,0,.268,.072,.106,.066,polished);line(bar,[0,.26,.081],[.153,.26,.201],.027,black);
 const pour=mug(bar,0,.067,.083);pour.visible=false;
 const crema=trimRing(bar,0,.161,.083,.05,.05,'#ebbb72');crema.visible=false;
 switcher(bar,'Brew cup','Empty cup',on=>{
  pour.visible=on;crema.visible=on;
  if(on){pour.position.y=.082;move(pour.position,'y',.16)}
 });
 const citrus=group(island,0,.96,.417);citrus.scale.setScalar(1.54);makeBowl(citrus);
 for(let i=0;i<7;i++)ball(citrus,.046*Math.cos(i),.082+(i===6?.051:0),.046*Math.sin(i),.068,.068,.068,i%2?gold:red);
}
function supper(){
 const g=focus(item(world,'Dinner for six',2.34,0,8.841,0,'Porcelain, folded napkins and stemware around a walnut oval.',4.59),'Dining room',.573,.76);
 shadow(g,0,.006,0,3.74,2.24);
 for(const x of [-.56,.56]){tube(g,x,.38,0,.242,.706,veneer);tube(g,x,.048,0,.564,.081,champagne)}
 ellipse(g,0,.739,0,2.432,.089,1.163,darkWood);
 bouquet(g,0,.784,0,.91);
 const places=group(g);
 for(let i=0;i<6;i++){
  const a=i*PI/3,p=group(places,.935*Math.cos(a),.786,.425*Math.sin(a),turn-a);
  chair(g,1.49*Math.cos(a),1.052*Math.sin(a),turn-a+PI);
  tube(p,0,.013,0,.268,.023,porcelain);trimRing(p,0,.027,0,.219,.219,champagne);
  box(p,0,.034,0,.073,.012,.151,moss);glassCup(p,.133,0,-.113);
  for(const k of [-1,1])box(p,k*.16,.009,0,.012,.013,.165,polished);
 }
 switcher(g,'Set table','Clear table',on=>places.visible=on,true);
 pot(world,.456,9.63,1.25,red);
}
kitchen();supper();
