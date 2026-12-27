'use strict';
const paths={
 moon:'M20 15A9 9 0 019 4a9 9 0 1011 11z',piano:'M3 6h18v12H3zM8 6v12M13 6v12M17 6v12M7 6v7h2V6M12 6v7h2V6',
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16 M15 5v16',down:'M6 9l6 6 6-6',
 layers:'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',
 home:'M3 11l9-8 9 8 M5 10v10h5v-6h4v6h5V10',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4.5 2.6Q12 12.3 12 14 M12 17h.01',
 full:'M3 9V3h6 M15 3h6v6 M3 15v6h6 M15 21h6v-6',
 arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',
 left:'M3 3v6h6 M3 9a9 9 0 1 1 2 9',right:'M21 3v6h-6 M21 9a9 9 0 1 0-2 9',
 x:'M6 6l12 12 M6 18 18 6',in:'M4 12h16 M12 4v16',out:'M4 12h16'
};
for(const i of document.querySelectorAll('[data-icon]')){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 for(const [k,v] of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round'}))svg.setAttribute(k,v);
 const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',paths[i.dataset.icon]);svg.append(path);i.append(svg);
}
function el(p,tag,label='',style=''){
 const node=document.createElement(tag);node.textContent=label;node.className=style;p.append(node);return node;
}
function btn(p,t,fn,style=''){const b=el(p,'button',t,style);b.onclick=fn;return b}
let toastTimer=0;
function statusText(s){
 if(!s)return;clearTimeout(toastTimer);
 $('toast').textContent=s;$('toast').hidden=false;
 toastTimer=setTimeout(()=>$('toast').hidden=true,2300);
}
function display(){
 $('details').hidden=!active;$('toast').hidden=true;
 if(!active)return;
 $('name').textContent=active.name;
 $('desc').textContent=active.description;
 $('eyebrow').textContent=active.area||'Baylight House';
 const options=$('actions');options.replaceChildren();
 const selection=active;
 for(const action of selection.actions){
  const title=()=>typeof action.title==='function'?action.title():action.title;
  const b=btn(options,title(),()=>{
   const result=action.run();b.textContent=title();needsCut=true;if(typeof result==='string')statusText(result);
   invalidate(true);
  });
 }
 if(!selection.actions.length)btn(options,'Closer',()=>zoomBy(.71));
 btn(options,'Rotate',()=>rotate(-turn));
 btn(options,'Main floor',()=>startHome());
}
const panel=$('panel'),body=$('dialogBody');
const overlay=$('overlay'),viewer=$('viewer');
let previousFocus=null;
function modal(title,setup){
 if(!panel.open)previousFocus=document.activeElement;
 $('dialogTitle').textContent=title;body.replaceChildren();
 const focus=setup();
 viewer.inert=true;overlay.hidden=false;panel.open=true;
 (focus?.tabIndex>=0?focus:$('done')).focus();
}
function dismiss(){
 if(!panel.open)return;
 panel.close();overlay.hidden=true;viewer.inert=false;body.replaceChildren();
 if(previousFocus?.isConnected)previousFocus.focus();
 previousFocus=null;
}
$('done').onclick=dismiss;
overlay.onclick=e=>{if(e.target===overlay)dismiss()};
panel.onkeydown=e=>{
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dismiss();return}
 if(e.key!=='Tab')return;
 const fields=panel.querySelectorAll('button:enabled,input:enabled,textarea:enabled');
 const first=fields[0],last=fields[fields.length-1];
 if(e.shiftKey&&e.target===first){e.preventDefault();last.focus()}
 else if(!e.shiftKey&&e.target===last){e.preventDefault();first.focus()}
};
const destinations=roomLocations.map(([name,x,z,w,yaw])=>({name,go:()=>goPoint(x,z,w,name,yaw)}));
function explore(){
 modal('Explore Baylight House',()=>{
  const input=el(body,'input');input.type='search';input.placeholder='Find a room or object';
  input.setAttribute('aria-label','Search rooms and objects');input.autocomplete='off';
  const list=el(body,'div','','');list.id='results';
  const quick=[grand.info,fire.info,deck.info,scope.info,screenUnit.info];
  function entries(title,rows){
   if(!rows.length)return;
   el(list,'small',title);
   for(const v of rows)btn(list,v.name,()=>{dismiss();if(v.go)v.go();else inspect(v)});
  }
  function filter(){
   list.replaceChildren();const term=input.value.trim().toLowerCase(),matches=i=>i.name.toLowerCase().includes(term);
   if(!term)entries('First stops',quick);
   entries('Rooms',destinations.filter(matches));
   {
    const found=objects.filter(i=>!floorObjects.includes(i)&&matches(i)&&(term||!quick.includes(i)));
    entries('Objects',found);
    if(!list.children.length)el(list,'p','No matches. Try piano, bath or lamp.');
   }
  }
  input.oninput=filter;
  input.onkeydown=e=>{
   if(e.key==='Enter'&&!e.isComposing){
    e.preventDefault();e.stopPropagation();list.querySelector('button')?.click();
   }
  };
  filter();return input;
 });
}
function cycleWalls(){
 wallMode=(wallMode+1)%3;needsCut=true;
 $('walls').title='Walls · '+['Auto','Low','Full'][wallMode];
 statusText($('walls').title);invalidate();
}
function help(){
 modal('A tour of the apartment',()=>{
  el(body,'p','Select the piano to try its lid. Look through the record collection, then visit the telescope on the terrace.');
  el(body,'p','Choose Explore for rooms and working objects. Drag to pan, pinch or scroll to zoom. Shift-drag or right-drag to orbit and tilt.');
  el(body,'p','P  Piano   ·   T  Daylight or blue hour   ·   H  Home   ·   Q / E  Rotate   ·   + / −  Zoom   ·   W  Walls   ·   /  Explore   ·   Esc  Back');
  el(body,'p','The instruments and calls are visual simulations. Changes last until you reload.');
  btn(body,'Visit grand piano',()=>{dismiss();inspect(grand.info)},'primary');
 });
}
$('time').onclick=()=>{setEvening(!night);if(active)display();statusText(night?'Blue hour':'Afternoon')};
$('help').onclick=help;$('walls').onclick=cycleWalls;$('choose').onclick=explore;
$('pin').onclick=()=>inspect(grand.info);$('home').onclick=()=>startHome();
$('left').onclick=()=>rotate(-PI/4);$('right').onclick=()=>rotate(PI/4);
$('in').onclick=()=>zoomBy(.72);$('out').onclick=()=>zoomBy(1/.72);
$('back').onclick=back;$('back').disabled=true;
$('close').onclick=()=>{active=null;overview=false;display();needsCut=true;invalidate()};
if(!document.fullscreenEnabled)$('full').hidden=true;
$('full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{statusText('Fullscreen is unavailable in this window.')}
};
addEventListener('keydown',e=>{
 if(panel.open||e.ctrlKey||e.metaKey||e.altKey)return;
 const map={'/':explore,q:$('left').onclick,e:$('right').onclick,h:$('home').onclick,
  p:$('pin').onclick,t:$('time').onclick,w:cycleWalls,escape:back,'+':$('in').onclick,'=':$('in').onclick,'-':$('out').onclick,'?':help};
 const run=map[e.key.toLowerCase()];if(run){e.preventDefault();run()}
});
bake();resize();
