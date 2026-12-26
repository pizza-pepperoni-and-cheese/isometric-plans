'use strict';
function atlasArt(route){
 return paint(1200,720,(c,w,h)=>{
  rect(c,'#faf1d9',0,0,w,h);
  c.save();c.beginPath();c.rect(20,20,w-40,h-40);c.clip();
  rect(c,'#e4e4bb',20,20,w-40,h-40);
  function path(points,color,width){
   c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
   c.lineJoin='round';c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  for(const [x,y,rx,ry] of [[110,155,260,202],[418,563,245,138],[885,93,193,151],[1160,519,242,251]]){
   for(let j=16;j>=1;j--){
    const ring=[];
    for(let k=0;k<=120;k++){
     const a=2*PI*k/120;
     const r=j/14*(1+.09*Math.sin(3*a+x)+.042*Math.sin(9*a+j*.11)+.025*Math.cos(a*14));
     ring.push([x+rx*Math.cos(a)*r,y+ry*Math.sin(a)*r]);
    }
    path(ring,'#788354',j%4===0?2:1);
    if(j%4===0){c.fillStyle='#63926047';c.fill()}
   }
  }
  c.beginPath();c.moveTo(512,0);
  c.bezierCurveTo(685,236,384,224,601,376);
  c.bezierCurveTo(815,530,598,592,530,h);
  c.lineTo(913,h);c.bezierCurveTo(636,561,1000,403,743,348);
  c.bezierCurveTo(491,287,772,140,546,0);
  c.fillStyle='#69acb2';c.fill();c.lineWidth=5;c.strokeStyle='#34757d';c.stroke();
  for(let i=0;i<12;i++){
   path([[100+i*100,20],[100+i*100,700]],'#34443b30',1.5);
   if(i<7)path([[20,100+i*100],[1180,100+i*100]],'#34443b30',1.5);
  }
  const routes=[
   [[118,435],[234,378],[328,367],[386,275],[451,209],[535,190],[645,190],[704,152],[789,177],[887,260],[1023,284]],
   [[118,435],[216,454],[320,421],[460,430],[533,496],[630,505],[779,505],[886,470],[922,367],[1023,284]]
  ];
  routes.forEach((line,i)=>{
   path(line,'#fff7db',17);
   path(line,route.index===i?'#c64023':'#84745e',route.index===i?9:4);
  });
  for(const [x,y,name] of [[118,435,'Alder'],[451,209,'North Pass'],[886,470,'Quay'],[1023,284,'Beacon']]){
   c.beginPath();c.arc(x,y,11,0,2*PI);c.fillStyle='#173c39';c.fill();
   type(c,name,x-28,y-22,27,'#173c39',700,'Georgia');
  }
  rect(c,'#123f40',20,20,400,92);
  type(c,'ALDER   /   FIELD ATLAS',46,56,25,'#eed6a2',600,'monospace');
  type(c,route.index?'02    Harbor road':'01    Ridge road',46,94,30,'#fffcf2',600,'Georgia');
  c.translate(1096,106);c.lineWidth=2;c.strokeStyle='#173c39';
  c.beginPath();c.arc(0,0,51,0,2*PI);c.stroke();
  for(let i=0;i<4;i++){
   c.beginPath();c.moveTo(0,-58);c.lineTo(-10,0);c.lineTo(10,0);
   c.fillStyle=i===0?'#b54528':'#173c39';c.fill();c.rotate(turn);
  }
  c.restore();
  c.strokeStyle='#173c39';c.lineWidth=3;c.strokeRect(18,18,w-36,h-36);
 });
}
function mapTable(){
 const g=item(world,'Map table',studioX,0,islandZ,turn,'Compare two proofs of the new field atlas. Choose a route to highlight it in red.',3.35);
 g.info.point.y=.91;g.info.aim=true;g.info.tilt=1.28;g.info.narrow=2.85;
 const route={index:0},print=atlasArt(route);
 shadow(g,0,.007,0,3.16,2.45);
 round(g,0,.128,0,1.92,.22,.99,ink);
 round(g,0,.52,0,2.16,.655,1.15,oak);
 for(const side of [-1,1])for(let row=0;row<5;row++){
  const z=side*.59,y=.281+row*.12;
  round(g,0,y,z,2.1,.107,.042,darkWood);
  for(const x of [-.63,.63])round(g,x,y,z+side*.043,.213,.027,.058,champagne);
 }
 round(g,0,.853,0,2.48,.103,1.51,darkWood);
 round(g,0,.911,0,2.395,.031,1.451,champagne);
 const proof=tile(g,0,.93,0,2.32,1.392,print);
 function select(i){
  route.index=i;print.redraw();
  return i?'Harbor road via the quay.':'Ridge road via North Pass.';
 }
 action(g,'Ridge road',()=>select(0));action(g,'Harbor road',()=>select(1));
 proof.tap=()=>{statusText(select(1-route.index));invalidate()};
 return g.info;
}
function meetingRoom(){
 const g=item(world,'Conference table',3.03,0,8.65,0,'Ten places for reviewing the next atlas. Open the proof to compare routes.',5.65);
 g.info.point.y=.78;
 shadow(g,0,.007,0,4.6,2.2);
 for(const x of [-1,1])round(g,x,.37,0,.29,.74,1.04,darkWood);
 round(g,0,.714,0,3.57,.087,1.38,darkWood);
 round(g,0,.766,0,3.53,.021,1.35,oak);
 tile(g,0,.78,0,.88,.528,atlasArt({index:1}));
 action(g,'Visit map table',()=>inspect(atlasTable));
 for(const side of [-1,1]){
  for(const x of [-1.23,-.41,.41,1.23]){
   chair(3.03+x,8.65+side*.979,side===1?0:PI,true,'#3b5d5b');
   const setting=group(g,x,.78,side*.474,side===1?0:PI);
   round(setting,0,.007,0,.244,.012,.24,paper);
   box(setting,-.091,.016,0,.012,.008,.229,'#a05a36');
   tube(setting,.21,.059,-.082,.08,.118,glass);
  }
  chair(3.03+side*2.13,8.65,turn*side,true,'#3b5d5b');
  mug(g,side*1.38,.779,.035,'#f3e9d4');
 }
}
