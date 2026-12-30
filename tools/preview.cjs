// Optional. Run from the project root. This uses Canvas directly, no audio or video encode.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const batches=[[480,.53,1.94,2.56,4.65,6.6,7.63,9.85,11],[480,13.86,14.9,17.6,19.41,21.46,24.1,25.8,26.3],[640,27.18,27.59,28.2,29.87],[416,1.06,2.35,3.21,5.31,7.34,9.4,11.52,12.53,15.48,18.03]];
const out=path.resolve(process.argv[2]||'out/preview');
fs.mkdirSync(out,{recursive:true});
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,headless:true});
try{
const p=await browser.newPage();
await p.route('**/*',route=>{
 const url=new URL(route.request().url());
 if(url.origin!=='http://localhost:8708') return route.abort();
 if(url.pathname==='/')return route.fulfill({body:'<!DOCTYPE html><title>QA</title>',contentType:'text/html'});
 if(!/^\/(src|public)\/[A-Za-z0-9_-]+\.(js|woff2)$/.test(url.pathname)) return route.abort();
 return route.fulfill({path:path.join(root,url.pathname)});
});
await p.goto('http://localhost:8708/');
await p.evaluate(async()=>{
 const {draw}=await import('/src/film.js');
 for(const family of ['Pen','Bold','Latin']) document.fonts.add(await new FontFace(family,'url(/public/'+family+'.woff2)').load());
 const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=720;
 window.render=(f,w)=>{
  draw(canvas,f);
  const o=document.createElement('canvas');o.width=w;o.height=w*9/16;
  const ctx=o.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(canvas,0,0,w,w*9/16);
  return o.toDataURL().split(',')[1];
 };
});
const files=[];
for(const [width,...times] of batches)for(const t of times){
 const f=Math.round(t*30),file=t+'.png';
 const data=await p.evaluate(([frame,w])=>window.render(frame,w),[f,width]);
 const b=Buffer.from(data,'base64');fs.writeFileSync(path.join(out,file),b);
 files.push({frame:f,seconds:t,file,width,group:batches.findIndex(r=>r.slice(1).includes(t))+1,identical:b.equals(fs.readFileSync(path.join(root,'qa/before',file)))});
}
fs.writeFileSync(path.join(out,'frames.json'),JSON.stringify(files,null,2));
console.log(files.filter(f=>!f.identical).map(f=>f.file), 'changed. Total:',files.length);
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
