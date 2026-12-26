'use strict';
const failure=document.getElementById('load');
function viewError(){
 failure.textContent='The 3D view could not start. Open the extracted folder’s index.html in a WebGL 2 browser with hardware acceleration enabled.';
 failure.hidden=false;
}
window.addEventListener('error',()=>{if(!failure.hidden)viewError()});
document.getElementById('stage').addEventListener('webglcontextlost',()=>{
 failure.textContent='Graphics context lost. Reload to restore the floor and reset the devices.';failure.hidden=false;
});
