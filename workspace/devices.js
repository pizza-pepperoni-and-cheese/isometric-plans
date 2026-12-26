'use strict';
const stations=[];
function computer(p,x,z,person,scale=1){
 const screen=item(p,person+' · Computer',x,0,z,0,'Local desktop with sample mail, a spreadsheet and a memo pad.',1.14);
 screen.scale.setScalar(scale);screen.info.point.y=.26;screen.info.aim=true;
 const state={app:person==='Mira'?0:stations.length%3,note:'Check the ridge route before printing.',power:true};
 const apps=['Inbox','Orders','Memo'];
 const pixels=paint(960,720,(c,w,h)=>{
  if(!state.power){rect(c,'#122028',0,0,w,h);return}
  rect(c,gradient(c,800,h,['#673e54','#b95230','#eda349']),0,0,w,h);
  rect(c,'#372c2b',0,0,w,43);type(c,'Applications      Places      System',18,29,21,'white');
  type(c,'Mon  9:25 AM',790,29,21,'white');
  for(let i=0;i<3;i++){
   const y=99+i*135;
   rect(c,'#d69344',36,y,40,14);rect(c,'#f3bc64',34,y+9,69,50);
   type(c,apps[i],32,y+88,19,'#fff');
  }
  rect(c,'#522e2d66',148,95,770,561);
  rect(c,'#f1ede3',141,86,768,558);rect(c,'#4a3c39',141,86,768,45);
  type(c,apps[state.app]+'    /    '+person,161,117,22,'white');
  type(c,'−    □    ×',806,117,21,'#ffcba2');
  type(c,'File       Edit       View       Tools       Help',164,164,19);
  rect(c,'white',161,182,729,429);
  if(state.app===0){
   type(c,'Inbox',186,233,32);type(c,'3 messages',710,229,22,'#a45230');
   ['Order confirmation','Delivery schedule','Team meeting'].forEach((subject,i)=>{
    const y=260+i*109;rect(c,i?'#f4f4ee':'#f8e1ce',175,y,700,96);
    type(c,subject,195,y+35,24);
    type(c,['Please check the quantity in Orders.','Freight pickup at 3 pm today.','Conference room at 10. Bring your notes.'][i],195,y+70,23,'#3c4e5b',500);
   });
  }else if(state.app===1){
   type(c,'Open orders',188,240,32);
   ['Product|Cases|Delivery','Trail maps|24|Monday','Road atlases|12|Thursday','Chart rolls|8|Friday','Total|44|'].forEach((r,i)=>{
    rect(c,i%2?'#fff':'#dee9e5',181,270+i*62,685,62);
    r.split('|').forEach((s,j)=>type(c,s,[197,515,680][j],310+i*62,23));
   });
  }else{
   type(c,'Desk memo',190,245,32);const text=state.note;
   for(let i=0;i<7;i++){
    type(c,text.slice(24*i,24*i+24),191,301+i*43,23,ink,400,'monospace');
    rect(c,'#ced5d7',190,313+i*43,663,1);
   }
  }
  rect(c,'#443733',0,676,w,44);type(c,'◉    '+apps[state.app]+'     |     Alder Maps',19,706,21,'#fff');
 },{density:stations.length?1:1.5});
 const primary=stations.length===0;
 shadow(screen,0,.004,0,.53,.36);
 if(primary){
  const chassis=group(screen,0,.006,0);
  round(chassis,0,.037,0,.355,.07,.24,'#26262a');
  round(chassis,0,.038,.121,.345,.062,.007,'#333437');
  for(let i=0;i<13;i++)box(chassis,-.156+.006*i,.038,.125,.003,.042,.002,'#111114');
  round(chassis,.067,.046,.126,.147,.021,.006,'#19191b');
  box(chassis,.062,.05,.129,.123,.002,.002,'#08090a');
  box(chassis,.124,.041,.13,.013,.004,.003,'#717476');
  for(let i=0;i<2;i++)box(chassis,.011+i*.019,.02,.127,.012,.005,.002,'#141416');
  round(chassis,-.043,.037,.128,.021,.021,.007,silver);
  ball(chassis,-.043,.037,.132,.004,.004,.002,'#8ad895');
  round(screen,0,.086,-.02,.215,.018,.144,'#36373a');
 }else round(screen,0,.019,0,.246,.033,.172,ink);
 round(screen,0,primary?.164:.14,-.046,.071,primary?.151:.248,.059,charcoal);
 round(screen,0,.26,-.023,.414,.333,.053,primary?'#94928c':'#272729');
 round(screen,0,.265,.004,.389,.294,.006,'#151517');
 round(screen,0,.258,-.062,.327,.254,.077,ink);
 for(let i=0;i<16;i++)box(screen,-.14+i*.018,.323,-.102,.008,.071,.002,black);
 label(screen,0,.265,.008,.377,.282,pixels);
 ball(screen,.166,.108,.006,.006,.004,.003,'#5cd7af');
 box(screen,0,.108,.005,.032,.006,.002,'#363737');
 for(let k=0;k<5;k++)round(screen,.074+k*.015,.108,.005,.01,.004,.003,'#414244');
 cable(screen,[[0,.183,-.068],[.054,.011,-.122],[.162,.009,-.098],[.248,.003,-.123]],.003,black);
 function openApp(app){state.power=true;state.app=app;pixels.redraw();return apps[app]+' open on '+person+'’s computer.'}
 screen.info.device={state,openApp};
 for(const [i,name] of apps.entries())action(screen,name,()=>openApp(i));
 action(screen,'Edit memo',()=>{openApp(2);editMemo(screen.info.device)});
 action(screen,()=>state.power?'Power off':'Power on',()=>{state.power=!state.power;pixels.redraw();return state.power?'Display awake.':'Screen asleep.'});
 const kb=item(p,person+' · Keyboard',x,.009,z+.275,0,'Type a memo for this workstation. It lasts until the page reloads.',.68);
 kb.scale.setScalar(scale);kb.info.aim=true;kb.info.point.y=.023;kb.info.tilt=1.055;
 keyboardKeys(kb);
 action(kb,'Type a memo',()=>{inspect(screen.info);openApp(2);editMemo(screen.info.device)});
 const mouse=item(p,person+' · Mouse',x+.307*scale,.003,z+.251,0,'Click to cycle the applications on this computer.',.52);
 mouse.info.aim=true;mouse.info.point.y=.035;
 round(mouse,0,0,0,.153,.004,.186,'#334454');
 ball(mouse,0,.014,.002,.064,.025,.104,'#24262a');
 ball(mouse,0,.021,.003,.062,.031,.102,'#c2bfb8');
 cable(mouse,[[0,.022,-.048],[0,.033,-.03],[0,.036,-.004]],.0008,ink);
 ball(mouse,0,.034,-.018,.007,.009,.019,'#27292c');
 cable(mouse,[[0,.016,-.05],[.008,.008,-.116],[-.06,.002,-.198],[-.09,.004,-.28]],.0025,black);
 action(mouse,'Next app',()=>{inspect(screen.info);return openApp((state.app+1)%3)});
 stations.push(screen);return screen;
}
function telephone(p,x,z,person,yaw=.16){
 const phone=item(p,person+' · Phone',x,0,z,yaw,'Internal phone simulator. Try a three-digit extension. No outside connection.',.87);
 phone.info.aim=true;phone.info.point.set(person==='Reception'?.014:0,.079,0);
 phone.info.span=person==='Reception'?.574:.49;
 const extension=person==='Reception'?'100':'INT';
 let digits='',message='READY';
 const display=paint(520,166,(c,w,h)=>{
  rect(c,gradient(c,0,h,['#9ca880','#d7d6ac']),0,0,w,h);
  type(c,message,22,61,48,'#35442a',700,'monospace');
  type(c,digits||'09:25',20,138,64,'#35442a',600,'monospace');
  type(c,'EXT',403,54,30,'#36412f',700,'monospace');
  type(c,extension,400,123,39,'#36412f',500,'monospace');
 });
 const base=group(phone,0,.053,0);base.rotation.x=.27;
 shadow(phone,0,0,0,.36,.294);
 round(base,0,0,0,.232,.056,.204,'#25272a');
 round(base,.022,.026,0,.162,.012,.193,'#131519');
 round(base,.022,.031,0,.159,.007,.19,'#aaa9a3');
 round(base,.016,.034,-.059,.122,.007,.049,'#343433');
 tile(base,.016,.038,-.059,.112,.039,display);
 for(let j=0;j<4;j++)round(base,-.026+.028*j,.036,-.024,.022,.006,.009,'#48494b');
 for(let j=0;j<4;j++)for(let i=0;i<3;i++){
  const x=-.018+i*.03,z=-.00225+j*.0235;
  round(base,x,.035,z,.027,.002,.021,'#6b6a65');
  round(base,x,.039,z,.025,.01,.019,'#24262a');
 }
 for(let j=0;j<6;j++){
  const z=-.013+j*.017;
  round(base,.079,.037,z,.024,.008,.012,j===5?'#b43d29':'#414347');
  if(j!==5) box(base,.078,.0412,z,.009,.0006,.0011,paper);
 }
 const handset=group(base,-.081,.044,0);
 for(const end of [-1,1]){
  round(base,-.081,.029,end*.074,.059,.017,.052,'#18191c');
  ball(handset,0,.005,end*.074,.058,.043,.057,'#1c1c20');
  round(handset,0,.016,end*.074,.055,.027,.057,'#24262a');
  round(handset,0,.006,end*.074,.057,.002,.054,'#101115');
 }
 round(handset,0,.02,0,.041,.026,.171,'#24262a');
 round(handset,0,.013,0,.042,.002,.139,'#151517');
 for(let j=0;j<6;j++)box(handset,0,.033,.017+j*.003,.022,.001,.0009,'#17181b');
 const clear=tile(base,.079,.0415,.072,.021,.012,legendsForEnd);
 clear.tap=()=>{statusText(phone.info.dial('End'));invalidate(true)};
 const coil=[];
 for(let i=0;i<140;i++){const a=i*PI/5;coil.push(V(-.094+.007*Math.cos(a)-.068*Math.sin(i/139*PI),.014+.006*Math.sin(a)+.054*(1-i/139),.104-.184*i/139))}
 mesh(phone,new T.TubeGeometry(new T.CatmullRomCurve3(coil),160,.002,5,false),0,0,0,1,1,1,black);
 const wire=group(base,-.083,.034,.094);
 line(wire,[0,0,0],[0,.026,0],.004,black);
 phone.info.dial=k=>{
  if(k==='Call'||k==='End')move(wire.scale,'y',k==='Call'?4:1);
  if(k==='End'){digits='';message='READY';move(handset.position,'y',.044)}
  else if(k==='Call'){message=({'100':'RECEPTION','210':'SALES','310':'ACCOUNTING'})[digits]||'NO ROUTE';move(handset.position,'y',.123)}
  else {if(digits.length>=3||message!=='DIAL')digits='';digits+=k;message='DIAL'}
  display.redraw();return message==='READY'?'Ready':message==='DIAL'?digits:message==='NO ROUTE'?'Unknown extension':message+' · No answer';
 };
 action(phone,'Dial pad',()=>dialPad(phone.info));action(phone,'Hang up',()=>phone.info.dial('End'));
 return phone;
}
function deskLamp(p,x,z){
 const lamp=item(p,'Task lamp',x,0,z,0,'Articulated lamp with a weighted metal base.',1.35);
 lamp.info.aim=true;lamp.info.point.set(.033,.19,0);lamp.info.span=.86;
 const steel=new T.MeshStandardMaterial({color:'#323230',roughness:.34,metalness:.43});
 surfaceOfRevolution(lamp,[[0,0],[.072,0],[.074,.005],[.073,.013],[.065,.021],
  [.031,.025],[.016,.028],[.012,.042],[0,.042]],steel);
 const rocker=round(lamp,.035,.024,.032,.017,.008,.028,'#151619');
 rocker.rotation.x=.17;
 for(const s of [-1,1]){
  const z=s*.009;
  line(lamp,[0,.023,z],[-.052,.252,z],.009,steel);
  line(lamp,[-.052,.25,z],[.096,.35,z],.008,polished);
  ball(lamp,-.052,.25,s*.016,.017,.017,.006,polished);
 }
 cable(lamp,[[.064,.008,-.024],[.108,.003,-.065],[.051,.002,-.105],[-.045,.002,-.143]],.0025,black);
 cable(lamp,[[0,.02,0],[-.052,.252,0],[.096,.35,0]],.003,'#1a1a1a');
 ball(lamp,-.052,.25,0,.029,.029,.029,steel);
 const shadeHolder=group(lamp,.117,.309,0);shadeHolder.rotation.z=.39;
 surfaceOfRevolution(shadeHolder,[[.061,-.044],[.064,-.044],[.064,-.04],[.061,-.038],
  [.045,.015],[.033,.029],[.018,.034],[.018,.053],[0,.053]],steel);
 const liner=new T.MeshStandardMaterial({color:0xece3c7,roughness:.38,side:T.DoubleSide});
 surfaceOfRevolution(shadeHolder,[[.06,-.043],[.043,.012],[.024,.026],[0,.027]],liner);
 const glow=new T.MeshStandardMaterial({color:0xffeccd,emissive:0xffdfad});
 ball(shadeHolder,0,-.022,0,.054,.057,.054,glow);
 const light=new T.PointLight(0xffd18e,.133,.69);
 scene.add(light);light.position.copy(shadeHolder.localToWorld(V(0,-.074,0)));
 shadow(lamp,0,.002,0,.197,.199);
 function toggle(){
  rocker.rotation.x*=-1;
  light.visible=!light.visible;glow.emissiveIntensity=Number(light.visible);return light.visible?'Warm light on.':'Light off.';
 }
 action(lamp,()=>light.visible?'Switch off':'Switch on',toggle);
 rocker.tap=()=>{statusText(toggle());display();invalidate(true)};
}
