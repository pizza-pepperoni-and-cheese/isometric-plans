'use strict';
function copier(x,z,yaw=0){
 const g=item(world,'Copy machine',x,0,z,yaw,'Run one sample copy, then take it from the side tray.',2.35);
 g.info.point.y=.73;g.info.aim=true;
 shadow(g,0,0,0,1.1,1.13);round(g,0,.446,0,.599,.853,.601,'#b5c3c1');
 for(let i=0;i<3;i++){
  round(g,0,.164+i*.179,.308,.576,.171,.032,shell);round(g,0,.178+i*.179,.327,.185,.029,.021,ink);
 }
 box(g,0,.754,.305,.559,.143,.067,ink);box(g,0,.817,.319,.22,.068,.042,'#54a1b2');
 round(g,0,.884,0,.629,.069,.593,trim);round(g,0,.956,0,.606,.114,.575,shell);
 round(g,0,1.04,0,.465,.062,.42,'#93a6a7');
 box(g,-.412,.719,0,.254,.022,.301,ink);
 const sheet=tile(g,-.17,.735,0,.201,.252,forms);sheet.visible=false;
 action(g,'Copy page',()=>{if(sheet.visible)return 'Take the sheet first.';sheet.visible=true;sheet.position.x=-.18;move(sheet.position,'x',-.427);return 'One copy printed.'});
 action(g,'Take copy',()=>{if(!sheet.visible)return 'Tray is empty.';sheet.visible=false;return 'Collected one sheet.'});
}
function basin(x,z,angle,y=.912){
 const g=item(world,'Sink and faucet',x,y,z,angle,'Turn the faucet on or off.',1.72);
 round(g,0,0,0,.512,.016,.368,silver);round(g,0,.011,0,.424,.012,.284,'#576d72');
 tube(g,0,.023,0,.044,.006,black);
 cable(g,[[0,0,-.154],[0,.202,-.15],[0,.248,-.086],[0,.196,.003]],.014,silver);
 for(let s of [-1,1])line(g,[s*.11,0,-.15],[s*.11,.061,-.128],.03,silver);
 const jet=tube(g,0,.105,0,.014,.172,'#b7e8ff');jet.visible=false;
 action(g,()=>jet.visible?'Turn off':'Run water',()=>{jet.visible=!jet.visible;return jet.visible?'Water running.':'Faucet closed.'});
}
function kitchen(){
 const {x:cx,z:cz}=pantry;
 const g=item(world,'Kitchen counter',cx,0,cz,0,'Laminate counter with lower storage and wall cupboards.',4.25);
 g.info.point.set(-.27,.71,.332);g.info.aim=true;
 box(g,0,.449,0,3.013,.891,.572,'#afad94');box(g,0,.88,0,3.043,.061,.648,'#535b55');
 const upper=group(g);cuts.push({upper,axis:'z',x:cx,z:0,w:3});
 for(let i=0;i<6;i++){
  let x=-1.252+i*.5;
  box(g,x,.457,.302,.491,.765,.031,shell);box(g,x+.156,.718,.326,.126,.019,.029,trim);
  box(upper,x,1.823,-.135,.49,.754,.336,shell);box(upper,x+.16,1.573,.044,.023,.113,.024,silver);
 }
 basin(cx,cz+.04,0);mug(g,-.57,.912,.106);mug(g,.44,.912,-.047,'#c47532');
 const oven=item(g,'Microwave',1,.913,0,0,'A short, simulated heating cycle.',1.25);
 oven.info.point.y=.155;oven.info.aim=true;
 round(oven,0,.159,0,.51,.308,.392,shell);round(oven,-.046,.162,.201,.37,.219,.016,black);
 let running=false;
 const light=box(oven,-.046,.16,.213,.31,.166,.009,'#f3a94b');light.visible=false;
 box(oven,.188,.23,.199,.069,.037,.012,'#384540');
 action(oven,'Heat 5 sec',()=>{if(running)return 'Heating.';running=light.visible=true;
  setTimeout(()=>{running=light.visible=false;invalidate(true);if(active===oven.info)statusText('Finished.')},5000);return 'Heating for five seconds.'});
 const fridge=item(world,'Refrigerator',cx+2.026,0,cz+.025,0,'Open the refrigerator and check the lunch shelves.',3.01);
 fridge.info.point.y=1;fridge.info.aim=true;
 round(fridge,0,.932,0,.845,1.86,.664,shell);box(fridge,0,.72,.336,.754,1.264,.017,'#c1d5d3');
 for(let i=0;i<4;i++){
  box(fridge,0,.163+.31*i,.372,.752,.025,.11,paper);
  for(let j=0;j<3;j++)tube(fridge,-.213+.163*j,.271+.31*i,.377,.094,.185,pick(accents));
 }
 const leaf=group(fridge,.422,0,.441);
 round(leaf,-.423,.725,0,.842,1.316,.075,'#f8f7ea');round(fridge,0,1.61,.424,.846,.426,.115,'#f8f7ea');
 box(leaf,-.749,1,.066,.03,.375,.052,silver);label(leaf,-.413,1.063,.041,.216,.248,forms);
 for(let i=0;i<5;i++)ball(leaf,-.5+random()*.374,1.05+random()*.218,.049,.035,.035,.018,pick(accents));
 swivel(fridge,leaf,'rotation','y',0,1.32);
 const coffee=item(g,'Coffee maker',-1,.91,0,0,'Brew a pot of coffee for the break room.',1.08);
 coffee.info.point.y=.178;coffee.info.aim=true;coffee.info.tilt=.34;
 round(coffee,0,.178,-.099,.258,.346,.144,ink);round(coffee,0,.308,0,.26,.103,.322,charcoal);
 round(coffee,0,.022,0,.251,.047,.325,black);ball(coffee,0,.134,.054,.182,.162,.186,glass);
 const pot=ball(coffee,0,.114,.054,.16,.112,.169,'#4f2e20');pot.visible=false;
 action(coffee,()=>pot.visible?'Empty pot':'Brew pot',()=>{pot.visible=!pot.visible;return pot.visible?'Coffee is ready.':'Pot emptied.'});
 for(const x of washrooms){
  const wash=item(world,'Washroom vanity',x,0,.42,0,'Three basins with individually controlled taps.',3.5);
  wash.info.aim=true;wash.info.point.y=1;
  const mirror=group(wash,0,1.57,-.316);
  box(mirror,0,0,0,2.08,.84,.041,trim);
  box(mirror,0,0,.024,2.033,.794,.018,'#abc2c4');
  cuts.push({upper:mirror,x,z:0,axis:'z',w:2.08});
  box(wash,0,.46,0,2.063,.882,.526,'#8c9792');box(wash,0,.885,0,2.086,.05,.61,paper);
  for(let dx of [-.69,0,.69])basin(x+dx,.46,0);
  const stall=item(world,'Washroom stall',x+.832,0,3.446,-turn,'Privacy screen and hinged door.',3.4);
  stall.info.point.y=.8;stall.info.aim=true;
  const partition=group(stall);
  box(partition,.868,1.022,0,.046,1.81,1.123,'#678685');
  box(partition,-.868,1.022,0,.046,1.81,1.123,'#678685');
  const hinge=group(partition,-.822,1.022,.551);
  box(hinge,.449,0,0,.896,1.81,.046,'#648082');
  box(hinge,.808,0,.044,.047,.176,.052,silver);
  box(partition,.477,1.022,.551,.781,1.81,.046,'#678685');
  swivel(stall,hinge,'rotation','y',0,-1.34);
  round(stall,.039,.437,-.389,.409,.71,.179,shell);
  ball(stall,.039,.231,-.061,.41,.418,.52,shell);
  round(stall,.039,.426,-.061,.419,.061,.513,paper);
 }
}
