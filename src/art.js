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
  // Asymmetric head tilt: the whole head leans harder and shifts toward the
  // lean, the left ear flops while the right stays perked, and the eye on
  // the raised side winks. Nothing about the face is mirrored any more.
  group(
    90 + r * 20,
    132 + 2 * Math.sin(t * 6) + Math.abs(r) * 7,
    () => {
      for (let s of [-1, 1])
        group(
          s * 4,
          s < 0 ? 3 : -2,
          () => {
            path("M25 -37 L54 -72 Q63 -61 60 -15Z", fur, ink, 2.4);
            path("M35 -38 L53 -61 L56 -26Z", "#ef9b97", null);
          },
          s < 0 ? -0.36 + r * 0.5 : -0.07 + r * 0.25,
          s,
          s < 0 ? 0.82 : 1.08,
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
        // Brow spots and blush differ per side; the eye on the side the
        // head tips away from squeezes into a wink arc.
        dot(s * 22, s < 0 ? -21 : -26, s < 0 ? 5 : 6.5, sheet, null, 0, 3.5);
        dot(s * 37, s < 0 ? 16 : 12, s < 0 ? 10 : 6.5, "#f99e99", null, 0, 4.5);
        let wink = (r > 0.07 && s < 0) || (r < -0.07 && s > 0);
        if (wink || t < 13.8 || t > 28.12 || Math.sin(t * 10) > 0.96)
          group(
            s * 22,
            s < 0 ? -3 : -6,
            () => path("M-6 2 Q0 -7 6 1", null, ink, 2.9),
            s * 0.14,
          );
        else {
          dot(s * 22, -4, 4.2, ink, null, 0, 5);
          dot(s * 22 - 1, -6, 1.45, sheet);
        }
      }
      // Muzzle drifts a touch against the lean, tongue lolling off-centre.
      group(-r * 9, 0, () => {
        path("M-6 10 Q0 7 6 10 Q5 15 0 16 Q-5 15 -6 10Z", ink);
        if (t < 13.8 || t > 27)
          path("M-2 22 Q3 37 9 22Z", "#fa8f99", ink, 1.5);
        path("M0 14 V20 Q-4 27 -10 20 M0 20 Q5 27 11 20", null, ink, 2.3);
      });
    },
    r * 1.3,
  );
}
function disco(t) {
  // Weight shifts left-right once a second; the leg opposite the lean kicks
  // out while the planted leg bends under the body, arms counter-swing.
  // At the ending (t > 26.4) the stage deepens: horizon rises, the ball
  // shrinks away, and the dancer performs smaller inside a larger room.
  let sway = Math.sin(t * 6.283),
    lift = { "-1": Math.max(0, sway), "1": Math.max(0, -sway) },
    depth = ease(t, 26.35, 27.1),
    horizon = 185 - 19 * depth,
    ballY = 43 - 9 * depth,
    ballR = 18 - 5.5 * depth,
    charS = 1 - 0.37 * depth,
    charX = 90 + 11 * sway * (1 - 0.35 * depth) - 5 * depth,
    charY = 169 - 15 * depth - 5 * Math.abs(Math.cos(t * 6.283));
  rect(-220, -70, 620, 440, grad(0, 200, "#3d3d78", "#7d5f9e", "#c97f9f"));
  // Back wall: a soft arch of light behind the dancer, dark side wings.
  glow(90, horizon - 62, 128, "#ffd9ec30");
  glow(90, horizon - 40, 74, "#ffe9c93d");
  path(
    "M-220 -70 L16 -70 L44 " + horizon + " L-220 " + horizon + "Z",
    "#2b2952b8",
    null,
  );
  path(
    "M400 -70 L164 -70 L136 " + horizon + " L400 " + horizon + "Z",
    "#2b2952b8",
    null,
  );
  // Beams: nested triangles with a fading gradient, so edges diffuse
  // instead of cutting, and the light dies before it hits the floor.
  for (let i = 0; i < 6; i++) {
    let rgb = i % 2 ? "255,178,226" : "140,200,255";
    group(
      90,
      ballY,
      () => {
        for (let [w, a] of [
          [54, 0.07],
          [37, 0.09],
          [21, 0.12],
        ]) {
          let g = c.createLinearGradient(0, 0, 0, 252);
          g.addColorStop(0, "rgba(" + rgb + "," + a * 2.6 + ")");
          g.addColorStop(0.55, "rgba(" + rgb + "," + a + ")");
          g.addColorStop(1, "rgba(" + rgb + ",0)");
          path("M0 0 L" + -w + " 252 L" + w + " 252Z", g, null);
        }
      },
      (i - 2.5) * 0.47 + sway * 0.1,
    );
  }
  rect(-220, horizon, 620, 320 - horizon, "#2c2747");
  line(-200, horizon, 400, horizon, ink, 2);
  for (let j = 0; j < 8; j++)
    for (let i = -14; i < 14; i++) {
      let y = horizon + j * j * 2.05 * (1 + 0.3 * depth),
        Y = horizon + (j + 1) ** 2 * 2.05 * (1 + 0.3 * depth),
        w = 12 + (y - horizon) * 0.37,
        W = 12 + (Y - horizon) * 0.37;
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
  // Floor falls off into darkness front and back; a warm pool of light
  // sits where the beams land, under the dancer.
  rect(
    -220,
    horizon,
    620,
    320 - horizon,
    grad(horizon, 110, "#251d43b3", "#34234c14", "#1d1538a6"),
  );
  group(90, horizon + 44, () => glow(0, 0, 86, "#ffd9ec3d"), 0, 1, 0.34);
  group(charX, horizon + 52, () => glow(0, 0, 58, "#ffe2b845"), 0, 1, 0.3);
  // Drifting haze: fewer, larger, fainter glows than before.
  for (let i = 0; i < 9; i++) {
    let a = t * 1.4 + i;
    glow(
      rnd(i) * 220 - 20 + Math.sin(a) * 16,
      rnd(i + 96) * 210 + 34,
      26 + rnd(i) * 30,
      i % 2 ? "#fff5e52b" : "#82e0ff33",
    );
  }
  line(90, -6, 90, ballY - ballR, ink, 2);
  group(90, ballY, () => {
    dot(0, 0, ballR, grad(-ballR, ballR * 2, "#faf7ff", "#a698de", "#736bbb"), ink, 2);
    crop(-ballR, -ballR, ballR * 2, ballR * 2, ballR, () => {
      let cell = ballR / 2.6;
      for (let i = 0; i < 6; i++)
        for (let j = -1; j < 6; j++)
          rect(
            -ballR + j * cell + ((t * 23) % cell),
            -ballR + i * cell,
            cell - 0.5,
            cell - 0.6,
            ["#ffdb7e", "#fdf7fe", "#ffffff91", "#aaafff", "#e6d6ee", "#817aac"][
              Math.floor(rnd(i * 6 + j) * 6)
            ],
          );
    });
    dot(0, 0, ballR, null, ink, 2);
  });
  glow(85, ballY - 7, ballR, "#fffbdea8");
  for (let i = 0; i < 12; i++)
    star(
      7 + rnd(i + 19) * 165,
      30 + rnd(i + 42) * 170,
      2 + 5 * (0.5 + 0.5 * Math.sin(t * 7 + i)),
      i % 2 ? sheet : gold,
    );
  // Contact shadow and a smear of reflected colour on the floor.
  dot(charX, charY + 57 * charS, 47 * charS, "#1d173d66", null, 0, 8.5 * charS);
  group(
    charX,
    charY + 60 * charS,
    () => glow(0, 0, 40 * charS, "#e4917240"),
    0,
    1,
    0.26,
  );
  group(
    charX,
    charY,
    () => {
      // Legs first, behind the body: planted leg bent under the weight,
      // free leg kicked out sideways and up, alternating every half cycle.
      for (let s of [-1, 1]) {
        let up = lift[s],
          hipX = s * 17,
          kneeX = s * (25 + 21 * up),
          kneeY = 41 - 15 * up,
          footX = s * (23 + 36 * up),
          footY = 55 - 37 * up * up;
        let leg =
          "M" + hipX + " 23 L" + kneeX + " " + kneeY + " L" + footX + " " + footY;
        path(leg, null, ink, 13.5);
        path(leg, null, "#b35948", 9.5);
        path(leg, null, "#e4917255", 3);
        group(
          footX,
          footY,
          () => {
            box(-11, -5, 24, 11, 4, "#f2e7d5", ink, 1.8);
            line(s * 6, -5, s * 6, 6, "#c96a55", 2.4);
          },
          s * up * 0.55 - 0.06,
        );
        if (up > 0.55)
          group(footX + s * 13, footY - 9, () => star(0, 0, 6, gold), 0, 1, 1, up);
      }
      // Arms counter-swing against the lean: one thrown up, one down-out.
      for (let s of [-1, 1]) {
        let up = 0.5 - 0.5 * s * sway;
        arm(s * 34, -2, s * (55 + 11 * up), 15 - 60 * up, 15 - 24 * up, 5);
      }
      brick("joy", 0, false, false);
    },
    sway * 0.16,
    charS * (0.98 + 0.05 * Math.abs(sway)),
    charS * (1.01 - 0.05 * Math.abs(sway)),
  );
  for (let i = 0; i < 3; i++)
    star(
      41 + i * 47,
      horizon + 16 + 13 * Math.sin(t * 5 + i),
      4 + 3 * Math.cos(i + t * 6),
      gold,
    );
  // Vignette to close the room in around the stage.
  let v = c.createRadialGradient(90, 128, 92, 90, 140, 238);
  v.addColorStop(0, "rgba(18,10,38,0)");
  v.addColorStop(1, "rgba(18,10,38," + (0.3 + 0.16 * depth) + ")");
  rect(-220, -70, 620, 440, v);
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
  // Subtitle banner spanning the full phone width, type sized so the six
  // characters run edge to edge.
  rect(0, 186, 180, 40, grad(186, 40, "#241a3800", "#241a38d9", "#241a3800"));
  line(0, 189, 180, 189, "#ffcf5866", 1.6);
  line(0, 223, 180, 223, "#ffcf5866", 1.6);
  let pulse =
    t >= 13.72 && t < 14.4 ? 1 + 0.05 * Math.exp(-7 * (t - 13.72)) : 1;
  pop(text, 90, 206, 29, "#ffcf58", -0.012, 0.98 * pulse);
  if (t >= 13.72 && t < 14.17)
    path(
      "M146 222 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3",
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
