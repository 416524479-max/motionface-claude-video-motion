// Usage: node tools/pairs.mjs REF.mp4 [REMAKE.mp4|-] [key|overview|map|dense|a-b]
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const [ref,copy='-',mode='key']=process.argv.slice(2);
if(!ref)throw Error('Provide a 30 fps reference. See the handoff.');
const events=JSON.parse(fs.readFileSync(new URL('../data/events.json',import.meta.url)));
const old=JSON.parse(fs.readFileSync(new URL('../qa/after/frames.json',import.meta.url)));
const range=(a,b,step=1)=>Array.from({length:Math.floor((b-a)/step)+1},(_,i)=>a+step*i);
const key=[...old.map(e=>e.frame),...events.map(e=>e.review_frame),16,32,59,70,102,141,198,211,221,230,281,296,330,353,416,426,447,495,525,540,576,615,645,688,724,765,774,783,817,840,896,899];
const dense=[[191,235],[286,305],[323,361],[411,439],[479,584],[641,650],[767,786]].flatMap(([a,b])=>range(a,b));
const custom=/^(\d{1,3})-(\d{1,3})$/.exec(mode);
const list=custom?range(+custom[1],+custom[2]):({key,overview:range(0,899,90),map:range(0,899,15),dense})[mode];
if(!list?.length||list.some(x=>x>899))throw Error('Use overview/map/key/dense or 0-899 inclusive');
const frames=[...new Set(list)].sort((a,b)=>a-b);
const folder=path.resolve('out','pairs-'+mode);
fs.mkdirSync(folder,{recursive:true});
const inputs=copy==='-'?[ref]:[ref,copy];
const segments=[];
for(const f of frames){
 if(segments.length&&segments.at(-1)[1]===f-1)segments.at(-1)[1]=f;
 else segments.push([f,f]);
}
const select=segments.map(([a,b])=>'between(n,'+a+','+b+')').join('+');
const fn=(i,k)=>i+'_'+String(k).padStart(4,'0')+'.jpg';
for(const [i,file] of inputs.entries()){
 if(!fs.existsSync(file))throw Error('File not found '+file);
 const tmp=fs.mkdtempSync(path.join(folder,'tmp-'));
 const r=spawnSync('ffmpeg',['-nostdin','-loglevel','error','-i',path.resolve(file),'-an','-vf',"select='"+select+"',scale="+(mode==='overview'?480:mode==='map'?640:1280)+":-2",'-fps_mode','passthrough','-q:v','2','-start_number','0',path.join(tmp,i+'_%04d.jpg')],{stdio:'inherit'});
 if(r.error||r.status!==0)throw r.error||Error('ffmpeg failed');
 for(const [k,f] of frames.entries()){
   if(!fs.existsSync(path.join(tmp,fn(i,k))))throw Error('Missing frame. Check frame count and time base.');
   fs.copyFileSync(path.join(tmp,fn(i,k)),path.join(folder,fn(i,f)));
 }
 fs.rmSync(tmp,{recursive:true});
}
const html='<!doctype html><html lang="zh"><meta charset="utf-8"><title>同帧检查</title><style>body{background:#f4f1ea;color:#27211f;font:16px system-ui;margin:2vw}img{width:'+ (inputs.length===2?'49.6':'96')+'%;margin-right:.4%}h2{font-size:18px;margin-top:32px}</style><h1>'+mode+' · '+frames.length+' 帧</h1><p>原片'+(inputs.length===2?' 在左，待验版本在右':'')+'。按解码序号，F0 起计，点击放大。提示来自 80 分工程。</p>'+frames.map(f=>'<h2 id="f'+f+'">F'+f+' · '+(f/30).toFixed(3)+' s　'+events.filter(e=>e.review_frame===f).map(e=>e.id+' '+e.check).join(' / ')+'</h2>'+inputs.map((_,i)=>'<a href="'+fn(i,f)+'"><img loading="lazy" src="'+fn(i,f)+'"></a>').join('')).join('')+'</html>';
fs.writeFileSync(path.join(folder,'index.html'),html);
console.log(folder,frames.length,'frames per video');
