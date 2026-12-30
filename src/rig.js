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
// Snappier hauling rhythm: by 3.00s clip 2 is already settling on the
// timeline and the hand is most of the way back for clip 3.
export const pickup = [2.14, 2.64, 3.14, 3.64];
export const carry = 0.25;
export const gap = (t) => 128 * ease(t, 7.59, 7.82);
export const joints = [270, 472, 642],
  exportBtn = [1156, 34],
  beatBtn = [1195, 566];
// Saturation maps 100% -> 0.33 and 300% -> 1, so 225% is 0.75 and
// ~111% is 0.36685. It hits 225% at 17.00, bursts past full (1.04) at
// 17.50, settles at 1, then is dragged back to ~111% by 18.50.
// Zoom impact passes 22% (0.22) at 19.00 on its way to 0.6.
export const adjustments = (t) => [
  0.7 * ease(t, 16.06, 16.34),
  keys(t, [
    [16.55, 0.33],
    [17, 0.75],
    [17.5, 1.04],
    [17.78, 1],
    [18.15, 1],
    [18.5, 0.36685],
  ]),
  keys(t, [
    [18.78, 0],
    [19, 0.22],
    [19.38, 0.6],
  ]),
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
    [26.08, 1.28],
    [26.5, 1],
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
    [26.08, -354],
    [26.5, 0],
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
    [26.08, -5],
    [26.5, 0],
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
    // Beat hops land with the left foot (x - 25) on a yellow marker
    // (markers sit at 100 + 32i): 548, 644, 740, 836, then 900.
    [20.51, 573],
    [22.16, 573],
    [22.54, 669],
    [22.92, 765],
    [23.3, 861],
    [23.68, 925],
    [25.59, 925],
    [25.71, 915],
    [25.8, hit[0] - 44],
    [26.01, 924],
    [26.4, 924],
    [27.07, 960],
    [28.12, 960],
    [28.42, 1020],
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
  // blink is [left, right] eyelid closure 0..1 for actor.js; the finale
  // is a single-eye wink peaking at 29.50 while waving.
  let blink = [0, 0];
  for (const a of [3.05, 5.85, 8.9, 12.9, 15.9, 20.9, 24.9, 27.6]) {
    let v = arc(u(t, a, a + 0.16));
    blink = [Math.max(blink[0], v), Math.max(blink[1], v)];
  }
  blink[1] = Math.max(blink[1], arc(u(t, 29.34, 29.66)));
  let headTilt = keys(t, [
    [0, 0],
    [2.2, 0.06],
    [4.4, -0.05],
    [5.6, 0],
    [13.9, 0.18],
    [14.4, -0.12],
    [15.6, 0],
    [17.5, -0.15],
    [18.6, 0.1],
    [19.7, 0],
    [21.5, 0.08],
    [23.7, -0.06],
    [24.4, 0],
    [26.4, 0.1],
    [28.4, -0.14],
    [29.5, -0.18],
    [30, -0.1],
  ]);
  if (t > 28.42) headTilt += 0.03 * Math.sin(t * 12);
  // Body lean with weight: toward the clip being hauled, back during
  // knife windup then through the cut, and counter-leaning (losing
  // balance) against the slider drag, worst at the saturation burst.
  const lean = (points, shift) => {
    let v = keys(t, points);
    rot += v;
    x += v * shift;
  };
  lean(
    [
      [2, 0],
      [2.14, -0.06],
      [2.39, 0.12],
      [2.64, -0.08],
      [2.89, 0.14],
      [3.14, -0.06],
      [3.39, 0.16],
      [3.64, -0.05],
      [3.89, 0.18],
      [4.2, 0],
    ],
    55,
  );
  lean(
    [
      [6.09, 0],
      [6.42, -0.1],
      [6.58, 0.16],
      [6.68, 0.2],
      [6.92, -0.12],
      [7.03, 0.18],
      [7.15, 0.22],
      [7.47, 0.05],
      [7.62, 0],
    ],
    45,
  );
  lean(
    [
      [15.7, 0],
      [16.55, -0.04],
      [17, -0.13],
      [17.5, -0.2],
      [17.8, -0.12],
      [18.15, -0.08],
      [18.5, 0.13],
      [18.78, 0.04],
      [19, -0.07],
      [19.41, -0.1],
      [19.71, 0],
    ],
    70,
  );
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
  jump(23.75, 24.15, 55, 0.3);
  jump(25.71, 25.99, 24, 0.2);
  jump(26, 26.37, 51);
  jump(28.12, 28.43, 56, -0.4);
  // Smaller impact squash where a hauled clip slams down and where each
  // knife stroke bottoms out.
  for (const a of [...pickup.map((v) => v + carry), 6.58, 7.03]) {
    let k = t - a;
    if (k >= 0 && k < 0.22) {
      let p = Math.cos(k * 27) * Math.exp(-12 * k);
      sx += p * 0.09;
      sy -= p * 0.15;
    }
  }
  for (const a of [
    1.98, 14.12, 15.64, 20.5, 22.54, 22.92, 23.3, 23.68, 24.15, 26.37, 28.43,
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
  // Feet drop from the clip track (land) onto the audio track so they
  // stand on the yellow beat markers at y=565 through 21-24s, then hop
  // back up to the clip track for the export press.
  y += 131 * (ease(t, 20.2, 20.5) - ease(t, 23.75, 24.15));
  if (t >= 26.4) y += ease(t, 26.4, 27) * 156;
  if (t > 28.42) rot = 0.055 * Math.sin(t * 12);
  return { x, y, rot, sx, sy, face, spec, blink, headTilt };
}
// Knife tip, hand target, disc flight and UI targets all live in editor space.
// One angle source for the blade in actor.js and the gripping hand below,
// so the hand never leaves the handle while the swing tilts.
export const knifeAngle = (t) =>
  keys(t, [
    [6.09, 0.56],
    [6.42, 0.3],
    [6.58, 0.78],
    [6.68, 0.95],
    [6.92, 0.32],
    [7.03, 0.8],
    [7.15, 0.98],
    [7.32, 0.45],
    [7.58, 0.56],
  ]);
export function knife(t) {
  // Per-segment easing: wind up slowly, accelerate through the cut
  // ("in"), then decelerate through the follow-through ("out") so the
  // blade carries inertia past the bottom of each stroke. Cut 1 bottoms
  // out at 6.58 below the clip track; cut 2 passes under the waveform
  // (514-553) at 7.03 and swings on to y=606, flicking the waste toward
  // the bin so it lands at 7.47.
  const pts = [
    [6.09, 237, 397, "out"],
    [6.28, 352, 318, "smooth"],
    [6.42, cuts[0], 344, "in"],
    [6.58, cuts[0], 545, "out"],
    [6.68, 410, 572, "smooth"],
    [6.84, 498, 326, "smooth"],
    [6.92, cuts[1], 340, "in"],
    [7.03, cuts[1], 578, "out"],
    [7.15, 512, 606, "smooth"],
    [7.32, 458, 578, "out"],
    [7.47, 330, 452, "smooth"],
    [7.58, 261, 411, "smooth"],
  ];
  let last = pts[0];
  for (let p of pts) {
    if (t < p[0]) {
      let k = u(t, last[0], p[0]),
        e =
          last[3] === "in"
            ? k ** 2.2
            : last[3] === "out"
              ? 1 - (1 - k) ** 3
              : smooth(k);
      return [mix(last[1], p[1], e), mix(last[2], p[2], e)];
    }
    last = p;
  }
  return [last[1], last[2]];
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
    if (i < 0) return move(2, pickup[0], [132, 315], icons[0]);
    let a = pickup[i],
      b = a + carry,
      dst = [clips[i] + widths[i] * 0.5, land + 7];
    if (t <= b) {
      // Heavy haul: a small dip as the weight is taken, then a surge
      // that overshoots the clip centre by ~3% before settling on it.
      let k = u(t, a, b),
        f = smooth(k) + 0.16 * arc(k);
      return [
        mix(icons[i][0], dst[0], f),
        mix(icons[i][1], dst[1], smooth(k)) -
          arc(k) * 30 +
          9 * arc(u(t, a, a + 0.09)),
      ];
    }
    // Press the clip home until the carried thumbnail hands over to the
    // timeline tile (a + 0.31), then whip back for the next one.
    if (t <= a + 0.31) return dst;
    let next = pickup[i + 1] ?? 4.55,
      target = icons[i + 1] ?? rest,
      k = u(t, a + 0.31, next),
      f = 1 - (1 - k) ** 3;
    return [
      mix(dst[0], target[0], f),
      mix(dst[1], target[1], f) - arc(k) * 22,
    ];
  }
  if (t >= 4.93 && t < 5.72)
    return follow(t, [
      [4.93, ...rest],
      [5.1, 100, 405],
      [5.51, 286, 405],
      [5.72, ...rest],
    ]);
  if (t >= 6.12 && t < 7.58) {
    let [x, y] = knife(t),
      a = knifeAngle(t);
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
  // Contact windows cover every adjustment move: saturation is already
  // being dragged at 16.55 so it can reach 225% by 17.00.
  if (t >= 15.71 && t < 19.71)
    return follow(t, [
      [15.71, ...rest],
      [16.02, ...knob(t, 0)],
      [16.38, ...knob(t, 0)],
      [16.55, ...knob(t, 1)],
      [18.58, ...knob(t, 1)],
      [18.78, ...knob(t, 2)],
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
  // The hand stays pressed on export through 67% at 24.30, releasing
  // only at 24.35.
  if (t > 23.74 && t < 24.62)
    return follow(t, [
      [23.74, ...rest],
      [24, ...exportBtn],
      [24.35, ...exportBtn],
      [24.62, ...rest],
    ]);
  if (t >= 28.32)
    return [p.x + 80 + 28 * Math.sin(t * 9), p.y - 98 + 12 * Math.cos(t * 9)];
  return null;
}

export function exportLabel(t) {
  if (t >= 26) return "完成 ✓";
  if (t < 24.16) return "⇧  导出";
  if (t >= 25.7) return "渲染中 99.999%";
  if (t >= 25.43) return "渲染中 99.99%";
  const k = keys(t, [[24.16,0.01],[24.3,0.67],[24.55,0.93],[25,0.99],[25.43,0.9999],[25.7,0.99999]]);
  return "渲染中 " + Math.min(99, Math.floor(k * 100 + 1e-8)) + "%";
}
