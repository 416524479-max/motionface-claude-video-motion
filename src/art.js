import {
  c,
  ink,
  box,
  sheet,
  line,
  grad,
  glow,
  group,
  star,
  heart,
  label,
  rect,
  path,
  dot,
  red,
  gold,
  rnd,
  pop,
  crop,
} from "./ink.js";
import { brick, arm } from "./actor.js";
import { u, arc, ease, keys } from "./rig.js";
// Portrait paintings use a local 180 x 274 view box. Sides extend into the thumbnail crop.
function night(t) {
  rect(-250, -70, 680, 420, grad(0, 275, "#262648", "#53568e", "#232541"));
  glow(127, 67, 59, "#ffdf8d56");
  for (let i = 0; i < 80; i++) {
    let x = rnd(i * 5) * 580 - 200,
      y = rnd(12 + i) * 154;
    if (i % 12 === 0) star(x, y, 4 + 2 * Math.sin(t * 5 + i), "#fff7d9", null);
    else dot(x, y, 0.5 + rnd(i), sheet);
  }
  group(
    127,
    67,
    () =>
      path(
        "M5 -22 C-7 -11 -3 7 18 8 Q13 22 -2 20 C-25 19 -29 -15 5 -22Z",
        "#ffdb79",
        ink,
        1.7,
      ),
    Math.sin(t * 2) * 0.09,
  );
  let a = (t * 0.67) % 1;
  group(
    110 - 145 * a,
    12 + 97 * a,
    () => {
      line(0, 0, 36, -24, "#fcffed88", 2);
      star(0, 0, 5, sheet, null);
    },
    0,
    1,
    1,
    arc(a),
  );
  for (let j = 0; j < 3; j++)
    for (let i = -6; i < 14; i++) {
      const n = 77 * j + i,
        x = i * 39 + j * 11 + Math.sin(t * 0.8) * j * 3,
        y = 119 + 42 * j + rnd(n) * 58;
      box(
        x,
        y,
        40,
        201,
        1,
        ["#46456c", "#343256", "#252545"][j],
        "#211e35",
        1.8,
      );
      if (i % 3 === 0) {
        rect(x + 9, y - 8, 20, 8, "#272542");
        line(x + 16, y - 8, x + 16, y - 27, "#252039", 1.7);
        dot(x + 16, y - 27, 2, "#ffae90");
      }
      for (let k = 0; k < 36; k++) {
        let r = rnd(k + 43 * n);
        if (r < 0.41) continue;
        rect(
          x + 5 + 11 * (k % 3),
          y + 7 + 13 * Math.floor(k / 3),
          5,
          7,
          r > 0.68 ? "#fce198" : "#8e91b5",
        );
      }
    }
}
function noodles(t) {
  rect(-220, -90, 620, 440, grad(0, 270, "#ffe7a6", "#f8ddaa", "#ffeaac"));
  rect(-220, 192, 620, 170, grad(192, 78, "#d69761", "#f3c287"));
  line(-220, 192, 400, 192, ink, 2);
  for (let i = 0; i < 50; i++) {
    let x = rnd(i) * 500 - 160,
      y = 198 + 84 * rnd(i + 13);
    line(x, y, x + rnd(i + 1) * 64, y, "#a6583639", 1.4, 2);
  }
  for (let i = -4; i < 8; i++) {
    let x = -8 + i * 49;
    box(x, -16, 49, 59, 4, "#485286", ink, 1.7);
    if (i === 1 || i === 2)
      label(i === 1 ? "拉" : "面", x + 25, 24, 22, sheet, "center", "Bold");
    else dot(x + 24, 24, 5, sheet);
  }
  dot(90, 222, 75, "#9e553853", null, 0, 10);
  box(56, 205, 68, 15, 6, sheet);
  path(
    "M11 151 Q15 208 60 216 L120 216 Q161 205 169 151Z",
    grad(151, 68, "#fffdf5", "#fffefa", "#e9d8ce"),
    ink,
    2.7,
  );
  for (let i = 0; i < 17; i++) {
    let a = (i / 16) * Math.PI;
    group(
      90 - 73 * Math.cos(a),
      166 + 25 * Math.sin(a),
      () => path("M-6 1 V-7 H5 V5 H-2 V-1 H1", null, "#d34e46", 1.9),
      0.32 * Math.cos(a),
      0.6 + 0.5 * Math.sin(a),
      1,
    );
  }
  dot(90, 150, 79, sheet, ink, 2.7, 26);
  dot(90, 153, 72, "#99533a", ink, 2, 20);
  for (let i = 0; i < 23; i++) {
    let x = 29 + rnd(i) * 122,
      y = 151 + rnd(i + 22) * 12;
    group(x, y, () => path("M-7 -2 Q0 6 7 -2", null, "#ffcb6c", 2.3));
  }
  group(116, 136, () => box(-12, -18, 24, 38, 1, "#30482d"), -0.16);
  dot(53, 158, 17, sheet, ink, 1.6, 11);
  dot(54, 158, 9, "#ffad30", null, 0, 7);
  dot(63, 141, 18, "#ed967a", ink, 1.4, 8);
  dot(63, 141, 11, "#c96858", null, 0, 4);
  dot(132, 157, 15, sheet, ink, 1.4, 9);
  path(
    "M132 156 q-5 1 0 3 q10 1 7 -4 q-9 -7 -16 1 q-2 5 7 7",
    null,
    "#ee7290",
    2,
  );
  for (let i = 0; i < 9; i++)
    dot(66 + rnd(i) * 38, 161 + rnd(55 + i) * 8, 3, "#799947", "#40523d", 0.9);
  let h = 76 + 23 * Math.sin(t * 4.5),
    x = 94 + 7 * Math.cos(t * 4.5);
  for (let i = -3; i <= 3; i++) {
    let y = h + i * 1.6;
    c.beginPath();
    c.moveTo(x + i * 1.5, y);
    c.bezierCurveTo(x + i * 4, y + 25, 87 + i, 133, 84 + i * 4, 157);
    c.lineWidth = 3.4;
    c.strokeStyle = "#9e672b";
    c.stroke();
    c.strokeStyle = "#ffebad";
    c.lineWidth = 2.25;
    c.stroke();
  }
  for (let i = 0; i < 2; i++) {
    line(x - 2 + i * 4, h + i * 4, 196, 3 + i * 14, ink, 5);
    line(x - 2 + i * 4, h + i * 4, 196, 3 + i * 14, "#c89051", 2.4);
  }
  for (let i = 0; i < 3; i++)
    group(
      55 + i * 28,
      125 - ((t * 27 + i * 14) % 48),
      () => path("M0 0 C-14 -15 16 -21 1 -35", null, "#fffef4ba", 3),
      Math.sin(t * 4 + i) * 0.15,
    );
}
function dog(t) {
  rect(-220, -80, 620, 440, grad(0, 274, "#b7e6de", "#daefe4"));
  for (let i = 0; i < 110; i++)
    dot(rnd(i) * 400 - 85, rnd(i + 46) * 275, 2.1, "#fffdf488");
  for (let i = 0; i < 3; i++) {
    let a = (t * 0.77 + i / 3) % 1;
    group(
      i % 2 ? 25 : 149,
      119 - 82 * a,
      () => heart(0, 0, 11, "#ff89a6"),
      0.17,
      1,
      1,
      arc(a),
    );
  }
  const fur = grad(65, 235, "#f6bc7e", "#e59657", "#cc7644");
  group(
    145,
    211,
    () => {
      path(
        "M-19 0 C32 -9 33 -62 4 -61 Q-26 -60 -13 -34 Q7 -43 3 -29 Q0 -19 -24 -19Z",
        fur,
        ink,
        2.3,
      );
      path(
        "M-13 -34 Q-25 -62 8 -60 Q20 -57 22 -47 L13 -50 L14 -40 Q0 -44 -13 -34",
        "#fffaec",
        null,
      );
    },
    0.33 * Math.sin(t * 10),
  );
  path(
    "M15 302 L17 220 C17 154 143 146 158 211 Q166 240 165 302Z",
    fur,
    ink,
    2.6,
  );
  dot(90, 221, 38, "#fffcf1", null, 0, 44);
  path("M43 185 Q90 201 141 182 L138 174 L45 175Z", "#d9584b", ink, 1.7);
  dot(90, 194, 7, gold, ink, 1.6);
  line(87, 195, 93, 195, ink, 1);
  let r =
    keys(t, [
      [11.1, 0],
      [11.4, 0.17],
      [12, -0.1],
      [12.55, 0.23],
      [13.45, 0.16],
      [13.99, -0.14],
      [14.2, 0.02],
      [15.4, -0.08],
    ]) +
    0.035 * Math.sin(t * 5);
  if (t > 27) r = 0.23 * Math.sin((t - 28) * 8);
  group(
    90,
    132 + 2 * Math.sin(t * 6),
    () => {
      for (let s of [-1, 1])
        group(
          0,
          0,
          () => {
            path("M25 -37 L54 -72 Q63 -61 60 -15Z", fur, ink, 2.4);
            path("M35 -38 L53 -61 L56 -26Z", "#ef9b97", null);
          },
          0,
          s,
          1,
        );
      path(
        "M-60 5 C-61 -29 -41 -53 0 -53 Q60 -53 61 4 Q62 54 0 54 Q-59 54 -60 5Z",
        fur,
        ink,
        2.4,
      );
      path(
        "M-58 7 Q-53 -7 -29 2 Q-13 7 0 5 Q14 6 30 1 Q56 -5 59 11 Q49 54 -1 53 Q-50 53 -58 7",
        "#fffdf4",
        null,
      );
      for (let s of [-1, 1]) {
        dot(s * 22, -24, 6, sheet, null, 0, 3.5);
        dot(s * 36, 14, 8, "#f99e99", null, 0, 4.5);
        if (t < 13.8 || t > 28.12 || Math.sin(t * 10) > 0.96)
          group(s * 22, -5, () => path("M-5 2 Q0 -6 5 2", null, ink, 2.8));
        else {
          dot(s * 22, -4, 4, ink);
          dot(s * 22 - 1, -6, 1.45, sheet);
        }
      }
      path("M-6 10 Q0 7 6 10 Q5 15 0 16 Q-5 15 -6 10Z", ink);
      if (t < 13.8 || t > 27) path("M-5 22 Q0 36 6 22Z", "#fa8f99", ink, 1.5);
      path("M0 14 V20 Q-4 27 -10 20 M0 20 Q5 27 11 20", null, ink, 2.3);
    },
    r,
  );
}
function disco(t) {
  let beat = (t * 2) % 1,
    k = arc(beat),
    b = Math.sin(t * 6.283),
    jump = arc(u(beat, 0.15, 0.9));
  rect(-220, -70, 620, 440, grad(0, 192, "#4b4b88", "#9069a5", "#dc8eaf"));
  for (let i = 0; i < 6; i++) {
    group(
      91,
      41,
      () =>
        path("M0 0 L-49 243 L49 243Z", i % 2 ? "#ffbcec26" : "#99ccff26", null),
      (i - 2.5) * 0.51 + b * 0.18,
    );
  }
  rect(-220, 185, 620, 120, "#302942");
  line(-200, 185, 400, 185, ink, 2);
  for (let j = 0; j < 7; j++)
    for (let i = -14; i < 14; i++) {
      let y = 185 + j * j * 2.05,
        Y = 185 + (j + 1) ** 2 * 2.05,
        w = 12 + (y - 185) * 0.37,
        W = 12 + (Y - 185) * 0.37;
      c.beginPath();
      c.moveTo(90 + i * w, y);
      c.lineTo(90 + (i + 1) * w, y);
      c.lineTo(90 + (i + 1) * W, Y);
      c.lineTo(90 + i * W, Y);
      c.closePath();
      c.fillStyle = [
        "#333562",
        "#839bca",
        "#615891",
        "#4b548c",
        "#efbb70",
        "#342e58",
        "#5e4777",
        "#97b4cc",
      ][(i + 14 + 3 * j + Math.floor(t * 4)) % 8];
      c.fill();
    }
  rect(
    -220,
    185,
    620,
    120,
    grad(185, 99, "#251d43a9", "#34234c18", "#261d4888"),
  );
  for (let i = 0; i < 12; i++) {
    let a = t * 2 + i;
    glow(
      rnd(i) * 220 - 20 + Math.sin(a) * 18,
      rnd(i + 96) * 238 + 31,
      14 + rnd(i) * 21,
      i % 2 ? "#fff5e545" : "#82e0ff57",
    );
  }
  line(90, 0, 90, 29, ink, 2);
  dot(90, 43, 18, grad(23, 38, "#faf7ff", "#a698de", "#736bbb"), ink, 2);
  crop(72, 26, 36, 34, 17, () => {
    for (let i = 0; i < 6; i++)
      for (let j = -1; j < 6; j++)
        rect(
          72 + j * 7 + ((t * 23) % 7),
          26 + i * 6,
          6.5,
          5.6,
          ["#ffdb7e", "#fdf7fe", "#ffffff91", "#aaafff", "#e6d6ee", "#817aac"][
            Math.floor(rnd(i * 6 + j) * 6)
          ],
        );
  });
  dot(90, 43, 18, null, ink, 2);
  glow(85, 36, 18, "#fffbdecb");
  for (let i = 0; i < 12; i++)
    star(
      7 + rnd(i + 19) * 165,
      32 + rnd(i + 42) * 183,
      2 + 5 * (0.5 + 0.5 * Math.sin(t * 7 + i)),
      i % 2 ? sheet : gold,
    );
  dot(90, 216, 49, "#211b435c", null, 0, 8);
  group(
    90 + 6 * b,
    179 - 20 * jump,
    () => {
      for (let s of [-1, 1])
        arm(s * 35, 0, s * (62 + 8 * b), -23 - 24 * k - 13 * b * s, 15, 5);
      brick("joy", 0, false);
    },
    b * 0.1,
    0.97 + 0.1 * Math.cos(beat * 6.28),
    0.96 + 0.12 * jump,
  );
  for (let i = 0; i < 3; i++)
    star(
      41 + i * 47,
      189 + 13 * Math.sin(t * 5 + i),
      4 + 3 * Math.cos(i + t * 6),
      gold,
    );
}
export const arts = [night, noodles, dog, disco];
export function headline(t) {
  let text = "前方高能预警";
  if (t < 16) {
    if (t < 12.68) return;
    if (t < 13.72) text = text.slice(0, 1 + Math.floor((t - 12.68) / 0.18));
    else if (t < 14.17) text = "前方高能预敬";
    else if (t < 14.53) text = "前方高能预";
  }
  pop(text, 90, 197, 26, "#ffcf58", -0.012);
  if (t >= 13.72 && t < 14.17)
    path(
      "M142 213 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3",
      null,
      "#dc3e40",
      2.6,
    );
}
const cache = new Map();
export function thumb(i, x, y, w, h, r = 5) {
  if (!cache.has(i)) {
    let old = c,
      el = document.createElement("canvas");
    el.width = 320;
    el.height = 184;
    bind(el.getContext("2d"));
    group(
      160,
      92,
      () =>
        group(-90, -[142, 139, 124, 129][i], () =>
          arts[i](i === 2 ? 12.5 : 4.4),
        ),
      0,
      [1.36, 1.36, 1.24, 0.92][i],
    );
    bind(old);
    cache.set(i, el);
  }
  crop(x, y, w, h, r, () => c.drawImage(cache.get(i), x, y, w, h));
  box(x, y, w, h, r, null, ink, 1.7);
}
import { bind } from "./ink.js";
