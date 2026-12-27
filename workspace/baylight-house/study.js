'use strict';
const screenUnit=focus(item(world,'Studio computer',14.495,.776,8.33,.086,'A 1990s desktop. Switch between a plan sketch and a personal note. Everything stays in this window.',1.096),'Study',.248,.275);
function buildComputer(g){
 let mode=0;
 const displaySurface=paint(640,480,(c,w,h)=>{
  rect(c,'#406b73',0,0,w,h);rect(c,shell,0,0,w,32);type(c,'File      Edit      View      Window',16,23,20);
  rect(c,ink,49,72,554,373);rect(c,shell,44,67,554,373);
  for(let i=0;i<5;i++)rect(c,ink,51,71+5*i,539,1);
  rect(c,shell,181,68,274,26);type(c,mode?'December 1996':'Terrace study   /   02',207,88,21);
  rect(c,mode?paper:'#1c425a',51,101,538,329);
  if(!mode){
   for(let i=0;i<34;i++)rect(c,'#8baabd66',53+i*16,101,1,329);
   for(let i=0;i<21;i++)rect(c,'#8baabd66',51,105+i*16,538,1);
   c.lineWidth=4;c.strokeStyle=shell;c.strokeRect(83,132,462,262);
   for(const x of [106,162,433,488])for(const y of [165,291])c.strokeRect(x,y,42,66);
   oval(c,312,255,85,85,shell);oval(c,312,255,81,81,'#1c425a');type(c,'BAY',288,264,25,shell);
  }else{
   type(c,'For Saturday',82,175,37,teal,500,'Georgia');
   ['Six for supper at seven.','Return the gallery keys.','Check the ferry times.','Bring lemons.'].forEach((s,i)=>type(c,s,86,226+i*42,26,ink,400,'monospace'));
  }
  for(let y=0;y<h;y+=4)rect(c,'#0000001a',0,y,w,1);
 });
 shadow(g,0,0,0,.848,.797);
 round(g,0,.076,0,.41,.147,.408,bone);round(g,0,.305,0,.42,.336,.43,shell);
 round(g,0,.306,.211,.338,.262,.032,black);
 const crt=label(g,0,.305,.229,.304,.228,displaySurface);
 box(g,0,.081,.208,.226,.012,.012,ink);
 const led=ball(g,.162,.069,.209,.012,.011,.008,'#72b433');
 for(let i=0;i<9;i++)box(g,-.128+.006*i,.108,.207,.003,.023,.004,umber);
 const kb=group(g,-.02,0,.373);
 round(kb,0,.013,0,.421,.024,.153,bone);
 for(let j=0;j<6;j++)for(let i=0;i<19;i++){
  if(j===5&&i>=3&&i<=9)continue;
  box(kb,(i-9)*.021,.031,(j-2.5)*.022,.019,.016,.019,j===0||i===18?linen:porcelain);
 }
 box(kb,-.063,.031,.055,.145,.016,.019,porcelain);round(g,.264,.024,.344,.071,.046,.109,shell);
 cable(g,[[.264,.022,.312],[.291,.016,.195],[.26,.016,-.104],[0,.052,-.203]],.003,umber);
 const change=()=>{if(crt.visible){mode=1-mode;displaySurface.redraw()}else return 'Turn the computer on first.'};
 crt.tap=change;
 action(g,()=>mode?'View drawing':'Read note',change);
 switcher(g,'Power on','Power off',on=>{crt.visible=on;led.visible=on},true);
}
function study(){
 const desk=group(world,14.489,0,8.363);
 box(desk,0,.739,0,2.186,.071,1.021,veneer);
 for(const k of [-1,1]){
  box(desk,k*.847,.362,0,.419,.689,.765,darkWood);
  for(let i=0;i<3;i++){
   box(desk,k*.847,.159+i*.211,.394,.393,.188,.03,oak);
   ball(desk,k*.847,.16+i*.211,.441,.048,.048,.037,champagne);
  }
 }
 chair(desk,.046,1.024,PI-.29,hideLeather);
 lamp(desk,-.834,.776,-.171,'Desk lamp','Study');mug(desk,.545,.776,.183);
 const pad=group(desk,.745,.775,-.029,-.219);
 box(pad,0,.021,0,.267,.042,.334,claret);box(pad,.116,.045,0,.023,.005,.331,champagne);
 casework(world,12.312,8.939,turn,'Study shelves','Study',2.241);
 pot(world,16.215,9.85,1.2,teal);buildComputer(screenUnit);
}
study();
