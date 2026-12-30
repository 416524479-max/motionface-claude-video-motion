import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const INK = '#3a3128';
const CREAM = '#f7f1e3';
const ORANGE = '#e07856';
const TEAL = '#7fc8bc';
const PURPLE = '#6b5ca5';
const font = '"Noto Sans CJK SC","PingFang SC","Microsoft YaHei",sans-serif';
const hand = '"Comic Sans MS","Noto Sans CJK SC",cursive';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});

const box: React.CSSProperties = {
  border: `2.5px solid ${INK}`,
  borderRadius: '14px 18px 12px 20px / 18px 12px 20px 14px',
  background: '#fffaf0',
  boxShadow: '2px 3px 0 rgba(58,49,40,.18)',
};

const Crab: React.FC<{x: number; y: number; s?: number; happy?: boolean; armTo?: [number, number]}> = ({x, y, s = 1, happy, armTo}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 92 * s, height: 74 * s, zIndex: 30}}>
    {armTo && (
      <svg style={{position: 'absolute', left: 40 * s, top: 30 * s, overflow: 'visible'}} width={10} height={10}>
        <line x1={0} y1={0} x2={armTo[0] - x - 40 * s} y2={armTo[1] - y - 30 * s} stroke="#c65a3d" strokeWidth={7 * s} strokeLinecap="round" />
        <circle cx={armTo[0] - x - 40 * s} cy={armTo[1] - y - 30 * s} r={8 * s} fill="#f2c14e" stroke={INK} strokeWidth={2} />
      </svg>
    )}
    <div style={{position: 'absolute', inset: '8px 10px 14px', background: ORANGE, border: `3px solid ${INK}`, borderRadius: '16px 20px 14px 18px', boxShadow: '2px 3px 0 rgba(58,49,40,.25)'}}>
      <div style={{position: 'absolute', left: '24%', top: '34%', width: 7 * s, height: happy ? 4 * s : 7 * s, background: INK, borderRadius: 4}} />
      <div style={{position: 'absolute', right: '24%', top: '34%', width: 7 * s, height: happy ? 4 * s : 7 * s, background: INK, borderRadius: 4}} />
      <div style={{position: 'absolute', left: '42%', top: '58%', width: 16 * s, height: 8 * s, borderBottom: `3px solid ${INK}`, borderRadius: '50%'}} />
      <div style={{position: 'absolute', left: '38%', top: -12 * s, fontSize: 15 * s, color: INK, fontFamily: hand, transform: 'rotate(-8deg)'}}>⌒⌒</div>
    </div>
    {[18, 38, 58].map((l) => (
      <div key={l} style={{position: 'absolute', left: l * s, bottom: 0, width: 6 * s, height: 16 * s, background: '#c65a3d', border: `2px solid ${INK}`, borderRadius: 4}} />
    ))}
    <div style={{position: 'absolute', left: -6 * s, top: 26 * s, width: 18 * s, height: 14 * s, background: ORANGE, border: `2.5px solid ${INK}`, borderRadius: '50% 40% 50% 40%'}} />
    <div style={{position: 'absolute', right: -6 * s, top: 26 * s, width: 18 * s, height: 14 * s, background: ORANGE, border: `2.5px solid ${INK}`, borderRadius: '40% 50% 40% 50%'}} />
  </div>
);

const Cat: React.FC<{size?: number}> = ({size = 150}) => (
  <svg width={size} height={size * 1.15} viewBox="0 0 150 172">
    <polygon points="28,52 44,12 68,42" fill="#d98a4b" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <polygon points="122,52 106,12 82,42" fill="#d98a4b" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <ellipse cx="75" cy="78" rx="56" ry="50" fill="#e8a05c" stroke={INK} strokeWidth="4" />
    <ellipse cx="75" cy="96" rx="34" ry="28" fill="#fff3e0" />
    <circle cx="52" cy="72" r="5" fill={INK} /><circle cx="98" cy="72" r="5" fill={INK} />
    <ellipse cx="40" cy="90" rx="10" ry="6" fill="#f2a7a7" opacity=".8" /><ellipse cx="110" cy="90" rx="10" ry="6" fill="#f2a7a7" opacity=".8" />
    <path d="M68 88 Q75 94 82 88 M75 88 L75 96 Q68 102 62 98 M75 96 Q82 102 88 98" stroke={INK} strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M38 128 Q75 108 112 128 L118 168 L32 168 Z" fill="#d98a4b" stroke={INK} strokeWidth="4" />
    <ellipse cx="75" cy="150" rx="24" ry="20" fill="#fff3e0" />
  </svg>
);

const Phone: React.FC<{x: number; y: number; w?: number; children: React.ReactNode; opacity?: number}> = ({x, y, w = 230, children, opacity = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: w * 2.02, opacity, background: '#1c1a24', border: `4px solid ${INK}`, borderRadius: 34, padding: 9, boxShadow: '4px 6px 0 rgba(58,49,40,.22)', zIndex: 12}}>
    <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 26, overflow: 'hidden'}}>{children}</div>
    <div style={{position: 'absolute', top: 16, left: '50%', transform: 'translateX(-50%)', width: 74, height: 20, background: '#1c1a24', borderRadius: 12, zIndex: 5}} />
  </div>
);

const NightCity: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#23204d 0%,#3b3570 55%,#191733 100%)'}}>
    {Array.from({length: 46}).map((_, i) => (
      <div key={i} style={{position: 'absolute', left: `${(i * 37) % 96}%`, top: `${(i * 23) % 58}%`, width: i % 5 === 0 ? 4 : 2, height: i % 5 === 0 ? 4 : 2, borderRadius: '50%', background: '#ffe9a8', opacity: .55 + (i % 4) * .12}} />
    ))}
    <div style={{position: 'absolute', right: 34, top: 52, fontSize: 44, color: '#ffd66e'}}>☾</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: '38%', display: 'flex', alignItems: 'flex-end', gap: 3, padding: '0 6px'}}>
      {[52, 78, 44, 92, 64, 84, 50, 70, 58, 88].map((h, i) => (
        <div key={i} style={{flex: 1, height: `${h}%`, background: '#14122b', borderTop: '2px solid #4a4488', backgroundImage: 'radial-gradient(#ffd66e 1.6px, transparent 1.7px)', backgroundSize: '11px 15px'}} />
      ))}
    </div>
  </div>
);

const Disco: React.FC<{label?: string}> = ({label}) => (
  <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#4a3d8f,#7a5fa8 55%,#2c2456)'}}>
    <div style={{position: 'absolute', left: '50%', top: 54, transform: 'translateX(-50%)', width: 52, height: 52, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%,#fff,#b9c4e8 45%,#6f7fb8)', border: `2px solid ${INK}`}} />
    {label && <div style={{position: 'absolute', top: 128, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900, fontSize: 42, color: '#ffd66e', textShadow: `3px 3px 0 ${INK}`}}>{label}</div>}
    <div style={{position: 'absolute', left: '50%', top: label ? 238 : 190, transform: 'translateX(-50%)'}}><Crab x={-46} y={0} s={1.05} happy /></div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 92, background: 'repeating-conic-gradient(from 0deg at 50% -40%, #3d3480 0 10deg, #5d4fa8 10deg 20deg)', opacity: .85}} />
  </div>
);

const Clips: React.FC<{progress: number}> = ({progress}) => {
  const clips = [
    {w: 190, bg: 'linear-gradient(135deg,#23204d,#4a4488)', t: '夜景.mp4'},
    {w: 150, bg: 'linear-gradient(135deg,#f2c14e,#e07856)', t: '拉面.mp4'},
    {w: 170, bg: 'linear-gradient(135deg,#a8d8c8,#5aa893)', t: '猫头.mp4'},
    {w: 170, bg: 'linear-gradient(135deg,#f6d8a8,#e8a05c)', t: '前方高能'},
    {w: 210, bg: 'linear-gradient(135deg,#4a3d8f,#7a5fa8)', t: '小螃蟹蹦迪.mp4'},
  ];
  let acc = 0;
  return (
    <div style={{position: 'absolute', left: 118, top: 512, display: 'flex', gap: 5, zIndex: 8}}>
      {clips.map((c, i) => {
        const start = acc; acc += c.w + 5;
        const on = clamp((progress * 940 - start) / 130);
        return (
          <div key={i} style={{width: c.w * on, height: 62, overflow: 'hidden', background: c.bg, border: `2.5px solid ${INK}`, borderRadius: 9, color: '#fff', fontFamily: font, fontSize: 15, fontWeight: 700, padding: '5px 9px', boxSizing: 'border-box', whiteSpace: 'nowrap', opacity: on}}>
            {c.t}
            <div style={{marginTop: 8, display: 'flex', gap: 14, opacity: .85}}>{Array.from({length: 6}).map((_, j) => <span key={j}>✦</span>)}</div>
          </div>
        );
      })}
    </div>
  );
};

const Wave: React.FC = () => (
  <div style={{position: 'absolute', left: 118, top: 584, width: 1030, height: 34, display: 'flex', alignItems: 'center', gap: 3, zIndex: 7}}>
    {Array.from({length: 120}).map((_, i) => (
      <div key={i} style={{width: 4, height: 6 + Math.abs(Math.sin(i * 1.7)) * 24, background: '#a79bd8', borderRadius: 3}} />
    ))}
  </div>
);

const Panel: React.FC<{x: number; y: number; w: number; title: string; children: React.ReactNode; opacity?: number}> = ({x, y, w, title, children, opacity = 1}) => (
  <div style={{...box, position: 'absolute', left: x, top: y, width: w, padding: '12px 16px', opacity, zIndex: 10, fontFamily: font}}>
    <div style={{fontWeight: 800, fontSize: 19, color: INK, marginBottom: 10}}>{title}</div>
    {children}
  </div>
);

const Slider: React.FC<{label: string; v: number}> = ({label, v}) => (
  <div style={{marginBottom: 16, fontFamily: font, fontSize: 16, color: INK}}>
    <div style={{display: 'flex', justifyContent: 'space-between'}}><span>{label}</span><span>{Math.round(v)}%</span></div>
    <div style={{position: 'relative', height: 6, background: '#ddd2ba', borderRadius: 4, marginTop: 6}}>
      <div style={{width: `${Math.min(v,100)}%`, height: '100%', background: TEAL, borderRadius: 4}} />
      <div style={{position: 'absolute', left: `calc(${Math.min(v,100)}% - 10px)`, top: -7, width: 20, height: 20, borderRadius: '50%', background: '#fff', border: `2.5px solid ${INK}`}} />
    </div>
  </div>
);

export const ClaudeVideoMotion: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const uiIn = seg(frame, 18, 75);
  const clipsP = seg(frame, 70, 300);
  const phoneMode = t < 8 ? 'night' : t < 11 ? 'ramen' : t < 16.5 ? 'cat' : 'disco';
  const stamp = spring({frame: frame - 405, fps, config: {damping: 11, stiffness: 190}});
  const ctrl = spring({frame: frame - 435, fps, config: {damping: 13, stiffness: 170}});
  const endP = seg(frame, 780, 845);
  const exportP = clamp((t - 22) / 3.4);
  const crabX = interpolate(frame, [60, 300, 480, 660, 820], [210, 300, 250, 330, 1010], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const crabY = interpolate(frame, [60, 660, 820], [448, 448, 520], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const armTarget: [number, number] | undefined =
    t > 3 && t < 10 ? [118 + clipsP * 880, 596] : t >= 16.5 && t < 23 ? [1095, 300 + Math.sin(frame / 18) * 60] : undefined;
  const zoom = interpolate(frame, [0, 120, 420, 700, 900], [1.04, 1, 1.06, 1.02, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: CREAM, fontFamily: font, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 14, border: `3px solid ${INK}`, borderRadius: 22, background: '#fbf6ea', transform: `scale(${zoom})`, transformOrigin: '50% 46%'}}>
        {/* title bar */}
        <div style={{position: 'absolute', left: 18, right: 18, top: 12, height: 46, display: 'flex', alignItems: 'center', gap: 16, borderBottom: `2px solid #d8cdb2`, color: INK}}>
          <span style={{color: '#e07856'}}>●</span><span style={{color: '#f2c14e'}}>●</span><span style={{color: '#7fc8bc'}}>●</span>
          <span style={{fontSize: 19}}>🦀 小螃蟹_最终版_打死不改(3).mp4</span>
          <span style={{marginLeft: 'auto', background: '#4a4238', color: '#fff', borderRadius: 8, padding: '5px 18px', fontVariantNumeric: 'tabular-nums', fontSize: 19}}>
            00:00:{String(Math.floor(t)).padStart(2, '0')}:29
          </span>
          <span style={{fontSize: 16, border: `2px solid ${INK}`, borderRadius: 7, padding: '3px 10px'}}>1080P</span>
          <span style={{background: exportP > 0 && exportP < 1 ? '#f2c14e' : TEAL, border: `2.5px solid ${INK}`, borderRadius: 10, padding: '6px 24px', fontWeight: 800, fontSize: 19}}>
            {exportP >= 1 ? '✓ 已导出' : exportP > 0 ? `渲染中 ${Math.round(exportP * 99)}%` : '⇪ 导出'}
          </span>
        </div>

        {/* materials panel */}
        <div style={{opacity: uiIn * (1 - endP * .75)}}>
          <Panel x={30} y={78} w={218} title="素材">
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10}}>
              {[
                ['linear-gradient(135deg,#23204d,#4a4488)', '夜景'],
                ['linear-gradient(135deg,#f2c14e,#e07856)', '拉面'],
                ['linear-gradient(135deg,#a8d8c8,#5aa893)', '猫头'],
                ['linear-gradient(135deg,#4a3d8f,#7a5fa8)', '蹦迪'],
              ].map(([bg, label]) => (
                <div key={label} style={{height: 72, background: bg, border: `2.5px solid ${INK}`, borderRadius: 10, color: '#fff', fontWeight: 800, padding: 7, boxSizing: 'border-box'}}>{label}</div>
              ))}
              <div style={{height: 62, border: '2.5px dashed #b8ab8d', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, color: '#b8ab8d'}}>+</div>
              <div style={{height: 62, border: '2.5px dashed #b8ab8d', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, color: '#b8ab8d'}}>+</div>
            </div>
          </Panel>

          {/* text styles */}
          <Panel x={30} y={430} w={218} title="文字" opacity={seg(frame, 300, 360)}>
            <div style={{background: '#f6d8a8', border: `2.5px solid ${INK}`, borderRadius: 9, padding: '7px 12px', fontWeight: 900, fontSize: 22, marginBottom: 9}}>前方高能</div>
            <div style={{background: '#f8d7e0', border: `2.5px solid ${INK}`, borderRadius: 9, padding: '7px 12px', fontWeight: 800, fontSize: 20, marginBottom: 9}}>好耶～</div>
            <div style={{background: '#2c2456', color: '#ff8fb5', border: `2.5px solid ${INK}`, borderRadius: 9, padding: '7px 12px', fontWeight: 900, fontSize: 20}}>霓虹 NEON</div>
          </Panel>

          {/* adjust panel */}
          <Panel x={1015} y={78} w={218} title="调整 ✦" opacity={seg(frame, 150, 220)}>
            <Slider label="闪光" v={interpolate(frame, [480, 660], [20, 90], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
            <Slider label="饱和度" v={interpolate(frame, [480, 660], [60, 118], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
            <Slider label="暗纹冲击" v={interpolate(frame, [480, 660], [10, 71], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
            <Slider label="速度" v={50} />
          </Panel>
        </div>

        {/* phone preview */}
        <Phone x={525} y={74} w={218} opacity={uiIn}>
          {phoneMode === 'night' && <NightCity />}
          {phoneMode === 'ramen' && (
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#f6d8a8,#e8a05c)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{fontSize: 34, fontWeight: 900, color: INK}}>拉面</div>
              <div style={{fontSize: 104}}>🍜</div>
              <div style={{fontFamily: hand, fontSize: 22, color: INK}}>嗦——</div>
            </div>
          )}
          {phoneMode === 'cat' && (
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#cdeee4,#a8d8c8)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 58}}>
              <div style={{alignSelf: 'flex-start', marginLeft: 26, fontSize: 30}}>💗</div>
              <Cat size={168} />
              <div style={{marginTop: 4, background: '#f2c14e', border: `3px solid ${INK}`, borderRadius: 10, padding: '4px 16px', fontWeight: 900, fontSize: 27, color: INK}}>前方高能预警</div>
            </div>
          )}
          {phoneMode === 'disco' && <Disco label={t > 26 ? '拿捏了！' : undefined} />}
        </Phone>
        <div style={{position: 'absolute', left: 585, top: 532, fontSize: 24, color: INK, opacity: uiIn}}>⏮ ▶ ⏭</div>

        {/* stamp + ctrl+z */}
        {t > 13.4 && t < 19 && (
          <div style={{position: 'absolute', left: 790, top: 205, transform: `rotate(-9deg) scale(${stamp})`, border: '5px solid #4d9a6a', color: '#4d9a6a', borderRadius: 12, padding: '8px 26px', fontSize: 46, fontWeight: 900, background: 'rgba(255,255,255,.55)', zIndex: 25}}>已修正</div>
        )}
        {t > 14.4 && t < 19 && (
          <div style={{position: 'absolute', left: 205, top: 585, transform: `translateY(${(1 - ctrl) * 70}px) scale(${0.7 + ctrl * 0.3})`, background: '#fff', border: `4px solid ${INK}`, borderRadius: 16, boxShadow: '0 7px 0 #b8ab8d', padding: '14px 34px', fontSize: 44, fontWeight: 900, color: INK, zIndex: 26}}>Ctrl+Z</div>
        )}
        {t > 6.4 && t < 9.6 && (
          <div style={{position: 'absolute', left: 560, top: 452, fontSize: 54, fontWeight: 900, color: '#c65a3d', textShadow: `3px 3px 0 #fff`, transform: 'rotate(-6deg)', zIndex: 25}}>唰！唰！</div>
        )}

        {/* timeline */}
        <div style={{position: 'absolute', left: 24, right: 24, top: 486, height: 150, borderTop: `2.5px solid ${INK}`, opacity: uiIn, background: 'rgba(255,250,240,.65)'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', padding: '4px 90px 0 110px', fontSize: 15, color: '#8a7c62', fontVariantNumeric: 'tabular-nums'}}>
            {['0:00', '0:04', '0:08', '0:12', '0:16', '0:20', '0:24', '0:28'].map((s) => <span key={s}>{s}</span>)}
          </div>
          {[['T', '#f6d8a8'], ['▶', '#cdeee4'], ['♪', '#f8d7e0']].map(([icon, bg], i) => (
            <div key={icon} style={{position: 'absolute', left: 18, top: 26 + i * 42, width: 44, height: 36, background: bg, border: `2.5px solid ${INK}`, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 19, color: INK}}>{icon}</div>
          ))}
        </div>
        <div style={{opacity: uiIn}}><Clips progress={clipsP} /><Wave /></div>
        <div style={{position: 'absolute', left: 118 + clamp(t / 30) * 1030, top: 492, width: 3, height: 132, background: '#d84a4a', zIndex: 20, opacity: uiIn}}>
          <div style={{position: 'absolute', top: -9, left: -8, width: 18, height: 18, background: '#d84a4a', transform: 'rotate(45deg)', border: `2px solid ${INK}`}} />
        </div>

        <Crab x={crabX} y={crabY} s={t > 26 ? 1.15 : 1} happy={t > 26} armTo={armTarget} />

        {/* end card */}
        {endP > 0 && (
          <div style={{position: 'absolute', left: 70, top: 150, width: 360, height: 300, background: '#fff', border: `3px solid ${INK}`, borderRadius: '10px 16px 12px 18px', boxShadow: '4px 6px 0 rgba(58,49,40,.2)', padding: '42px 40px', boxSizing: 'border-box', transform: `translateX(${(1 - endP) * -420}px) rotate(-1.5deg)`, zIndex: 28}}>
            <div style={{position: 'absolute', top: -16, left: 130, width: 110, height: 32, background: 'rgba(242,193,78,.75)', transform: 'rotate(-2deg)'}} />
            <div style={{fontFamily: hand, fontSize: 34, color: INK}}>30 秒剪完，</div>
            <div style={{fontFamily: hand, fontSize: 62, fontWeight: 700, whiteSpace: 'nowrap', color: INK, marginTop: 26}}>Opus 5.5</div>
            <svg width="280" height="22"><path d="M4 14 Q140 2 276 12" stroke="#d84a4a" strokeWidth="6" fill="none" strokeLinecap="round" /></svg>
            <div style={{fontFamily: hand, fontSize: 21, color: '#8a7c62', marginTop: 18}}>rendered with Remotion</div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
