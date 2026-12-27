'use strict';
const grand=focus(item(world,'Grand piano',6.41,0,1.195,.375,'An ebony grand with 88 keys. Lift the lid for a look at the soundboard or pull the bench forward.',4.29),'Music bay',.721,.677);
grand.info.narrow=2.49;grand.info.point.z=.144;
function buildGrand(g){
 const curve=new T.Shape();curve.moveTo(-.735,.53);curve.lineTo(-.735,-.585);
 curve.bezierCurveTo(-.735,-.988,-.425,-1.086,-.075,-.826);
 curve.bezierCurveTo(.277,-.57,.104,-.237,.544,-.169);curve.quadraticCurveTo(.735,-.133,.735,.093);
 curve.lineTo(.735,.53);curve.closePath();
 function shellOf(p,x,y,s,depth,m){
  const geo=new T.ExtrudeGeometry(curve,{depth,bevelSize:.006,bevelThickness:.006,bevelSegments:2}).rotateX(turn);
  mesh(p,geo,x,y,0,s,1,s,m);
 }
 shadow(g,0,.01,-.09,2.406,2.739);
 for(const [x,z] of [[-.647,.612],[.647,.612],[-.491,-.68]]){
  mesh(g,'pot',x,.359,z,.094,.535,.094,ebony);
  tube(g,x,.1,z,.093,.063,champagne);ball(g,x,.052,z,.08,.098,.08,black);
  box(g,x,.61,z,.151,.137,.117,ebony);
 }
 box(g,0,.631,.294,1.47,.074,.89,ebony);
 for(const k of [-1,1])upright(g,.091*k,.307,.026,.511,ebony,.11);
 box(g,0,.122,.317,.258,.065,.064,ebony);
 for(let i=-1;i<=1;i++)round(g,.064*i,.099,.397,.035,.03,.171,champagne);
 shellOf(g,0,.914,1,.30,ebony);shellOf(g,0,.923,.946,.012,champagne);
 shellOf(g,0,.935,.874,.013,oak);
 for(let i=0;i<84;i++){
  const x=-.546+i*.013,z=-.755+1.02*(i/83)**1.8;
  line(g,[x,.95,.435],[x-.028,.95,z],.0028,i%3===0?champagne:polished);
 }
 for(const [x,z] of [[-.55,-.744],[-.24,-.617],[.072,-.205],[.36,.111]])line(g,[x,.971,z],[x+.041,.971,.421],.034,champagne);
 const lid=group(g,-.735,.993,0);
 shellOf(lid,.735,0,1.018,.035,ebony);
 const brace=group(g,-.073,.934,.316);
 line(brace,[0,0,0],[.633,0,0],.014,champagne);
 lid.rotation.z=.613;brace.rotation.z=1.212;
 switcher(g,'Lift lid','Lower lid',on=>{
  move(lid.rotation,'z',on?.613:0);move(brace.rotation,'z',on?1.212:0);
 },true);
 box(g,0,.724,.525,1.455,.162,.059,ebony);
 badge(g,0,.774,.556,.196,.053,'#12171c','#fbe0a6','B A Y L I G H T');
 for(let j=0;j<52;j++){
  const x=(j-25.5)*.024;
  box(g,x,.692,.64,.0231,.047,.154,porcelain);
  if([0,2,3,5,6].includes(j%7)&&j!==51)round(g,x+.012,.727,.598,.0138,.036,.093,ebony);
 }
 for(const k of [-1,1])box(g,.678*k,.71,.621,.109,.124,.208,ebony);
 box(g,0,.658,.737,1.431,.007,.008,champagne);
 const bench=group(g,0,0,1.222);
 legs(bench,.564,.238,.442,ebony,.048);box(bench,0,.412,0,.654,.094,.34,ebony);
 round(bench,0,.473,0,.704,.109,.386,'#362524');
 for(let i=-2;i<=2;i++)for(const z of [-.073,.073])ball(bench,.121*i,.53,z,.022,.007,.022,black);
 swivel(g,bench,'position','z',1.222,.985,'Slide bench in','Slide bench out');
}
buildGrand(grand);
action(grand,'Window view',()=>inspect(objects.find(i=>i.name==='Harbor panorama')));
function benchByGlass(){
 const g=focus(item(world,'Window seat',8.856,0,-.529,-.046,'The evening edition has the boat schedule on the back.',2.836),'Music bay',.449,.728);
 g.info.narrow=2.38;
 shadow(g,0,.001,0,2.849,1.007);legs(g,1.847,.477,.266);
 round(g,0,.265,0,2.062,.194,.651,veneer);
 round(g,0,.394,0,2.079,.158,.682,moss);
 for(const x of [-.842,.842]){
  const bolster=tube(g,x,.553,0,.198,.529,claret);bolster.rotation.x=turn;
  tube(g,x,.553,.268,.107,.011,champagne).rotation.x=turn;
 }
 const journal=group(g,.128,.492,.056,-.19);
 const fold=group(journal);
 box(fold,0,0,0,.529,.014,.376,paper);
 for(const k of [1,-1]){
  const page=paint(490,346,(c,w,h)=>{
   rect(c,'#e2d6bc',0,0,w,h);rect(c,ink,16,14,458,4);rect(c,ink,16,62,458,2);
   type(c,k>0?'The Baylight Post':'Evening crossings',23,52,36,ink,700,'Georgia');
   if(k>0){
    rect(c,'#446971',18,78,212,147);
    path2(c,[[19,205],[109,109],[173,185],[192,153],[228,205]],'#a9bbb0');
    oval(c,177,114,19,19,'#e5cb89');
   }
   for(let i=0;i<4;i++)for(let j=0;j<29;j++){
    if(k>0&&i<2&&j<19)continue;
    rect(c,'#534534',18+i*114,82+j*8,random()*18+86,3);
   }
   grain(c,w,h,17);
  },{lit:true});
  const pg=tile(fold,0,k*.008,0,.518,.365,page);if(k<0)pg.rotation.z=PI;
 }
 switcher(g,'Turn paper','Front page',on=>{fold.rotation.z=on?PI:0});
}
benchByGlass();
function musicLight(){
 const g=focus(item(world,'Music lamp',5.062,0,.539,0,'A brass reading light tucked beside the piano.',3.44),'Music bay',.946,.347);
 g.info.narrow=1.51;
 tube(g,0,.031,0,.398,.061,verde);tube(g,0,.061,0,.274,.037,champagne);
 cable(g,[[0,.053,0],[0,.78,0],[.02,1.591,0],[.318,1.718,0],[.502,1.574,0]],.017,champagne);
 const dome=group(g,.502,1.573,0);
 surfaceOfRevolution(dome,[[0,.018],[.078,0],[.149,-.039],[.196,-.137],[.205,-.179],[.196,-.182],[.145,-.06],[0,-.017]],teal);
 trimRing(dome,0,-.18,0,.381,.381,champagne);
 const bulb=ball(dome,0,-.158,0,.124,.132,.124,glow);
 const lit=lampLight(dome,0,-.272,.06,1.85,3.62);
 switcher(g,'Turn on','Turn off',on=>{lit.lit=on;lit.update();bulb.tint.set(on?'#ffffff':'#646261')},true);
}
musicLight();
