'use strict';
const composite=(()=>{
 const screenScene=new T.Scene(),screenCamera=new T.OrthographicCamera(-1,1,1,-1,0,2);
 const target=new T.WebGLRenderTarget(1,1,{
  depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),samples:Math.min(4,renderer.capabilities.maxSamples),
  colorSpace:T.SRGBColorSpace
 });
 const uniforms={
  image:{value:target.texture},surfaceDepth:{value:target.depthTexture},
  inv:{value:new T.Vector2()},pixel:{value:.01},range:{value:camera.far-camera.near},strength:{value:1}
 };
 const material=new T.ShaderMaterial({
  uniforms,blending:T.NoBlending,depthTest:false,depthWrite:false,
  vertexShader:`
   varying vec2 st;
   void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
  `,
  fragmentShader:`
   uniform sampler2D image, surfaceDepth;
   uniform vec2 inv;
   uniform float range, pixel, strength;
   varying vec2 st;
   float height(vec2 uv){return (1.0-texture2D(surfaceDepth,uv).r)*range;}
   float slope(vec2 delta,float z){
    float f=height(st+delta)-z;
    float b=z-height(st-delta);
    return abs(f)<abs(b)?f:b;
   }
   float occlusion(vec2 off,vec3 n,float z,float r){
    vec3 dv=vec3(off*pixel,height(st+off*inv)-z);
    float len=max(length(dv),.00002);
    float weight=1.-smoothstep(r*.28,r,len);
    return weight*max(0.,dot(n,dv)/len-.085);
   }
   float contact(float z){
    vec3 n=normalize(vec3(-slope(vec2(inv.x,0.),z),-slope(vec2(0.,inv.y),z),pixel));
    float r=clamp(pixel*71.,.018,.51);
    float theta=3.14159*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    vec2 direction=vec2(cos(theta),sin(theta));
    float total=0.;
    for(int i=0;i<14;i++){
     float t=(float(i)+1.)/14.;
     vec2 off=floor(direction*(1.65+t*t*.74*r/pixel)+.5);
     total+=occlusion(off,n,z,r)+occlusion(-off,n,z,r);
     direction=mat2(-.7374,.6755,-.6755,-.7374)*direction;
    }
    return 1.-min(.52,total*.082);
   }
   void main(){
    vec4 src=texture2D(image,st);
    float z=height(st);
    vec3 rgb=src.rgb;
    if(z>.001&&src.a>.99){
     rgb*=mix(1.,contact(z),strength);
     rgb*=.986+.044*smoothstep(.05,.65,rgb);
    }
    gl_FragColor=vec4(rgb/max(src.a,0.001),src.a);
    #include <colorspace_fragment>
    gl_FragColor.rgb*=src.a;
   }
  `
 });
 const plane=new T.Mesh(new T.PlaneGeometry(2,2),material);
 plane.frustumCulled=false;screenScene.add(plane);
 const pixels=new T.Vector2();
 renderer.info.autoReset=false;
 return (p,h)=>{
  renderer.info.reset();
  renderer.getDrawingBufferSize(pixels);
  target.setSize(pixels.x,pixels.y);
  uniforms.inv.value.set(1/pixels.x,1/pixels.y);
  uniforms.pixel.value=p.w/pixels.x;
  uniforms.strength.value=clamp(1.06-p.w*.006,.75,1);
  lightView(p,h);
  renderer.setRenderTarget(target);renderer.render(scene,camera);
  renderer.setRenderTarget(null);renderer.render(screenScene,screenCamera);
 };
})();
