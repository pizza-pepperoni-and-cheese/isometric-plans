'use strict';
floors();
walls();
const receptionDesk=reception();
const atlasTable=mapTable();
for(const [x,z,a,n,w,d] of workstations){
 const deskGroup=desk(x,z,a,n,w,d);
 const pc=stations.at(-1);
 action(deskGroup,'Computer',()=>inspect(pc.info));
 chair(x+Math.sin(a)*.71,z+Math.cos(a)*.71,a,false,pick([fabric,'#3c474c','#515965','#58515b']));
}
for(const [x,z,a,,color] of teamBays){
 const g=item(world,'Fabric divider',x,0,z,a,'Acoustic screens with an oak cap and a pin rail for the team.',4.2);
 g.info.point.y=.94;
 function panel(x,z,width,angle){
  const part=group(g,x,0,z,angle);
  round(part,0,.798,0,width,.88,.058,color);
  box(part,0,1.253,0,width,.033,.071,oak);
  for(const edge of [-1,1])box(part,edge*(width/2-.021),.642,0,.041,1.24,.066,trim);
 }
 panel(0,0,3.47,0);
 for(const end of [-1,0,1])for(const side of [-1,1])panel(end*1.74,side*.49,.9,turn);
}
function board(x,y,z,w,h,yaw,texture,title){
 const g=item(world,title,x,y,z,yaw,'Wall display. Select for a closer look.',w*1.62);
 g.info.aim=true;round(g,0,0,0,w,h,.046,oak);box(g,0,0,.024,w-.053,h-.053,.014,paper);
 label(g,0,0,.034,w-.12,h-.12,texture);
 const axis=Math.abs(Math.sin(yaw))>.5?'x':'z';
 cuts.push({upper:g,axis,x,z,w});
}
board(studioX,1.45,.111,1.81,1.16,0,atlasArt({index:1}),'Harbor survey');
board(.102,1.45,8.65,1.82,1.14,turn,atlasArt({index:0}),'Framed route map');
board(6.508,1.56,1.26,1.2,.78,turn,landscape,'Mountain print');
board(19.892,1.52,2.22,2.22,1.28,-turn,chart,'Quarterly sales board');
board(22.81,1.59,11.21,1.69,.986,0,landscape,'Harbor print');
board(6.292,1.5,1.27,1.58,.91,-turn,landscape,'Café print');
board(19.89,1.63,13.95,1.56,.89,-turn,chart,'Dispatch board');
board(3.11,1.45,11.206,1.75,.95,0,chart,'Accounts board');
meetingRoom();
for(const [x,z,size] of [
 [.67,.79,1.05],[5.71,3.31,.85],[.72,5.62,.78],[.56,6.76,.88],[.58,10.54,1.09],
 [6.97,.56,.83],[10.04,.6,.77],[16.35,.59,.91],[19.41,.59,.82],
 [11.14,3.45,.96],[15.26,3.45,.88],[studioX,6.49,.92],[studioX,10.31,.94],
 [6.95,6.43,.77],[19.4,10.81,.85],[25.45,5.24,.86],[25.43,6.55,.73],
 [25.42,10.55,.85],[5.83,14.98,.8],[.61,14.96,.96],[.59,11.71,.84],
 [6.99,15.01,.65],[9.61,15.03,.68],[16.77,15.02,.69],[19.46,15.05,.78],
 [10.09,16.1,.67],[16.28,17.55,.55]
])plant(x,z,size);
couch(7.14,13.48,1.89,turn);
couch(8.78,14.86,1.21,PI);
papers(table(8.44,13.39,.77,.56),0,0,0,5);
for(const x of [8.55,17.86]){
 for(const side of [-1,1])chair(x+side*.48,3.16,-side*.15,true,linen);
 mug(table(x,3.31,.35),0,0,0);
}
for(const [x,z,w,d,yaw,tall] of [
 [8.52,.31,1.92,.408,0],[17.88,.31,1.93,.408,0],[13.2,.31,2.63,.422,0],
 [10.92,1.88,1.28,.4,turn],[15.48,1.88,1.28,.4,-turn],
 [3.86,11.44,2.08,.43,0],[1.67,11.45,1.46,.43,0],[5.95,13.86,1.58,.45,-turn,true],
 [25.62,8.45,2.98,.469,-turn],[23.24,6.34,2.84,.434,0],
 [21.04,10.7,1.43,.44,PI],[23.59,10.74,2.52,.44,PI],
 [25.61,12.22,1.89,.488,-turn,true],[25.61,14.37,2.17,.488,-turn,true],
 [24.13,11.46,2.12,.46,0,true],[21.25,15.22,2.13,.456,PI],[23.85,15.22,2.52,.456,PI],
 [19.64,13.92,1.56,.451,-turn],[17.99,15.23,1.59,.442,PI],
 [2.85,10.74,2.63,.45,PI],[5.85,2,1.33,.41,-turn]
]){
 const unit=storage(x,z,w,d,yaw,tall);
 if(!tall)files(unit,-w*.21,.711,0,5);
}
copier(18.14,14.202,PI);
copier(21.91,11.593);
const bench=table(23.29,13.35,2.12,.998,oak);
papers(bench,-.74,0,0,6);
pens(bench,.805,0,-.29);
tile(bench,.005,.004,0,1.13,.678,atlasArt({index:1}));
kitchen();
for(const [x,z] of [[2.36,2.55],[4.38,2.55],[2.36,4.78],[4.38,4.78]]){
 const top=table(x,z,.79,.79,shell,true);mug(top,.126,0,.04);
 round(top,-.086,.064,0,.147,.123,.113,silver);
 box(top,-.086,.127,0,.115,.054,.019,paper);
 for(let i=0;i<4;i++){
  const a=PI*.25+turn*i;
  chair(x+.675*Math.sin(a),z+.675*Math.cos(a),a,true,'#986048');
 }
}
const machines=products.map((_,i)=>vendor(i));
