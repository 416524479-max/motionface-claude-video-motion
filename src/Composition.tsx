
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';

// ---------- helpers ----------
const clamp=(v:number,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a:number,b:number,p:number)=>a+(b-a)*p;
const ease=(p:number)=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const out=(p:number)=>1-Math.pow(1-p,3);
const seg=(t:number,a:number,b:number,e=ease)=>e(clamp((t-a)/(b-a)));
const pop=(t:number,a:number)=>{const p=clamp((t-a)/0.35);return p<0.6?lerp(0,1.25,p/0.6):p<0.85?lerp(1.25,0.95,(p-0.6)/0.25):lerp(0.95,1,(p-0.85)/0.15);};
const keys=(t:number,ks:[number,number][])=>{if(t<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++){if(t<=ks[i][0]){const p=ease(clamp((t-ks[i-1][0])/(ks[i][0]-ks[i-1][0])));return lerp(ks[i-1][1],ks[i][1],p);}}return ks[ks.length-1][1];};
const INK='#2b2620',CREAM='#f6f0df',RED='#c8503c';
const FONT='"PingFang SC","Microsoft YaHei",sans-serif';
const HAND='"Comic Sans MS","PingFang SC",cursive';

// ---------- material illustrations (SVG, viewBox 0 0 200 260) ----------
const Night:React.FC<{sat?:number}>=({sat=1})=>(<svg viewBox="0 0 200 260" width="200" height="260" style={{filter:`saturate(${sat})`}}>
<rect width="200" height="260" fill="#232a52"/><circle cx="152" cy="46" r="17" fill="#f7d774"/><circle cx="144" cy="40" r="15" fill="#232a52"/>
{Array.from({length:26}).map((_,i)=>(<circle key={i} cx={(i*47)%195+3} cy={(i*31)%110+6} r={i%5?1.4:2.4} fill="#ffe9a8"/>))}
{[0,38,78,118,156].map((x,i)=>(<g key={i}><rect x={x} y={118+((i*37)%46)} width="42" height="150" fill={i%2?'#171d3d':'#1d2547'} stroke={INK} strokeWidth="2"/>
{Array.from({length:14}).map((_,j)=>(<rect key={j} x={x+6+(j%3)*12} y={132+((i*37)%46)+Math.floor(j/3)*24} width="7" height="10" fill={(j+i)%3?'#ffd166':'#3a4470'}/>))}</g>))}
<text x="100" y="34" textAnchor="middle" fontSize="17" fill="#fff" fontFamily={FONT} fontWeight="700">夜景</text></svg>);

const Ramen:React.FC=()=>(<svg viewBox="0 0 200 260" width="200" height="260">
<rect width="200" height="260" fill="#f3d9ae"/><rect y="196" width="200" height="64" fill="#c98d54"/>
<path d="M118 40 L176 118 M136 32 L188 106" stroke="#7a4a21" strokeWidth="6" strokeLinecap="round"/>
<path d="M30 128 Q100 108 170 128 L158 184 Q100 206 42 184 Z" fill="#fff7ea" stroke={INK} strokeWidth="3"/>
<ellipse cx="100" cy="128" rx="70" ry="17" fill="#e8a34c" stroke={INK} strokeWidth="3"/>
<path d="M48 126 q14-12 28 0 q14 12 28 0 q14-12 28 0 q12 10 22 2" fill="none" stroke="#f7d774" strokeWidth="6"/>
<circle cx="70" cy="122" r="13" fill="#fff" stroke={INK} strokeWidth="2"/><circle cx="70" cy="122" r="6" fill="#f59e0b"/>
<circle cx="128" cy="120" r="10" fill="#7fb069" stroke={INK} strokeWidth="2"/><path d="M96 112 q6-16 20-14" stroke="#5b8c5a" strokeWidth="5" fill="none"/>
<path d="M62 92 q6-14 0-26 M100 94 q6-14 0-26 M138 92 q6-14 0-26" stroke="#b8a88f" strokeWidth="4" fill="none" strokeLinecap="round"/>
<text x="100" y="34" textAnchor="middle" fontSize="19" fill={INK} fontFamily={FONT} fontWeight="700">拉面</text></svg>);

const Shiba:React.FC<{blink?:boolean;sub?:boolean;subP?:number;wrong?:boolean}>=({blink,sub,subP=1,wrong})=>(<svg viewBox="0 0 200 260" width="200" height="260">
<defs><linearGradient id="shibaBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cdeede"/><stop offset="1" stopColor="#8fc9b4"/></linearGradient>
<radialGradient id="shibaFur" cx=".4" cy=".35" r=".9"><stop offset="0" stopColor="#eda968"/><stop offset="1" stopColor="#cf7c3e"/></radialGradient></defs>
<rect width="200" height="260" fill="url(#shibaBg)"/>
<circle cx="34" cy="44" r="13" fill="#fff" opacity=".65"/><circle cx="168" cy="66" r="10" fill="#fff" opacity=".55"/>
<ellipse cx="100" cy="238" rx="58" ry="13" fill="#6fae94" opacity=".7"/>
<g transform="rotate(-6 100 118)">
<path d="M46 82 L60 30 L90 60 M154 82 L140 30 L110 60" fill="#d98a4b" stroke={INK} strokeWidth="3" strokeLinejoin="round"/>
<path d="M56 72 L63 44 L80 60 M144 72 L137 44 L120 60" fill="#f6c9a0"/>
<ellipse cx="100" cy="122" rx="60" ry="56" fill="url(#shibaFur)" stroke={INK} strokeWidth="3"/>
<ellipse cx="100" cy="148" rx="37" ry="31" fill="#fff3e0"/>
<path d="M54 96 q13-8 26-3 M120 93 q13-5 26 3" stroke={INK} strokeWidth="3.6" fill="none" strokeLinecap="round"/>
{blink?<path d="M58 118 q10 7 20 0 M122 118 q10 7 20 0" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round"/>:
<><circle cx="68" cy="116" r="6" fill={INK}/><circle cx="132" cy="116" r="6" fill={INK}/></>}
<ellipse cx="100" cy="142" rx="10" ry="7" fill={INK}/><path d="M100 149 q0 10-12 10 M100 149 q0 10 12 10" stroke={INK} strokeWidth="3" fill="none"/>
<circle cx="48" cy="140" r="9" fill="#f2a7a7" opacity=".8"/><circle cx="152" cy="140" r="9" fill="#f2a7a7" opacity=".8"/>
</g>
<path d="M62 172 q38 16 76 0 l-3 14 q-35 13-70 0Z" fill="#d64541" stroke={INK} strokeWidth="2.6"/>
<circle cx="100" cy="192" r="8" fill="#ffd21f" stroke={INK} strokeWidth="2.4"/>
<path d="M158 208 q34-8 26-40" stroke="#d98a4b" strokeWidth="14" fill="none" strokeLinecap="round"/>
<path d="M158 208 q34-8 26-40" stroke="#fff3e0" strokeWidth="6" fill="none" strokeLinecap="round"/>
<ellipse cx="100" cy="228" rx="54" ry="30" fill="url(#shibaFur)" stroke={INK} strokeWidth="3"/><ellipse cx="100" cy="234" rx="31" ry="22" fill="#fff3e0"/>
<path d="M160 40 q6-11 15 0 q9-11 15 0 q0 13-15 21 q-15-8-15-21" fill="#ef6f8f" stroke={INK} strokeWidth="2"/>
{sub&&<text x="100" y="222" textAnchor="middle" fontSize="21" fontWeight="900" fontFamily={FONT} fill="#ffd21f" stroke="#111" strokeWidth="5" paintOrder="stroke">{'前方高能预警'.slice(0,Math.ceil(subP*6))}{wrong&&subP>=1?<tspan fill="#ff3b30">✗</tspan>:null}</text>}
</svg>);

const Disco:React.FC<{t:number;sat?:number}>=({t,sat=1})=>{const bob=Math.abs(Math.sin(t*6))*10;return(<svg viewBox="0 0 200 260" width="200" height="260" style={{filter:`saturate(${sat})`}}>
<defs><linearGradient id="discoBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1b52"/><stop offset="1" stopColor="#5b2a7a"/></linearGradient></defs>
<rect width="200" height="260" fill="url(#discoBg)"/>
<polygon points="100,40 4,196 66,196" fill="#ff2e88" opacity=".30"/>
<polygon points="100,40 72,196 130,196" fill="#ffd21f" opacity=".26"/>
<polygon points="100,40 136,196 198,196" fill="#2ec4f6" opacity=".30"/>
{Array.from({length:34}).map((_,i)=>(<circle key={i} cx={(i*53)%196+2} cy={(i*37)%168+4} r={i%4?1.3:2.3} fill="#fff7c2"/>))}
<path d="M100 0 V18" stroke="#cfd8ff" strokeWidth="2.4"/>
<circle cx="100" cy="38" r="20" fill="#dfe6ff" stroke={INK} strokeWidth="2"/>
{[-13,-6,0,6,13].map((o,i)=>(<path key={i} d={`M${100-Math.sqrt(400-o*o)} ${38+o} H${100+Math.sqrt(400-o*o)}`} stroke="#8fa3cc" strokeWidth="1.8"/>))}
{[-12,0,12].map((o,i)=>(<path key={i} d={`M${100+o} ${38-Math.sqrt(400-o*o)} V${38+Math.sqrt(400-o*o)}`} stroke="#8fa3cc" strokeWidth="1.8"/>))}
<circle cx="92" cy="30" r="5" fill="#fff"/>
{Array.from({length:4}).map((_,r)=>{const y0=192+r*17,y1=y0+17,x0=34-r*11,x1=166+r*11;return(<g key={r}>{Array.from({length:5}).map((_,c)=>{
 const a=lerp(x0,x1,c/5),b=lerp(x0,x1,(c+1)/5),a2=lerp(x0-11,x1+11,c/5),b2=lerp(x0-11,x1+11,(c+1)/5);
 return <polygon key={c} points={`${a},${y0} ${b},${y0} ${b2},${y1} ${a2},${y1}`} fill={(r+c)%2?'#6d3bbd':'#9b5de5'} stroke="#2b1d4d" strokeWidth="1.4"/>;})}</g>);})}
{[26,174].map((x,i)=>(<g key={i} fill="#1d1238"><circle cx={x} cy={168-bob} r="9"/><path d={`M${x-10} 196 q10-24 20 0Z`}/></g>))}
<g transform={`translate(100 ${150-bob})`}>
<rect x="-27" y="-34" width="54" height="46" rx="7" fill={RED} stroke={INK} strokeWidth="3"/>
<circle cx="-11" cy="-16" r="4" fill="#fff"/><circle cx="11" cy="-16" r="4" fill="#fff"/>
<path d="M-10-2 q10 8 20 0" stroke="#fff" strokeWidth="3" fill="none"/>
<path d="M-27-22 L-48-46 M27-22 L48-46" stroke={INK} strokeWidth="7" strokeLinecap="round"/>
<rect x="-20" y="12" width="13" height="24" fill={RED} stroke={INK} strokeWidth="2"/><rect x="8" y="12" width="13" height="24" fill={RED} stroke={INK} strokeWidth="2"/></g>
<text x="100" y="24" textAnchor="middle" fontSize="16" fill="#ffe9a8" fontFamily={FONT} fontWeight="700">蹦迪</text></svg>);};

const MATS=['night','ramen','shiba','disco'] as const;
const MatArt:React.FC<{k:string;t:number;sat?:number;sub?:boolean;subP?:number;wrong?:boolean}>=({k,t,sat,sub,subP,wrong})=>
 k==='night'?<Night sat={sat}/>:k==='ramen'?<Ramen/>:k==='shiba'?<Shiba blink={Math.sin(t*2.2)>0.92} sub={sub} subP={subP} wrong={wrong}/>:<Disco t={t} sat={sat}/>;

// ---------- character ----------
const Char:React.FC<{x:number;y:number;t:number;arm?:[number,number];arm2?:[number,number];expr?:string;shades?:boolean|'forehead';squash?:number;lean?:number;scissors?:number;scissorsPos?:[number,number];wave?:boolean}>
=({x,y,t,arm,arm2,expr='smile',shades,squash=1,lean=0,scissors,scissorsPos,wave})=>{
 const sy=squash,sx=2-squash>1.25?1.2:1/Math.sqrt(squash);
 const hand=(p:[number,number],side:number)=>{const sx0=x+side*30,sy0=y-6;const mx=(sx0+p[0])/2,my=Math.min(sy0,p[1])-34;
  return <g><path d={`M${sx0} ${sy0} Q${mx} ${my} ${p[0]} ${p[1]}`} fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round"/><path d={`M${sx0} ${sy0} Q${mx} ${my} ${p[0]} ${p[1]}`} fill="none" stroke={RED} strokeWidth="8" strokeLinecap="round"/>
  <circle cx={p[0]} cy={p[1]} r="9" fill={RED} stroke={INK} strokeWidth="3"/></g>;};
 return(<g>
 {arm&&hand(arm,1)}{arm2&&hand(arm2,-1)}
 {wave&&hand([x+66,y-72+Math.sin(t*10)*8],1)}
 <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${sx} ${sy})`}>
  <rect x="-24" y="24" width="17" height="26" fill={RED} stroke={INK} strokeWidth="3"/>
  <rect x="8" y="24" width="17" height="26" fill={RED} stroke={INK} strokeWidth="3"/>
  <rect x="-34" y="-34" width="68" height="62" rx="8" fill={RED} stroke={INK} strokeWidth="3.5"/>
  {expr==='confused'&&<path d="M-22-24 q8-6 16-2 M8-20 q8-2 14 2" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round"/>}
  {expr==='angry'&&<path d="M-22-24 L-6-16 M22-24 L6-16" stroke="#fff" strokeWidth="3.8" strokeLinecap="round"/>}
  {expr==='focus'&&<path d="M-22-22 q8-4 16 0 M6-22 q8-4 16 0" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round"/>}
  {shades?<g transform={shades==='forehead'?'translate(0 -26) rotate(-6)':''}><rect x="-30" y="-20" width="26" height="15" rx="4" fill="#191919"/><rect x="5" y="-20" width="26" height="15" rx="4" fill="#191919"/><path d="M-4-14 H5" stroke="#191919" strokeWidth="4"/></g>
  :expr==='wow'?<><circle cx="-14" cy="-13" r="6" fill="#fff"/><circle cx="14" cy="-13" r="6" fill="#fff"/><circle cx="-14" cy="-13" r="2.6" fill={INK}/><circle cx="14" cy="-13" r="2.6" fill={INK}/></>
  :expr==='dead'?<path d="M-20-16 l12 8 M-8-16 l-12 8 M8-16 l12 8 M20-16 l-12 8" stroke="#fff" strokeWidth="3.4" strokeLinecap="round"/>
  :expr==='happy'||expr==='proud'?<path d="M-21-12 q7-8 14 0 M7-12 q7-8 14 0" stroke="#fff" strokeWidth="3.6" fill="none" strokeLinecap="round"/>
  :<><circle cx="-14" cy="-13" r="4.4" fill="#fff"/><circle cx="14" cy="-13" r="4.4" fill="#fff"/></>}
  {expr==='wow'?<ellipse cx="0" cy="8" rx="7" ry="9" fill="#5b241a"/>:expr==='flat'||expr==='angry'?<path d="M-10 10 q10-6 20 0" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round"/>:expr==='confused'?<circle cx="8" cy="8" r="4" fill="#5b241a"/>
  :<path d="M-12 4 q12 11 24 0" stroke="#fff" strokeWidth="3.6" fill="none" strokeLinecap="round"/>}
 </g>
 {scissors!==undefined&&<g transform={`translate(${scissorsPos?scissorsPos[0]:x+58} ${scissorsPos?scissorsPos[1]:y-44}) rotate(${scissors})`}>
  <path d="M0 0 L52-18 M0 0 L52 18" stroke="#9aa3ad" strokeWidth="5.5" strokeLinecap="round"/>
  <path d="M0 0 L52-18 M0 0 L52 18" stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity=".45"/>
  <circle cx="-11" cy="-13" r="10" fill="none" stroke={INK} strokeWidth="3.6"/><circle cx="-11" cy="13" r="10" fill="none" stroke={INK} strokeWidth="3.6"/></g>}
 </g>);};

const Dust:React.FC<{x:number;y:number;p:number}>=({x,y,p})=>p<=0||p>=1?null:(<g opacity={1-p}>
{[-46,-24,0,26,48].map((o,i)=>(<circle key={i} cx={x+o*(0.4+p)} cy={y-Math.sin(p*Math.PI)*(10+i*3)} r={7+p*13} fill="#e6dcc4"/>))}</g>);

const Confetti:React.FC<{t:number;a:number}>=({t,a})=>{const p=clamp((t-a)/2.6);if(p<=0)return null;
 return(<g>{Array.from({length:70}).map((_,i)=>{const x=(i*97)%1280,y=((i*61)%500)+p*300-60;
 return <rect key={i} x={x} y={y} width="9" height="5" fill={['#ef6f8f','#ffd21f','#2ec4b6','#7c4dbd','#f59e0b'][i%5]} transform={`rotate(${(i*37+t*160)%360} ${x} ${y})`} opacity={1-p*0.5}/>;})}</g>);};

const Comic:React.FC<{x:number;y:number;text:string;size?:number;color?:string;p:number;rot?:number}>
=({x,y,text,size=44,color='#ffd21f',p,rot=-4})=>p<=0?null:(<text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight="900" fontSize={size}
 fill={color} stroke="#161310" strokeWidth={size/6} paintOrder="stroke" transform={`translate(${x} ${y}) rotate(${rot}) scale(${p}) translate(${-x} ${-y})`}>{text}</text>);

// ---------- main ----------
export const ClaudeVideoMotion:React.FC=()=>{
 const frame=useCurrentFrame();const t=frame/30;
 // camera: one keyframe array drives zoom + look-at (translate(anchor-z*focal) scale(z), origin 0 0)
 const CT=[0,1.8,2.6,5.2,6.0,8.0,9.0,12.0,13.6,15.6,16.4,19.8,20.6,23.4,24.2,26.0,26.8,30];
 const cz=keys(t,CT.map((v,i)=>[v,[1,1,1.08,1.08,1.14,1.14,1.08,1.08,1.12,1.12,1.06,1.06,1.03,1.03,1.08,1.08,1,1][i]] as [number,number]));
 const cfx=keys(t,CT.map((v,i)=>[v,[640,640,540,540,600,600,580,640,660,700,700,700,640,700,760,760,640,640][i]] as [number,number]));
 const cfy=keys(t,CT.map((v,i)=>[v,[360,360,420,420,500,500,430,400,430,400,380,380,430,430,360,360,360,360][i]] as [number,number]));
 const shake=(t>25.8&&t<26.05)?(Math.sin(t*220)*7):0;
 const satBoost=seg(t,17.05,17.3)*(1-seg(t,18.5,19.1));
 const editorIn=seg(t,1.05,1.65,out);
 const endFade=seg(t,26.1,26.9);
 // character path
 let cx=keys(t,[[0,300],[1.2,300],[1.55,215],[2,215],[5.4,215],[6.1,452],[7.6,452],[8.2,300],[12,300],[13.8,430],[14.6,430],[15.4,360],[19.8,360],[20.4,430],[22.6,860],[23.4,1010],[24.2,748],[25.5,748],[25.72,722],[25.82,792],[26.05,764],[26.4,1010],[30,1046]]);
 let cy=keys(t,[[0,-90],[1.15,-90],[1.5,512],[1.9,512],[5.4,512],[13.8,512],[14.05,438],[14.35,512],[19.8,512],[20.15,452],[20.45,560],[22.6,560],[23.2,470],[23.6,512],[24.2,472],[25.72,484],[25.82,446],[26.05,484],[26.4,580],[30,580]]);
 if(t>20.6&&t<22.6)cy-=Math.abs(Math.sin((t-20.6)*7.2))*46;
 let squash=1;
 if(t>1.5&&t<1.78)squash=0.76+seg(t,1.62,1.78)*0.24;
 else if(t>13.62&&t<13.85)squash=0.82; // crouch before Ctrl+Z jump
 else if(t>14.3&&t<14.58)squash=0.78+seg(t,14.42,14.58)*0.22;
 else if(t>19.95&&t<20.15)squash=0.84;
 else if(t>20.4&&t<20.68)squash=0.78+seg(t,20.52,20.68)*0.22;
 else if(t>20.68&&t<22.6){const ph=((t-20.68)*7.2)%(Math.PI*2);if(ph>5.6)squash=0.86;else if(ph<0.5)squash=1.1;}
 else if(t>25.5&&t<25.82)squash=0.8; // charge before BONK
 else if(t>=25.82&&t<26.1)squash=0.84;
 const lean=t>16&&t<19.8?-13*seg(t,16,16.7)*(1-seg(t,19.2,19.8)):t>25.5&&t<26.1?-26*seg(t,25.5,25.8)*(1-seg(t,25.95,26.1)):0;
 // arm targets per segment
 let arm:[number,number]|undefined,arm2:[number,number]|undefined;
 const thumbs:[number,number][]=[[92,150],[212,150],[92,262],[212,262]];
 const slots=[205,385,565,745];
 if(t>1.85&&t<2.15){arm=[cx+52,cy-84];arm2=[cx-52,cy-84];}
 for(let i=0;i<4;i++){const a=2.15+i*0.72;
  if(t>=a&&t<a+0.72){const p=seg(t,a,a+0.72);arm=[lerp(thumbs[i][0],slots[i]+70,p),lerp(thumbs[i][1],585,p)-Math.sin(p*Math.PI)*70];}}
 const cutX=t<6.75?528:678; // scissors pivot: blade tip reaches waste edges 580 / 730
 if(t>=6.1&&t<7.6)arm=[cutX-16,573];
 if(t>=8.7&&t<9.05){const p=seg(t,8.7,9.7);arm=[lerp(150,385,p),lerp(210,560,p)-Math.sin(p*Math.PI)*130];}
 if(t>=10.1&&t<10.45){const p=seg(t,10.1,11);arm=[lerp(250,565,p),lerp(210,560,p)-Math.sin(p*Math.PI)*130];}
 if(t>=12.1&&t<13)arm=[lerp(200,640,seg(t,12.1,13)),lerp(240,548,seg(t,12.1,13))];
 const brightV=lerp(0.55,0.7,seg(t,15.95,16.4));
 const satV=0.3+seg(t,16.45,17.1)*0.7-seg(t,18.5,19.1)*0.42;
 const speedV=lerp(0.62,0.6,seg(t,19.15,19.55));
 if(t>=15.9&&t<16.45)arm=[1006+222*brightV,165];
 else if(t>=16.45&&t<19.15)arm=[1006+222*satV,165+2*62];
 else if(t>=19.15&&t<19.7)arm=[1006+222*speedV,165+4*62];
 if(t>=20&&t<20.6)arm=[470,610];
 if(t>=23.3&&t<24.1)arm=[1168,52];
 const expr=t>17.1&&t<18.6?'wow':t>13.15&&t<13.85?'confused':t>24.6&&t<25.8?'angry':t>2.1&&t<7.6?'focus':t>1.9&&t<2.2?'happy':t>25.9?'proud':'smile';
 const phoneMat=t<2.5?'black':t<5.5?'night':t<9.6?'ramen':t<10.8?'ramen':t<11.5?'shiba':t<12?'disco':t<15.4?'shiba':'disco';
 const beatMat=['disco','night','ramen','shiba'][Math.floor(Math.max(0,t-20.68)/0.44)%4];
 const replay=['night','ramen','shiba','disco'][Math.min(3,Math.floor(Math.max(0,t-26.4)/0.65))];
 const playhead=90+clamp((t-2)/24)*1020;
 const progress=t<23.9?0:t<24.5?lerp(0,93,seg(t,23.9,24.5,out)):t<25?lerp(93,99,seg(t,24.5,25,out)):t<25.35?99.99:t<25.82?99.999:100;
 const codeLines=['claude 剪辑软件 · 小克剪代码','import {剪刀, 时间线} from "小克"','const 成片 = 剪(素材, 节拍)','render(成片) // 30秒'];
 return(<AbsoluteFill style={{background:CREAM,overflow:'hidden',fontFamily:FONT}}>
 <Audio src={staticFile('audio.wav')}/>
 <svg width="0" height="0" style={{position:'absolute'}}><defs>
  <filter id="wobble" x="-5%" y="-5%" width="110%" height="110%">
   <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="4" result="n"/>
   <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter>
  <filter id="blur6" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
 </defs></svg>
 <div style={{position:'absolute',inset:0,transform:`translate(${640-cz*cfx+shake}px,${360-cz*cfy}px) scale(${cz})`,transformOrigin:'0 0',
   filter:`saturate(${1+satBoost*2.4}) hue-rotate(${satBoost*-18}deg)`}}>
 <svg width="1280" height="720" viewBox="0 0 1280 720">
  <rect width="1280" height="720" fill={CREAM}/>
  {Array.from({length:240}).map((_,i)=>(<circle key={i} cx={(i*173)%1280} cy={(i*97)%720} r="1.1" fill="#d8cdb2" opacity=".55"/>))}
  {/* opening code editor */}
  {t<1.3&&<g opacity={1-seg(t,0.95,1.28)} transform={`translate(640 300) scale(${1+seg(t,0.75,1.5)*2.4}) translate(-640 -300)`}>
   <rect x="350" y="218" width="580" height="164" rx="12" fill="#fffdf6" stroke={INK} strokeWidth="3"/>
   <rect x="350" y="218" width="580" height="32" rx="12" fill="#efe6d0" stroke={INK} strokeWidth="2"/>
   <circle cx="376" cy="234" r="7" fill="#ef6f6f"/><circle cx="402" cy="234" r="7" fill="#ffd166"/><circle cx="428" cy="234" r="7" fill="#7fb069"/>
   {codeLines.map((s,i)=>{const chars=Math.floor(clamp((t-i*0.16)/0.16)*s.length);
    return <g key={i}><text x="372" y={282+i*28} fontSize="15" fontFamily="monospace" fill="#b3a582">{i+1}</text>
    <text x="402" y={282+i*28} fontSize={i?18:20} fontFamily={HAND} fill={['#c8503c','#2a7f8f','#5b4a8a','#3d7a3d'][i]} fontWeight="700" transform={`rotate(${i%2?0.4:-0.4} 402 ${282+i*28})`}>{s.slice(0,chars)}{i===Math.floor(t/0.16)&&t<0.7?'▌':''}</text></g>;})}
  </g>}
  {/* pencil draws editor outline */}
  {t>0.7&&t<1.65&&(()=>{const q=seg(t,0.7,1.55);const per=2*(1252+692);const d=q*per;
   const px=d<1252?14+d:d<1252+692?1266:d<2*1252+692?1266-(d-1252-692):14;
   const py=d<1252?14:d<1252+692?14+(d-1252):706-(d<2*1252+692?0:d-(2*1252+692));
   return(<g><rect x="14" y="14" width="1252" height="692" rx="16" fill="none" stroke={INK} strokeWidth="3.4" strokeDasharray={per} strokeDashoffset={per*(1-q)}/>
   <g transform={`translate(${px} ${py}) rotate(38)`}><polygon points="0,0 7,-30 15,-26 8,2" fill="#ffd166" stroke={INK} strokeWidth="1.8"/><polygon points="0,0 8,2 4,9" fill={INK}/></g></g>);})()}
  {/* editor */}
  <g opacity={editorIn*(1-endFade*0.72)}>
   <rect x="14" y="14" width="1252" height="692" rx="16" fill="#fbf7ea" stroke={INK} strokeWidth="3"/>
   <rect x="14" y="14" width="1252" height="46" rx="16" fill="#f1e8d2" stroke={INK} strokeWidth="2"/>
   <text x="40" y="45" fontSize="19" fontWeight="700" fill={INK}>小克剪辑 · 未命名项目.mp4</text>
   <text x="640" y="45" textAnchor="middle" fontSize="18" fontFamily="monospace" fill={INK}>00:00:{String(Math.floor(Math.min(29,t))).padStart(2,'0')}:00</text>
   <g><rect x="1062" y="22" width="118" height="32" rx="9" fill={t>23.8?'#2ec4b6':'#37b8a5'} stroke={INK} strokeWidth="2.4"/>
   <text x="1121" y="45" textAnchor="middle" fontSize="18" fontWeight="900" fill="#fff">导出</text></g>
   {/* left panel */}
   <rect x="30" y="76" width="300" height="392" rx="12" fill="#fffdf6" stroke={INK} strokeWidth="2.6"/>
   {t<8.1&&<>{MATS.map((k,i)=>(<g key={k} transform={`translate(${52+(i%2)*142} ${96+Math.floor(i/2)*140})`}>
     <rect width="120" height="124" rx="9" fill="#fff" stroke={INK} strokeWidth="2.4"/>
     <g transform="translate(4 2) scale(0.56 0.46)"><MatArt k={k} t={t}/></g></g>))}
    <text x="180" y="452" textAnchor="middle" fontSize="18" fill="#8a7d63">素材库</text></>}
   {t>=8.1&&t<11.9&&<>{['◐','▦','◎','⧉','⌕','✦'].map((s,i)=>(<g key={i} transform={`translate(${52+(i%2)*142} ${96+Math.floor(i/2)*112})`}>
     <rect width="120" height="96" rx="10" fill={['#dbeafe','#fce7f3','#dcfce7','#fef3c7','#e0e7ff','#ffe4e6'][i]} stroke={INK} strokeWidth="2.4"/>
     <text x="60" y="62" textAnchor="middle" fontSize="42" fill={INK}>{s}</text></g>))}
    <text x="180" y="452" textAnchor="middle" fontSize="18" fill="#8a7d63">转场</text></>}
   {t>=11.9&&<>{[['前方高能','#ffd21f'],['好耶～','#fbcfe8'],['霓虹 NEON','#312e81']].map((s,i)=>(<g key={i} transform={`translate(52 ${104+i*112})`}>
     <rect width="256" height="92" rx="10" fill={s[1]} stroke={INK} strokeWidth="2.4"/>
     <text x="128" y="60" textAnchor="middle" fontSize="34" fontWeight="900" fill={i===2?'#7df9ff':INK}>{s[0]}</text></g>))}
    <text x="180" y="452" textAnchor="middle" fontSize="18" fill="#8a7d63">字幕样式</text></>}
   {/* right panel */}
   <rect x="980" y="76" width="272" height="392" rx="12" fill="#fffdf6" stroke={INK} strokeWidth="2.6"/>
   <text x="1006" y="112" fontSize="21" fontWeight="800" fill={INK}>调整 ✦</text>
   {[['亮度',brightV],['对比度',0.45],['饱和度',satV],['锐化',0.5],['缩放冲击',speedV]].map((s,i)=>(
    <g key={i}><text x="1006" y={152+i*62} fontSize="16" fill="#6b5f4a">{s[0]}</text>
    <rect x="1006" y={162+i*62} width="222" height="7" rx="3.5" fill="#e3d8bf"/>
    <rect x="1006" y={162+i*62} width={222*(s[1] as number)} height="7" rx="3.5" fill={i===2&&satBoost>0.4?'#e11d48':'#37b8a5'}/>
    <circle cx={1006+222*(s[1] as number)} cy={165+i*62} r="10" fill="#fff" stroke={INK} strokeWidth="2.4"/></g>))}
   {/* timeline */}
   <rect x="30" y="486" width="1222" height="204" rx="12" fill="#fffdf6" stroke={INK} strokeWidth="2.6"/>
   {Array.from({length:25}).map((_,i)=>(<g key={i}><path d={`M${90+i*46} 486 v14`} stroke="#c9b995" strokeWidth="2"/>
     <text x={90+i*46} y="518" fontSize="11" fill="#a08e6d" textAnchor="middle">{i}</text></g>))}
   {/* clips */}
   {MATS.map((k,i)=>{const appear=seg(t,2.5+i*0.72,2.85+i*0.72,out);if(appear<=0)return null;
    const shift=(i>=2)?seg(t,7.8,8.05,out)*150:0;const w=[180,180,260,330][i];
    return(<g key={k} opacity={appear} transform={`translate(${slots[i]-shift} 540)`}>
     <rect width={w} height="66" rx="8" fill="#fff" stroke={INK} strokeWidth="2.6"/>
     <clipPath id={`clip${i}`}><rect width={w} height="66" rx="8"/></clipPath>
     <g clipPath={`url(#clip${i})`}>{Array.from({length:Math.ceil(w/52)}).map((_,j)=>(
       <g key={j} transform={`translate(${j*52} 0) scale(0.26 0.254)`}><MatArt k={k} t={t}/></g>))}</g>
     <rect width={w} height="66" rx="8" fill="none" stroke={INK} strokeWidth="2.6"/></g>);})}
   {/* waste segment */}
   {t>4.9&&t<7.9&&<g transform={`translate(565 540)`} opacity={1-seg(t,7.3,7.8)}>
    <rect width="150" height="66" rx="8" fill="#9a958c" stroke={INK} strokeWidth="2.6"/>
    {Array.from({length:8}).map((_,i)=>(<path key={i} d={`M${i*20} 66 L${i*20+34} 0`} stroke="#6f6a61" strokeWidth="3"/>))}
    <text x="75" y="42" textAnchor="middle" fontSize="19" fontWeight="800" fill="#fff">废片</text></g>}
   {t>=7.3&&t<7.9&&<g transform={`translate(${lerp(640,470,seg(t,7.3,7.75))} ${lerp(560,648,seg(t,7.3,7.75))-Math.sin(seg(t,7.3,7.75)*Math.PI)*90}) rotate(${seg(t,7.3,7.75)*300})`}>
    <rect x="-62" y="-26" width="124" height="52" rx="7" fill="#9a958c" stroke={INK} strokeWidth="2.6"/>
    <text textAnchor="middle" y="7" fontSize="18" fontWeight="800" fill="#fff">废片</text></g>}
   {t>=7.15&&t<8.6&&<g transform="translate(470 640)"><path d="M-34 0 H34 L27 52 H-27Z" fill="#cbd5e1" stroke={INK} strokeWidth="3"/>
    <path d="M-40-4 H40" stroke={INK} strokeWidth="6" strokeLinecap="round"/></g>}
   {/* transition markers */}
   {[385,565].map((x,i)=>t>9.6+i*1.3&&(<g key={i}><circle cx={x} cy="573" r="15" fill="#fff" stroke={INK} strokeWidth="2.6"/>
     <text x={x} y="580" textAnchor="middle" fontSize="16">◎</text></g>))}
   {/* subtitle bar */}
   {t>12.4&&<g transform={`translate(560 522)`}><rect width="330" height="18" rx="9" fill="#ffd21f" stroke={INK} strokeWidth="2.2"/>
    <text x="165" y="14" textAnchor="middle" fontSize="12" fontWeight="800">前方高能预警</text></g>}
   {/* audio track + beats */}
   <rect x="90" y="626" width="1060" height="34" rx="8" fill="#ddd3f5" stroke={INK} strokeWidth="2.2"/>
   {Array.from({length:90}).map((_,i)=>(<path key={i} d={`M${102+i*11.6} ${643-((i*29)%13)} v${((i*29)%13)*2}`} stroke="#7c6bb3" strokeWidth="2.4"/>))}
   {t>19.9&&<g><rect x="404" y="596" width="132" height="30" rx="9" fill={t>20.35&&t<20.6?'#ffd21f':'#fff3c4'} stroke={INK} strokeWidth="2.4"/>
    <text x="470" y="618" textAnchor="middle" fontSize="17" fontWeight="900" fill={INK}>♪ 卡点</text></g>}
   {Array.from({length:16}).map((_,i)=>t>20.68+i*0.13&&(<polygon key={i} points={`${462+i*48},614 ${478+i*48},614 ${470+i*48},628`} fill="#ffd21f" stroke={INK} strokeWidth="1.6"/>))}
   <path d={`M${playhead} 486 V690`} stroke="#e11d48" strokeWidth="3"/>
   <polygon points={`${playhead-9},486 ${playhead+9},486 ${playhead},504`} fill="#e11d48"/>
  </g>
  {/* flying material copies */}
  {MATS.map((k,i)=>{const a=2.15+i*0.72;if(t<a||t>a+0.72)return null;const p=seg(t,a,a+0.72);
   const x=lerp(thumbs[i][0],slots[i]+70,p),y=lerp(thumbs[i][1],585,p)-Math.sin(p*Math.PI)*70,s=lerp(0.5,0.26,p);
   return <g key={k} transform={`translate(${x-100*s} ${y-130*s}) scale(${s})`}><MatArt k={k} t={t}/></g>;})}
  {/* thrown transition icons */}
  {[[8.7,385],[10.1,565]].map(([a,tx],i)=>{if(t<a||t>a+1)return null;const p=seg(t,a,a+1);
   const x=lerp(i?250:150,tx,p),y=lerp(210,560,p)-Math.sin(p*Math.PI)*150;
   return(<g key={i}><path d={`M${i?250:150} 210 Q${(tx+(i?250:150))/2} 300 ${tx} 560`} fill="none" stroke="#8a7d63" strokeWidth="2.6" strokeDasharray="7 8"/>
    <circle cx={x} cy={y} r="24" fill="#dcfce7" stroke={INK} strokeWidth="2.6"/><text x={x} y={y+9} textAnchor="middle" fontSize="26">◎</text></g>);})}
  {/* phone */}
  {t>1.55&&(()=>{const px=lerp(712,640,endFade),py=lerp(272,360,endFade),ps=lerp(1,1.28,endFade);
   const glitch=t>11.5&&t<11.8?6:0;
   const layer=(k:string,extra?:object)=>(<g transform="translate(-144 -188) scale(1.446)" {...extra}>
     <MatArt k={k} t={t} sat={1+satBoost*1.6} sub={k==='shiba'&&t>12.6} subP={clamp((t-12.6)/0.75)} wrong={t>13.15&&t<14.4}/></g>);
   return(<g transform={`translate(${px} ${py}) scale(${ps})`}>
    <rect x="-108" y="-200" width="216" height="400" rx="32" fill="#191919"/><clipPath id="phoneClip"><rect x="-96" y="-188" width="192" height="376" rx="24"/></clipPath>
    <g clipPath="url(#phoneClip)">
     {t>26.2?layer(replay)
      :t>20.68&&t<23.4?layer(beatMat)
      :phoneMat==='black'?<rect x="-96" y="-188" width="192" height="376" fill="#111"/>
      :t>=9.6&&t<10.8?(<>{layer('ramen')}<g transform={`translate(0 ${-seg(t,9.6,10.35)*60}) rotate(${seg(t,9.6,10.35)*-24}) scale(${1-seg(t,9.6,10.35)*0.85})`} opacity={1-seg(t,10.1,10.45)}>{layer('night')}</g></>)
      :t>=10.8&&t<11.5?(<>{layer('shiba')}<g transform={`translate(${-96+seg(t,10.8,11.35)*192} 0) scale(${Math.max(0.05,1-seg(t,10.8,11.35))} 1) translate(96 0)`} opacity={1-seg(t,11.2,11.5)}>{layer('ramen')}</g></>)
      :glitch>0?(<><g transform={`translate(${-glitch} 0)`} opacity=".6">{layer('disco')}</g><g transform={`translate(${glitch} 0)`} opacity=".6">{layer('shiba')}</g>{layer('disco')}</>)
      :t>5.5&&t<7.1?(<g filter="url(#blur6)">{layer('ramen')}</g>)
      :layer(phoneMat)}
     {endFade>0.4&&<g fill="#fff" fontSize="21" textAnchor="middle">
      <text x="72" y="58">♥</text><text x="72" y="82" fontSize="12">1.2万</text>
      <text x="72" y="116">💬</text><text x="72" y="140" fontSize="12">328</text>
      <text x="72" y="174">↗</text><text x="72" y="198" fontSize="12">分享</text>
      <text x="-88" y="168" textAnchor="start" fontSize="14" fontWeight="800">@小克剪辑</text></g>}
    </g>
    {t>5.5&&t<7.1&&<g><rect x="-96" y="-188" width="192" height="376" rx="24" fill="#8f8a80" opacity=".28"/>
     <circle cx="0" cy="-30" r="34" fill="none" stroke="#fff" strokeWidth="4"/><text y="42" textAnchor="middle" fontSize="24" fontWeight="800" fill="#fff">已失焦</text></g>}
    <rect x="-34" y="-192" width="68" height="15" rx="7" fill="#191919"/>
    {t>28.2&&<Comic x={0} y={-118} text="拿捏了!" size={40} p={pop(t,28.2)}/>}
   </g>);})()}

  {/* note */}
  {t>26.2&&<g transform={`translate(${lerp(-360,74,seg(t,26.2,26.9,out))} 196) rotate(-1.5)`}>
   <rect width="340" height="330" rx="8" fill="#fffdf6" stroke={INK} strokeWidth="2.6"/>
   {Array.from({length:7}).map((_,i)=>(<path key={i} d={`M18 ${92+i*38} H322`} stroke="#cfe0ea" strokeWidth="2"/>))}
   {Array.from({length:60}).map((_,i)=>(<circle key={i} cx={(i*47)%330+5} cy={(i*83)%320+5} r="1" fill="#e3d8bf"/>))}
   <rect x="128" y="-14" width="84" height="28" fill="#f7d774" opacity=".85"/>
   <text x="34" y="74" fontSize="30" fontFamily={HAND} fill={INK}>{'30 秒剪完。'.slice(0,Math.floor(clamp((t-26.9)/0.7)*7))}</text>
   <text x="34" y="168" fontSize="54" fontFamily={HAND} fontWeight="700" fill={INK}>{'Opus 5.5'.slice(0,Math.floor(clamp((t-27.7)/0.9)*8))}</text>
   <path d={`M34 190 H${34+clamp((t-28.5)/0.4)*210}`} stroke="#e11d48" strokeWidth="5" strokeLinecap="round"/>
   <text x="170" y="258" fontSize="27" fontFamily={HAND} fill={INK}>{'— 小克收工 ✦'.slice(0,Math.floor(clamp((t-28.8)/0.7)*9))}</text></g>}
  <Dust x={215} y={548} p={clamp((t-1.5)/0.5)}/>
  <Dust x={430} y={596} p={clamp((t-20.45)/0.5)}/>
  <g transform={`translate(${cx} ${cy}) scale(1.28) translate(${-cx} ${-cy})`}><Char x={cx} y={cy} t={t} arm={arm} arm2={arm2} expr={expr}
    squash={squash} lean={lean} scissors={t>=6.15&&t<7.5?(Math.abs(Math.sin((t-6.15)*9))*26-4):undefined} scissorsPos={[cutX,573]} shades={(t>17.7&&t<19.4)?true:t>27.8?'forehead':undefined} wave={t>28.4}/></g>
  {t>1.85&&t<2.5&&<g transform={`translate(${cx+96} ${cy-96}) scale(${pop(t,1.85)})`}>
   <rect x="-52" y="-30" width="104" height="54" rx="16" fill="#fff" stroke={INK} strokeWidth="2.6"/>
   <text textAnchor="middle" y="10" fontSize="30" fontWeight="900" fill={INK}>开工!</text></g>}
  {t>17.7&&t<18.8&&<g transform={`translate(${cx+120} ${cy-80})`}>
   <rect x="-78" y="-28" width="156" height="50" rx="15" fill="#fff" stroke={INK} strokeWidth="2.6"/>
   <text textAnchor="middle" y="9" fontSize="25" fontWeight="800" fill={INK}>……太亮了</text></g>}
  {t>24.9&&t<25.8&&<text x={cx+74} y={cy-52} fontSize="34" fill={INK}>💢</text>}
  {/* Ctrl+Z keycap */}
  {t>13.95&&t<15.3&&<g transform={`translate(430 ${lerp(640,566,seg(t,13.95,14.25,out))+(t>14.3&&t<14.55?9:0)})`}>
   <polygon points="-86,18 86,18 98,38 -74,38" fill="#cbbfa3" stroke={INK} strokeWidth="2.6"/>
   <polygon points="86,-30 98,-12 98,38 86,18" fill="#e0d4b8" stroke={INK} strokeWidth="2.6"/>
   <rect x="-86" y="-30" width="172" height="60" rx="13" fill="#fffdf6" stroke={INK} strokeWidth="3.4"/>
   <text textAnchor="middle" y="13" fontSize="36" fontWeight="900" fontFamily="monospace" fill={INK}>Ctrl+Z</text></g>}
  <Comic x={590} y={652} text="哐当!" size={46} p={t>7.5&&t<8.5?pop(t,7.5):0}/>
  <Comic x={500} y={330} text="空心入网!" size={52} color="#2ec4b6" p={t>9.55&&t<10.7?pop(t,9.55):0}/>
  <Comic x={372} y={352} text="撤销!" size={48} color="#2ec4b6" p={t>13.85&&t<14.7?pop(t,13.85):0}/>
  {t>13.15&&t<13.85&&<Comic x={cx+64} y={cy-84} text="?" size={52} color="#ff3b30" p={pop(t,13.15)}/>}
  {t>14.8&&t<16.2&&<g transform={`translate(884 196) rotate(-9) scale(${pop(t,14.8)})`} opacity={1-seg(t,15.8,16.2)}>
   <rect x="-92" y="-36" width="184" height="72" rx="9" fill="none" stroke="#2f9e63" strokeWidth="6"/>
   <text textAnchor="middle" y="17" fontSize="44" fontWeight="900" fill="#2f9e63">已修正</text></g>}
  <Comic x={700} y={152} text="饱和度:拉满" size={64} color="#ff2e88" p={t>17.1&&t<18.7?pop(t,17.1):0}/>
  <Comic x={640} y={452} text="卡点!" size={50} color="#ffd21f" p={t>20.5&&t<21.4?pop(t,20.5):0}/>
  {/* export progress */}
  {t>=23.9&&t<26.4&&<g transform={`translate(${t>25.82&&t<26.05?Math.sin(t*200)*5:0} 0)`}>
   <rect x="838" y="292" width="320" height="128" rx="14" fill="#fffdf6" stroke={INK} strokeWidth="3.2"/>
   <text x="998" y="336" textAnchor="middle" fontSize="24" fontWeight="900" fill={INK}>{progress>=100?'导出成功 ✓ 叮!':'正在导出…'}</text>
   <rect x="862" y="354" width="272" height="26" rx="9" fill="#e3d8bf" stroke={INK} strokeWidth="2.2"/>
   <rect x="865" y="357" width={266*clamp(progress/100)} height="20" rx="7" fill="#2ec4b6"/>
   <text x="998" y="374" textAnchor="middle" fontSize="17" fontWeight="900" fontFamily="monospace" fill={INK}>
    {progress>=100?'100%':`${progress.toFixed(progress>99.9?3:progress>99?2:0)}%`}</text></g>}
  <Comic x={796} y={268} text="BONK!" size={84} p={t>25.82&&t<26.7?pop(t,25.82):0} rot={-7}/>
  <Confetti t={t} a={25.9}/><Confetti t={t} a={28.3}/>
 </svg>
 </div>
 {t>25.82&&t<26.0&&<AbsoluteFill style={{background:'#fff',opacity:0.75}}/>}
 </AbsoluteFill>);
};
