'use strict';
function signStand(p){
 p.info.aim=true;p.info.tilt=.39;p.info.span=.77;p.info.point.y=.063;
 round(p,0,.006,0,.411,.013,.061,'#352e2a');
 const holder=group(p,0,.057,0);
 holder.rotation.x=-.128;
 round(holder,0,0,0,.402,.096,.011,polished);
 box(holder,0,0,-.006,.394,.087,.003,'#e3dfcf');
 box(holder,0,.04,-.008,.394,.003,.002,champagne);
 label(holder,0,0,.006,.39,.082,sign('RECEPTION','#f2efdf','#211f20'));
 for(const x of [-.18,.18])ball(holder,x,-.003,-.008,.009,.009,.003,polished);
}
function reminderArt(bg,title,sub){
 return paint(360,295,(c,w,h)=>{
  rect(c,bg,0,0,w,h);rect(c,'#35273816',0,0,w,49);
  c.translate(24,121);c.rotate(-.055);
  c.font='italic 54px Georgia';c.fillStyle='#243e56';c.fillText(title,0,0);
  c.font='italic 43px Georgia';c.fillText(sub,14,78);
  c.strokeStyle='#794b4b';c.lineWidth=3;c.beginPath();
  c.moveTo(8,93);c.quadraticCurveTo(125,84,240,94);c.stroke();
 },{lit:true});
}
function dressCounter(place){
 const notes=[
  [.105,.84,reminderArt('#ffd38a','Pickup','before 3')],
  [.255,.872,landscape],
  [.421,.83,reminderArt('#faafb2','Call sales','ext. 210')],
  [.54,.862,reminderArt('#fff1aa','New order','44 cases')],
  [1.018,.85,reminderArt('#ffdc7a','Reminder','Team 10')],
  [1.142,.835,skyline],[1.29,.865,landscape],
  [1.437,.842,reminderArt('#efb1ad','Bring files','Friday')]
 ];
 notes.forEach(([a,y,art],i)=>{
  const paperPin=place(1.577,y,a);paperPin.rotation.z=Math.sin(i*2.35)*.134;
  const photo=art===landscape||art===skyline;
  const w=photo?.166:.126,h=photo?.132:.104;
  box(paperPin,0,0,0,w,h,.002,'#eae6d9');
  label(paperPin,0,photo?.006:0,.0016,photo?w-.012:w,photo?h-.025:h,art);
  line(paperPin,[0,h*.423,-.021],[0,h*.423,.006],.003,polished);
  ball(paperPin,0,h*.423,.006,.012,.012,.011,i%2?'#c9b69c':'#aa5031');
 });
 const rack=place(1.738,1.09,1.436);
 round(rack,0,.01,0,.293,.019,.147,'#43413a');
 for(let j=0;j<3;j++){
  const z=-.051+j*.048;
  for(let n=0;n<6;n++){
   const x=n%2?.125:-.125;
   if(n<2)line(rack,[x,.016,z],[x,.119,z],.0045,champagne);
   else{
    const h=.106-(n-2)*.012;
    line(rack,[-.125,h,z],[.125,h,z],.0028,champagne);
   }
  }
  const file=group(rack,0,.009,z+.011);
  file.rotation.x=-.055;
  const h=.178-.02*j,col=['#c79658','#c3b780','#b07447'][j];
  box(file,0,h/2,0,.229,h,.008,col);
  round(file,(j-1)*.071,h+.001,0,.069,.022,.005,col);
  box(file,0,h/2-.004,.008,.218,h-.009,.008,paper);
  label(file,0,h/2-.004,.013,.19,h-.012,forms);
 }
}
