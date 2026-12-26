'use strict';
const paths={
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
 $('eyebrow').textContent=active===receptionDesk?'01    /    Reception':active.actions.length?'Interactive object':'Detail view';
 const options=$('actions');options.replaceChildren();
 const selection=active;
 for(const action of selection.actions){
  const title=()=>typeof action.title==='function'?action.title():action.title;
  const b=btn(options,title(),()=>{
   const result=action.run();b.textContent=title();if(typeof result==='string')statusText(result);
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
function readCard(title,text){modal(title,()=>el(body,'p',text))}
function editMemo(device){
 modal('Workstation memo',()=>{
  el(body,'p','Up to 160 characters. Stored only in this tab until the viewer reloads.');
  const t=el(body,'textarea');t.value=device.state.note;t.maxLength=160;t.spellcheck=false;
  t.setAttribute('aria-label','Memo');t.setAttribute('autocomplete','off');
  btn(body,'Save to screen',()=>{
   device.state.note=t.value.replace(/[\r\n]/g,' ').slice(0,160);device.openApp(2);t.value='';dismiss();invalidate();
  },'primary');return t;
 });
}
function dialPad(info){
 modal('Internal extensions',()=>{
  el(body,'p','100 Reception · 210 Sales · 310 Accounting');
  const out=el(body,'output','Ready'),pad=el(body,'div','','dial');
  for(const key of ['1','2','3','4','5','6','7','8','9','End','0','Call']){
   btn(pad,key,()=>{out.textContent=info.dial(key);invalidate(true)});
  }
 });
}
const destinations=roomLocations.map(([name,x,z,w,yaw])=>({name,go:()=>goPoint(x,z,w,name,yaw)}));
function explore(){
 modal('Explore the floor',()=>{
  const input=el(body,'input');input.type='search';input.placeholder='Find a room, person’s desk or object';
  input.setAttribute('aria-label','Search rooms and objects');input.autocomplete='off';
  const list=el(body,'div','','');list.id='results';
  const quick=[receptionDesk,stations[0].info,atlasTable,machines[2].info,objects.find(i=>i.name==='Copy machine')];
  function entries(title,rows){
   if(!rows.length)return;
   el(list,'small',title);
   for(const v of rows)btn(list,v.name,()=>{dismiss();if(v.go)v.go();else inspect(v)});
  }
  function filter(){
   list.replaceChildren();const term=input.value.trim().toLowerCase(),matches=i=>i.name.toLowerCase().includes(term);
   if(!term)entries('First stops',quick);
   entries('Main floor',destinations.filter(matches));
   if(term){
    const found=objects.filter(i=>!floorObjects.includes(i)&&matches(i));
    entries('Objects',found);
    if(!list.children.length)el(list,'p','No matches. Try phone, desk or lamp.');
   }
  }
  input.oninput=filter;input.onkeydown=e=>{if(e.key==='Enter')list.querySelector('button')?.click()};filter();return input;
 });
}
function cycleWalls(){
 wallMode=(wallMode+1)%3;needsCut=true;
 $('walls').title='Walls · '+['Auto','Low','Full'][wallMode];
 statusText($('walls').title);invalidate();
}
function help(){
 modal('Explore Alder Maps',()=>{
  el(body,'p','Start at Mira’s reception desk. Select the monitor, phone or candy bowl to use it. Use Explore to compare the two routes on the map table.');
  el(body,'p','Drag to move, scroll or pinch to zoom, and right-drag or Shift-drag to orbit and tilt. Click an open floor area to center it.');
  el(body,'p','Use the layers icon to cycle automatic, low and full walls. Select Home to see the main floor.');
  el(body,'p','P   Mira’s desk   ·   H   Main floor   ·   Q / E   Rotate   ·   + / −   Zoom   ·   W   Walls   ·   /   Search   ·   Esc   Back');
  el(body,'p','All messages, extensions, orders and device actions are simulated.');
  btn(body,'Visit Mira’s desk',()=>{dismiss();inspect(receptionDesk)},'primary');
 });
}
$('help').onclick=help;$('walls').onclick=cycleWalls;$('choose').onclick=explore;
$('pin').onclick=()=>inspect(receptionDesk);$('home').onclick=()=>startHome();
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
  p:$('pin').onclick,w:cycleWalls,escape:back,'+':$('in').onclick,'=':$('in').onclick,'-':$('out').onclick,'?':help};
 const run=map[e.key.toLowerCase()];if(run){e.preventDefault();run()}
});
resize();
