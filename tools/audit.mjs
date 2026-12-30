// Added for the handoff. Reference values for this exact 1280x720 project.
import * as r from '../src/rig.js';
import {cursor} from '../src/editor.js';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const [header,...rows]=fs.readFileSync('data/events.psv','utf8').trim().split(/\r?\n/).map(s=>s.split('|'));
const events=rows.map(row=>{
  assert.equal(row.length,header.length);
  const e=Object.fromEntries(header.map((k,i)=>[k,i>=1&&i<=3?Number(row[i]):row[i]]));
  assert.ok(0<=e.from_s&&e.from_s<=e.cue_s&&e.cue_s<=e.to_s&&e.to_s<=30);
  e.review_frame=Math.min(899,Math.round(30*e.cue_s));
  return e;
});
assert.equal(new Set(events.map(x=>x.id)).size,events.length);
const csv=arr=>arr.map(row=>row.map(x=>JSON.stringify(x??'')).join(',')).join('\n')+'\n';
fs.mkdirSync('out/audit',{recursive:true});
fs.writeFileSync('out/audit/events.json',JSON.stringify(events,null,2));
fs.writeFileSync('out/audit/events.csv','\ufeff'+csv([Object.keys(events[0]),...events.map(Object.values)]));
const trace=[['f','t','cameraX','cameraY','z','actorX','footY','rot','sx','sy','face','spec','handX','handY','screenHandX','screenHandY','knifeX','knifeY','cursorX','gap','keyY','flashX','satX','zoomX','bindId','errorPx']];
const spans=[[16.02,16.38],[16.55,18.58],[18.78,19.41],[21.42,21.57],[24,24.35],[5.1,5.51]];
const counts=spans.map(()=>0);
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const empty=[null,null];
let maxError=0,maxGrip=0,hitError;
for(let f=0;f<900;f++){
 const t=f/30,p=r.pose(t),h=r.hand(t),[cx,cy,z]=r.camera(t),screen=([x,y])=>[cx+z*x,cy+z*y];
 const i=spans.findIndex(([a,b])=>t>=a&&t<=b);
 let err=null;
 if(i>=0){
   const target=i<3?r.knob(t,i):[r.beatBtn,r.exportBtn,[cursor(t),405]][i-3];
   assert.ok(h,'No hand at '+f);
   const [x,y]=screen(h);
   assert.ok(x>=0&&x<1280&&y>=0&&y<720,'Out of frame '+f);
   err=dist(screen(h),screen(target)); counts[i]++;maxError=Math.max(maxError,err);
   assert.ok(err<1e-5,'Contact error '+err+' at '+f);
 }
 let knife=empty;
 if(t>=6.12&&t<7.58){
   knife=r.knife(t);
   const [x,y]=knife,angle=r.knifeAngle?r.knifeAngle(t):.56;
   const grip=[x-32*Math.cos(angle)+2*Math.sin(angle),y-32*Math.sin(angle)-2*Math.cos(angle)];
   maxGrip=Math.max(maxGrip,dist(grip,h));
 }
 if(f===774){
   const {x,y,sx,sy,rot}=p;
   const corner=[x+42*sx*Math.cos(rot)-28*sy*Math.sin(rot),y-43*sy+42*sx*Math.sin(rot)+28*sy*Math.cos(rot)];
   hitError=corner.map((x,i)=>x-r.hit[i]);
   assert.ok(hitError.every(v=>Math.abs(v)<7));
 }
 trace.push([f,t,cx,cy,z,p.x,p.y,p.rot,p.sx,p.sy,p.face,p.spec,...(h||empty),...(h?screen(h):empty),...knife,cursor(t),r.gap(t),r.keyY(t),...[0,1,2].map(i=>r.knob(t,i)[0]),i<0?null:['flash','sat','zoom','beat','export','cursor'][i],err].map(x=>typeof x==='number'?+x.toFixed(5):x));
}
assert.ok(counts.every(n=>n>0));
const report={events:events.length,frames:trace.length-1,checkedFramesByTarget:counts,contacts:counts.reduce((a,b)=>a+b,0),maxScreenContactError:maxError,maxKnifeGripErrorWorld:maxGrip,cornerErrorWorldXY:hitError};
fs.writeFileSync('out/audit/trace.csv',csv(trace));
fs.writeFileSync('out/audit/summary.json',JSON.stringify(report,null,2));
console.log(report);
