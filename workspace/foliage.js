'use strict';
const blade=(()=>{
 const shape=new T.PlaneGeometry(1,1,8,18),attr=shape.attributes.position;
 for(let i=0;i<attr.count;i++){
  const lateral=attr.getX(i),v=.5-attr.getY(i);
  const width=Math.sin(v*PI)**.77*(.73+.45*v);
  const ridge=(.14*Math.sin(v*PI)-.15*v*v)+width*(
   Math.abs(lateral)*.12+.025*Math.sin(v*14+lateral*3));
  attr.setXYZ(i,lateral*width,ridge,v);
 }
 shape.computeVertexNormals();
 return shape;
})();
const leafSkin=swatch(944,()=>{
 const skin=paint(256,512,(c,w,h)=>{
  rect(c,gradient(c,0,h,['#b6bf77','#eefaa8','#e6f3cd','#fcffe6']),0,0,w,h);
  rect(c,'#f6fbae',126,0,4,h);
  for(let j=0;j<24;j++)for(const dir of [-1,1]){
   const y=10+j*22;
   c.beginPath();c.moveTo(128,y);c.quadraticCurveTo(128+51*dir,y+3,128+129*dir,y+69);
   c.lineWidth=1.5;c.strokeStyle='#7788587c';c.stroke();
  }
  grain(c,w,h,17);
 });
 const m=physical(skin.map,.42,.00024);m.side=T.DoubleSide;
 return m;
});
function frond(p,h,d){
 const w=.094+random()*.064,l=.24+random()*.16;
 const shade=pick(['#547042','#678645','#7a964f','#859752','#406749']);
 const leaf=mesh(p,blade,0,h,d*.63,w,l,l,leafSkin);
 leaf.tint.set(shade);
 leaf.rotation.x=(d-.248)*3.38;
 leaf.rotation.z=random()-.5;
}
