// Time is seconds. Sample every property directly, so parallel rendering and scrubbing agree.
export const clamp = (x) => Math.max(0, Math.min(1, x)),
  mix = (a, b, k) => a + (b - a) * k;
export const u = (t, a, b) => clamp((t - a) / (b - a)),
  smooth = (k) => k * k * (3 - 2 * k);
export const ease = (t, a, b) => smooth(u(t, a, b)),
  arc = (k) => 4 * k * (1 - k);
export const bump = (t, start, len = 0.32) => {
  const a = u(t, start, start + len);
  return 1 - Math.exp(-6 * a) * Math.cos(10 * a);
};
export function keys(t, points) {
  let last = points[0];
  for (let p of points) {
    if (t < p[0]) return mix(last[1], p[1], ease(t, last[0], p[0]));
    last = p;
  }
  return last[1];
}
export function follow(t, points) {
  return [1, 2].map((i) =>
    keys(
      t,
      points.map((p) => [p[0], p[i]]),
    ),
  );
}
export const cuts = [398, 526],
  land = 434;
export const icons = [
  [88, 144],
  [210, 144],
  [88, 232],
  [210, 232],
];
export const clips = [100, 270, 600, 770],
  widths = [170, 330, 170, 200];
export const pickup = [2.32, 2.88, 3.39, 3.92];
export const gap = (t) => 128 * ease(t, 7.59, 7.82);
export const joints = [270, 472, 642],
  exportBtn = [1156, 34],
  beatBtn = [1195, 566];
export const adjustments = (t) => [
  0.7 * ease(t, 16.08, 16.62),
  0.33 +
    0.67 * ease(t, 16.99, 17.41) -
    0.6166666666666667 * ease(t, 18.23, 18.58),
  0.6 * ease(t, 18.94, 19.38),
  0.5,
];
export function knob(t, i) {
  return [1020 + 214 * adjustments(t)[i], 156 + 60 * i];
}
export function camera(t) {
  const z = keys(t, [
    [0, 1],
    [2.24, 1],
    [2.85, 1.19],
    [5, 1.19],
    [5.72, 1.29],
    [7.87, 1.29],
    [8.4, 1.23],
    [12, 1.23],
    [12.7, 1.31],
    [15.36, 1.31],
    [16.14, 1.28],
    [19.7, 1.28],
    [20.42, 1.05],
    [23.31, 1.05],
    [23.94, 1.28],
    [26.2, 1.28],
    [26.96, 1],
  ]);
  let x = keys(t, [
    [0, 0],
    [2.24, 0],
    [2.85, -12],
    [7.87, -12],
    [8.45, 0],
    [12, 0],
    [12.75, -149],
    [15.36, -149],
    [16.14, -354],
    [19.7, -354],
    [20.42, -58],
    [23.31, -58],
    [23.94, -354],
    [26.2, -354],
    [26.96, 0],
  ]);
  let y = keys(t, [
    [0, 0],
    [2.24, 0],
    [2.85, -80],
    [5, -80],
    [5.72, -173],
    [7.87, -173],
    [8.42, -89],
    [12, -89],
    [12.75, -85],
    [15.36, -85],
    [16.14, -1],
    [19.7, -1],
    [20.42, -55],
    [23.31, -55],
    [23.94, -5],
    [26.2, -5],
    [26.96, 0],
  ]);
  const j = Math.exp(-12 * Math.abs(t - 25.81));
  return [x + j * 7 * Math.sin(100 * t), y + j * 5 * Math.cos(84 * t), z];
}
export const keyY = (t) => 414 + 14 * arc(u(t, 14.1, 14.35));
export const panel = { x: 999, y: 66, w: 254, h: 314 };
export const hit = [panel.x, panel.y + panel.h];
export function pose(t) {
  let x = keys(t, [
    [0, 190],
    [5, 190],
    [5.63, 195],
    [12.8, 195],
    [13.83, 195],
    [14.13, 293],
    [15.24, 293],
    [15.63, 486],
    [19.97, 486],
    [20.51, 560],
    [22.13, 560],
    [23.66, 925],
    [25.59, 925],
    [25.71, 915],
    [25.8, hit[0] - 44],
    [26.01, 924],
    [26.4, 924],
    [27.07, 1020],
    [28.12, 1020],
    [28.42, 1085],
  ]);
  let y = land,
    rot = 0,
    sx = 1,
    sy = 1;
  if (t < 2) y = mix(-25, land, u(t, 1.48, 1.98) ** 2);
  let face = "watch",
    spec = 0;
  if (t < 1.96) face = "wow";
  else if (t < 2.18) face = "stars";
  else if (t < 2.66 || (t > 4.46 && t < 5)) face = "joy";
  if (
    (t >= 5.65 && t < 7.31) ||
    (t > 12.65 && t < 13.8) ||
    (t > 16 && t < 17.5)
  )
    face = "angry";
  if (
    (t > 7.77 && t < 8.19) ||
    (t > 9.6 && t < 10) ||
    (t > 14.72 && t < 15.4) ||
    (t > 19.3 && t < 21.2) ||
    (t > 21.7 && t < 24.56) ||
    t >= 26
  )
    face = "joy";
  if (t >= 13.77 && t < 14.1) face = "wow";
  if ((t >= 14.1 && t < 14.36) || (t >= 24.7 && t < 26)) face = "flat";
  if ((t > 17.47 && t < 17.8) || (t > 25.74 && t < 25.95)) face = "wince";
  if ((t > 21.43 && t < 21.71) || (t > 23.93 && t < 24.32)) face = "stars";
  if (t >= 17.5)
    spec = keys(t, [
      [17.5, 0.05],
      [17.8, 1],
      [19, 1],
      [19.34, 2],
    ]);
  const jump = (a, b, h, tilt = 0) => {
    let k = u(t, a, b);
    y -= h * arc(k);
    rot += tilt * arc(k) * (2 * k - 1);
  };
  if (t >= 13.8 && t < 15.64)
    y = mix(land, keyY(t), ease(t, 13.8, 14.1) * (1 - ease(t, 15.25, 15.64)));
  jump(13.82, 14.12, 78, 0.55);
  jump(15.25, 15.64, 97, -0.5);
  jump(19.98, 20.5, 104, 0.52);
  for (let i = 0; i < 4; i++)
    jump(22.16 + i * 0.38, 22.54 + i * 0.38, 43 + 8 * i, 0.4);
  jump(25.71, 25.99, 24, 0.2);
  jump(26, 26.37, 51);
  jump(28.12, 28.43, 56, -0.4);
  for (const a of [
    1.98, 14.12, 15.64, 20.5, 22.54, 22.92, 23.3, 23.68, 26.37, 28.43,
  ]) {
    let k = t - a;
    if (k >= 0 && k < 0.25) {
      let p = Math.cos(k * 27) * Math.exp(-12 * k);
      sx += p * 0.19;
      sy -= p * 0.33;
    }
  }
  for (const a of [13.82, 15.25, 19.98, 22.16, 25.71, 26, 28.12]) {
    let p = arc(u(t, a - 0.13, a));
    sx += 0.11 * p;
    sy -= 0.21 * p;
  }
  rot += keys(t, [
    [25.54, 0],
    [25.7, -0.13],
    [25.8, -0.39],
    [25.97, 0.07],
    [26.08, 0],
  ]);
  y += 92 * (ease(t, 20.2, 20.5) - ease(t, 23.35, 23.68));
  if (t >= 26.4) y += ease(t, 26.4, 27) * 156;
  if (t > 28.42) rot = 0.055 * Math.sin(t * 12);
  return { x, y, rot, sx, sy, face, spec };
}
// Knife tip, hand target, disc flight and UI targets all live in editor space.
export function knife(t) {
  for (let i = 0; i < 2; i++) {
    let a = 6.46 + 0.46 * i;
    if (t >= a && t < a + 0.27)
      return [cuts[i], mix(407, 529, u(t, a, a + 0.22))];
  }
  return follow(t, [
    [6.09, 237, 397],
    [6.32, 353, 366],
    [6.46, 398, 407],
    [6.73, 398, 529],
    [6.855, 526, 373],
    [6.92, 526, 407],
    [7.19, 526, 529],
    [7.35, 259, 382],
  ]);
}
export const throws = [
  [8.77, 9.12, 9.64, 88, 143],
  [9.9, 10.23, 10.86, 205, 143],
  [10.88, 11.1, 11.69, 88, 231],
];
export function flight(t, i) {
  let [, a, b, x, y] = throws[i],
    k = u(t, a, b);
  return [
    mix(x, joints[i], k),
    mix(y, 468, k) - arc(k) * (i === 0 ? 129 : 205),
  ];
}
export function hand(t, p = pose(t)) {
  const rest = [p.x + 44, p.y - 42],
    move = (a, b, start, end) =>
      follow(t, [
        [a, ...start],
        [b, ...end],
      ]);
  if (t >= 2 && t < 4.55) {
    let i = pickup.findLastIndex((v) => t >= v);
    if (i < 0) return move(2, 2.32, [132, 315], icons[0]);
    let a = pickup[i],
      b = a + 0.31,
      k = ease(t, a, b),
      dst = [clips[i] + widths[i] * 0.5, land + 7];
    if (t <= b)
      return [
        mix(icons[i][0], dst[0], k),
        mix(icons[i][1], dst[1], k) - arc(k) * 35,
      ];
    return move(b, pickup[i + 1] ?? 4.55, dst, icons[i + 1] ?? rest);
  }
  if (t >= 4.93 && t < 5.72)
    return follow(t, [
      [4.93, ...rest],
      [5.1, 100, 405],
      [5.51, 286, 405],
      [5.72, ...rest],
    ]);
  if (t >= 6.12 && t < 7.36) {
    let [x, y] = knife(t), a = 0.56;
    return [x - 32 * Math.cos(a) + 2 * Math.sin(a), y - 32 * Math.sin(a) - 2 * Math.cos(a)];
  }
  if (t >= 8.16 && t < 8.74)
    return follow(t, [
      [8.16, ...rest],
      [8.37, 156, 88],
      [8.51, 156, 88],
      [8.74, ...rest],
    ]);
  for (let [a, b, , x, y] of throws)
    if (t >= a - 0.14 && t < b + 0.21)
      return follow(t, [
        [a - 0.14, ...rest],
        [a, x, y],
        [b, x, y],
        [b + 0.21, ...rest],
      ]);
  if (t > 11.72 && t < 12.61)
    return follow(t, [
      [11.72, ...rest],
      [11.94, 235, 88],
      [12.14, 235, 88],
      [12.27, 140, 160],
      [12.55, 556, 410],
      [12.61, ...rest],
    ]);
  if (t >= 15.71 && t < 19.71)
    return follow(t, [
      [15.71, ...rest],
      [16.08, ...knob(t, 0)],
      [16.72, ...knob(t, 0)],
      [16.99, ...knob(t, 1)],
      [18.64, ...knob(t, 1)],
      [18.94, ...knob(t, 2)],
      [19.41, ...knob(t, 2)],
      [19.71, ...rest],
    ]);
  if (t > 21.19 && t < 21.83)
    return follow(t, [
      [21.19, ...rest],
      [21.42, ...beatBtn],
      [21.57, ...beatBtn],
      [21.83, ...rest],
    ]);
  if (t > 23.74 && t < 24.45)
    return follow(t, [
      [23.74, ...rest],
      [24, ...exportBtn],
      [24.19, ...exportBtn],
      [24.45, ...rest],
    ]);
  if (t >= 28.32)
    return [p.x + 65 + 16 * Math.sin(t * 16), p.y - 78 + 9 * Math.cos(t * 16)];
  return null;
}

export function exportLabel(t) {
  if (t >= 26) return "完成 ✓";
  if (t < 24.16) return "⇧  导出";
  if (t >= 25.7) return "渲染中 99.999%";
  if (t >= 25.43) return "渲染中 99.99%";
  const k = keys(t, [[24.16,0.01],[24.5,0.93],[25,0.99],[25.43,0.9999],[25.7,0.99999]]);
  return "渲染中 " + Math.min(99, Math.floor(k * 100 + 1e-8)) + "%";
}
