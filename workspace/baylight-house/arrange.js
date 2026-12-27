'use strict';
const deck=focus(item(world,'Turntable',10.395,.771,9.557,PI,'A belt-drive deck with a pivoting tonearm. Cue the record for a silent demonstration.',1.095),'Listening room',.11,.832);
function records(){
 const cabinet=group(world,10.395,0,9.592,PI);
 box(cabinet,0,.411,0,2.312,.718,.63,veneer);
 box(cabinet,0,.422,.322,1.861,.575,.021,umber);
 for(let k=-1;k<=1;k+=2){
  const s=group(cabinet,k*.868,.772,0);
  box(s,0,.339,0,.327,.674,.312,darkWood);box(s,0,.338,.159,.305,.646,.018,black);
  for(const [y,d] of [[.215,.245],[.519,.094]]){
   tube(s,0,y,.18,d,.041,ink).rotation.x=turn;
   mesh(s,'ring',0,y,.205,d,d,.051,champagne);ball(s,0,y,.21,d*.46,d*.46,.052,ebony);
  }
  for(let j=0;j<21;j++)box(cabinet,k*(.411+.023*j),.338,.386,.021,.386+random()*.078,.211,pick(accents));
 }
 for(const y of [.274,.518]){
  box(cabinet,0,y,.378,.744,.21,.238,black);
  for(let j=0;j<6;j++)tube(cabinet,.1*j-.31,y,.507,.048,.024,polished).rotation.x=turn;
  tube(cabinet,.288,y,.507,.118,.034,champagne).rotation.x=turn;
 }
 round(deck,0,.049,0,.471,.076,.363,darkWood);box(deck,0,.089,0,.439,.008,.336,black);
 tube(deck,-.044,.111,0,.308,.043,polished);
 const record=group(deck,-.044,.137,0);tube(record,0,0,0,.302,.006,ebony);
 for(let i=0;i<10;i++)trimRing(record,0,.004,0,.129+i*.016,.129+i*.016,black);
 const disc=tube(record,0,.004,0,.101,.005,red);tube(record,0,.014,0,.009,.018,polished);
 const arm=group(deck,.156,.135,-.113);
 tube(arm,0,0,0,.066,.095,champagne);line(arm,[0,.034,0],[0,.034,.218],.012,polished);
 box(arm,0,.025,.216,.023,.035,.049,bone);
 swivel(deck,arm,'rotation','y',0,-.646,'Cue arm','Park arm');
 switcher(deck,'Side B','Side A',on=>disc.tint.set(on?teal:red));
}
function entry(){
 const hall=group(world,4.838,0,9.123,turn);
 for(let i=-6;i<=6;i++)upright(hall,.145*i,-.171,.064,1.776,veneer);
 const g=group(hall,0,0,.157);legs(g,1.373,.347,.775);
 box(g,0,.768,0,1.551,.072,.467,verde);bouquet(g,-.436,.806,0,1.184);
 const phone=focus(item(g,'Answering machine',.343,.807,0,.128,'A corded telephone and a red message light. Notes are fictional and kept in memory.',.807),'Entry',.11,.858);
 round(phone,0,.054,0,.352,.106,.243,ink);
 const handset=group(phone,-.113,0,0);
 round(handset,0,.161,0,.053,.051,.224,black);
 for(const z of [-.104,.104])round(handset,0,.14,z,.071,.069,.062,ebony);
 for(let i=0;i<12;i++)round(phone,.037+i%3*.036,.111,-.014+Math.floor(i/3)*.029,.029,.013,.022,bone);
 const led=ball(phone,.143,.111,.033,.023,.017,.023,red);
 badge(phone,.074,.095,.123,.079,.022,ink,paper,'LINE  1');
 cable(phone,[[-.122,.13,.107],[-.119,.031,.178],[-.215,.02,.199],[-.2,.034,.089],[-.177,.054,0]],.005,black);
 action(phone,'Read message',()=>{led.visible=false;return '“The gallery will stay open until six.”'});
 swivel(phone,handset,'position','y',0,.143,'Lift receiver','Hang up');
 tile(floorRoot,6.888,.024,9.122,1.88,1.16,runner);
 pot(world,8.374,9.74,1.3,teal);
}
records();entry();
const roomLocations=[
 ['Music bay',7.235,1.092,6.69,-.206],['Salon',8.13,4.678,8.493,-.69],
 ['Listening room',10.18,8.951,4.714,PI+.165],['Terrace',2.023,1.97,5.876,-.25],
 ['Kitchen',2.085,5.658,6.514,-.187],['Dining room',2.379,8.733,5.792,-.4],
 ['Entry',6.493,8.703,5.663,1.944],['Bedroom',14.484,2.111,6.75,-.138],
 ['Bathroom',15.027,5.92,5.21,-.635],['Study',14.397,8.935,5.322,-.443]
];
