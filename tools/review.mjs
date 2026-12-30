import fs from 'node:fs';
const dir=new URL('../qa/',import.meta.url);
const frames=JSON.parse(fs.readFileSync(new URL('after/frames.json',dir)));
const notices={346:'手机中舞厅提前出现，改成柴犬等待第三次命中',582:'饱和度回调值从 108% 改成 110%',644:'脚底从主视频轨附近移到下方音频轨，手仍贴住卡点按钮',774:'看碰撞角和右上角数值，成功应在 F780 才开始'};
const order=[346,582,644,774];
const rank=f=>order.includes(f)?order.indexOf(f):10+f;
frames.sort((a,b)=>rank(a.frame)-rank(b.frame));
const body=frames.map(e=>'<section><h2>F'+e.frame+'　'+(e.frame/30).toFixed(3)+' s　<small>第 '+e.group+' 批 · 请求 '+e.seconds+' s</small></h2><p>'+(notices[e.frame]||'')+'</p><div>'+['before','after'].map((name,i)=>'<figure><figcaption>'+(i?'最终源码重绘':'历史开发预览')+'</figcaption><img src="'+name+'/'+e.file+'"></figure>').join('')+'</div></section>').join('');
fs.writeFileSync(new URL('index.html',dir),'<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>小克剪辑 · 30 组开发前后帧</title><style>body{max-width:1220px;margin:4vw auto;padding:0 3%;font:16px system-ui;color:#322420;background:#f8f3e8}h1{font-size:30px}h2{font:600 19px system-ui}small,figcaption{color:#825443}section{border-top:1px solid #ccbfae;padding:1em 0 2em}div{display:grid;grid-template-columns:1fr 1fr;gap:16px}figure{margin:0}img{width:100%;margin-top:8px} @media(max-width:720px){div{grid-template-columns:1fr}}</style><h1>小克剪辑　/　30 组开发预览</h1><p>两列都是复刻。左侧为保留下来的调试图，右侧为本次用最终源码重绘的同帧图。先看四处关键变化，余下按帧排序。两边相似的图保留作回归检查。</p>'+body+'</html>');
