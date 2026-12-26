'use strict';
function roomLight(){
 const w=256,h=128,texels=new Uint16Array(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=x/w,v=y/h;
  const strip=v>.51&&v<.71&&u<.32&&u%.074<.067;
  const panel=v>.76&&v<.825&&u%.25<.135;
  const base=v<.48?.08:.16;
  const rgb=strip?[1.7,2.1,2.45]:panel?[3.2,3.16,3]:[base*1.08,base,base*.93];
  const index=4*(x+y*w);
  for(let i=0;i<3;i++)texels[index+i]=T.DataUtils.toHalfFloat(rgb[i]);
  texels[index+3]=T.DataUtils.toHalfFloat(1);
 }
 const map=new T.DataTexture(texels,w,h,T.RGBAFormat,T.HalfFloatType);
 map.mapping=T.EquirectangularReflectionMapping;map.needsUpdate=true;
 scene.environment=map;scene.environmentIntensity=.52;
}
if(renderer.extensions.has('EXT_color_buffer_float'))roomLight();
const alloy=new T.MeshStandardMaterial({color:0xb7bbbc,metalness:.66,roughness:.34});
const lacquer=new T.MeshStandardMaterial({color:0xffffff,roughness:.24});
const plastic=new T.MeshStandardMaterial({color:0xffffff,roughness:.49});
const graphite=new T.MeshStandardMaterial({color:0xffffff,roughness:.36,metalness:.13});
const painted=new T.MeshStandardMaterial({color:0xffffff,roughness:.79});
const darks=new Set(['#26343b','#303a3d','#151e24','#232429','#24262a','#1f2124','#414347','#292b31']);
function surface(kind,finish){
 if(finish?.isMaterial)return finish;
 if(finish==='#97a3a3')return alloy;
 if(darks.has(finish))return graphite;
 if(kind==='orb'||kind==='ring')return lacquer;
 if(kind==='soft'||kind==='tube'||kind==='pot')return plastic;
 return painted;
}
let shadowFocus=null;
function lightView(p,h){
 const radius=p.w<5?Math.max(2.7,Math.min(11,Math.ceil(Math.max(p.w,h)*.88))):20;
 const center=radius===20?V(planWidth/2,0,planDepth/2):V(p.x,p.y,p.z);
 if(shadowFocus&&sun.shadow.camera.right===radius&&
    shadowFocus.distanceToSquared(center)<radius*radius*.026)return;
 shadowFocus=center;
 sun.position.copy(center).add(V(-12,21,11));
 sun.target.position.copy(center);
 Object.assign(sun.shadow.camera,{left:-radius,right:radius,bottom:-radius,top:radius});
 sun.shadow.camera.updateProjectionMatrix();
 sun.shadow.normalBias=radius*.00053;sun.shadow.bias=-radius*.000006;
 sun.shadow.radius=radius<10?3.5:1.6;
 renderer.shadowMap.needsUpdate=true;
}
