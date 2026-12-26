'use strict';
const footprint=[
 [0,0,26,15.6],
 [9.6,15.6,7.2,2.35],
 [12.3,17.95,1.8,1.85]
];
const planCorners=footprint.flatMap(([x,z,w,d])=>[[x,z],[x+w,z],[x,z+d],[x+w,z+d]]);
const planWidth=Math.max(...planCorners.map(p=>p[0]));
const planDepth=Math.max(...planCorners.map(p=>p[1]));
const studioX=footprint[1][0]+footprint[1][2]/2;
const islandZ=8.4;
const welcome={x:studioX,z:12.36,angle:-3*PI/4};
const pantry={x:2.95,z:.45};
const washrooms=[21.5,24.5];
const teamBays=[
 [9.6,islandZ,turn,['Niko','Orin','Zane','Iona'],'#467676'],
 [16.8,islandZ,turn,['Malik','Nessa','Basil','Soraya'],'#467676'],
 [3,13.34,0,['Felix','Leona','Hugo','Dev'],'#906455'],
 [23.3,8.56,0,['Support','Customer service','Operations','Suri'],'#4a6979']
];
const workstations=[
 [8.55,2.01,PI,'Dorian',1.86,.86],
 [17.86,2.01,PI,'Tavian',1.86,.86],
 [12.04,1.53,0,'Arlo'],[14.36,1.53,0,'Elio']
];
for(const [x,z,a,names] of teamBays){
 for(const [i,n] of names.entries()){
  const across=i%2 ? .87 : -.87,side=i<2 ? 1 : -1;
  workstations.push([
   x+across*Math.cos(a)+side*.43*Math.sin(a),
   z-across*Math.sin(a)+side*.43*Math.cos(a),
   a+(side<0?PI:0),n
  ]);
 }
}
const roomLocations=[
 ['Elevator lobby',studioX,16.75,8.9,PI-.28],
 ['Elevator cab',studioX,18.78,4.45,PI-.32],
 ['Reception',studioX,13.36,6.15],
 ['Visitor lounge',8.38,13.62,5.82,.42],
 ['Field dispatch',18.19,13.42,5.25],
 ['Map gallery',studioX,islandZ,6.9],
 ['West desks · Sales',9.6,islandZ,6.95],
 ['East desks · Production',16.8,islandZ,6.95],
 ['Dorian’s studio',8.5,2.2,7.05],
 ['Cartography · Arlo and Elio',studioX,2,7.12],
 ['Tavian’s studio',17.9,2.2,7.05],
 ['Kitchen',3.58,1.16,6.2],
 ['Break room',3.34,3.55,8.32],
 ['Vending alcove',.79,3.21,6.03,1.21],
 ['Conference room',3.2,8.65,8.71],
 ['Accounting',3.2,13.28,8.23],
 ['West washroom',21.5,2.26,6.5],
 ['East washroom',24.5,2.26,6.5],
 ['East passage',23,5.22,7.68],
 ['Customer service',23.2,8.51,8.5],
 ['Print room',23.1,13.25,7.95],
 ['Atlas archive',25.1,13.3,5.02,-1.31],
 ['Copy station',21.94,12.04,4.52],
 ['South exit',16.1,16.78,4.51,-1.33]
];
