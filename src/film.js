import {
  bind,
  c,
  group,
  ink,
  red,
  gold,
  teal,
  sheet,
  label,
  box,
  rect,
  grad,
  texture,
  pop,
  line,
  path,
  star,
  dot,
  rnd,
  dust,
  burst,
  speech,
  crop,
} from "./ink.js";
import {
  keys,
  pose,
  camera,
  hand,
  pickup,
  icons,
  u,
  mix,
  ease,
  arc,
  bump,
  knife,
  cuts,
  hit,
  keyY,
  exportBtn,
} from "./rig.js";
import { actor } from "./actor.js";
import { thumb } from "./art.js";
import { phone } from "./phone.js";
import { library, top, controls, timeline, scrap } from "./editor.js";

function code(t) {
  let k = ease(t, 0.76, 1.03),
    s = 1 - k * 0.68;
  if (k >= 1) return;
  group(
    640 - k * 491,
    343 - k * 311,
    () => {
      box(-322, -94, 648, 201, 11, "#5f534627", null);
      box(-325, -100, 650, 200, 11, sheet, ink, 2.7);
      line(-325, -65, 325, -65, "#817568", 1.4);
      ["#e7595b", gold, "#89b78f"].forEach((v, i) =>
        dot(-304 + i * 16, -82, 5, v, ink, 1.4),
      );
      label("小克.js  —  代码", 0, -81, 15, "#645043");
      let count = Math.floor(57 * u(t, 0.04, 0.66)),
        pos = -258;
      [
        ["const ", "剪辑软件", " = ", "小克", "(代码)"],
        ["剪辑软件", ".画出", "(时间轴, 预览, 面板)"],
        ["小克", ".开工", "()"],
      ].forEach((row, i) => {
        let y = i * 46 - 24;
        label(String(i + 1), -298, y, 21, "#887c74");
        pos = -258;
        for (let j = 0; j < row.length; j++) {
          let str = row[j].slice(0, Math.max(0, count));
          label(
            str,
            pos,
            y,
            29,
            ["#70528f", "#328c89", "#a78132", "#ce5d3b", ink][(i + j) % 5],
            "left",
          );
          pos += c.measureText(str).width;
          count -= row[j].length;
        }
        if (
          (count <= 0 && count + row.join("").length > 0) ||
          (i === 2 && count > 0) ||
          (i === 0 && t < 0.05)
        )
          rect(pos + 2, y - 15, 5, 29, red);
      });
    },
    -0.04 * arc(k),
    s,
    s,
    1 - k * 0.55,
  );
}
function pencil(x, y) {
  group(
    x,
    y,
    () => {
      path("M0 0 L-5 -17 L-5 -65 L5 -65 L5 -17Z", "#f1c45d", ink, 1.6);
      box(-5, -72, 10, 9, 2, "#e7908d", ink, 1.4);
      path("M0 0 L-4 -15 H4Z", "#f0d4a7", ink, 1.4);
      path("M0 0L-2 -6H2Z", ink);
    },
    0.59,
  );
}
function reveal(t, a, b, x, y, w, h, fn) {
  if (t < a) return;
  if (t >= b) return fn();
  let k = u(t, a, b),
    dist = k * (w + h) * 2;
  let [X, Y] =
    dist < w
      ? [x + dist, y]
      : dist < w + h
        ? [x + w, y + dist - w]
        : dist < 2 * w + h
          ? [x + 2 * w + h - dist, y + h]
          : [x, y + 2 * w + 2 * h - dist];
  c.save();
  c.setLineDash([dist, 5000]);
  box(x, y, w, h, 11, null, ink, 2.5);
  c.restore();
  if (k > 0.6) group(0, 0, fn, 0, 1, 1, (k - 0.6) / 0.4);
  pencil(X, Y);
}
function waste(t) {
  if (t > 5.85 && t < 6.53) speech("这段在发呆 zzz", 459, 430, 18);
  for (let i = 0; i < 2; i++) {
    let a = 6.46 + i * 0.46,
      k = u(t, a, a + 0.22);
    if (k > 0) {
      let x = cuts[i],
        y = 407 + 122 * k;
      if (t < a + 0.82)
        line(x, 434, x, Math.min(502, Math.max(434, y)), "#fff7c9", 3.5);
      if (k < 1) {
        group(x, y, () =>
          path("M-9 0 Q-29 -50 0 -82 Q-18 -48 4 -1Z", "#fffdf0aa", ink, 1.4),
        );
        star(x, y, 10, sheet);
      }
      if (t > a + 0.09 && t < a + 0.85)
        pop(
          "唰!",
          x + 18,
          358,
          57,
          "#ed9baf",
          i ? 0.1 : -0.17,
          1.22 * bump(t, a + 0.09, 0.18) * (1 - ease(t, a + 0.6, a + 0.8)),
        );
    }
  }
  if (t < 7.22 || t >= 8.34) return;
  let k = bump(t, 7.22, 0.19) * (1 - ease(t, 8.08, 8.34));
  if (t >= 7.3 && t < 7.47) {
    let p = u(t, 7.3, 7.47);
    group(
      462 + 13 * Math.sin(6 * p),
      465 + 138 * p ** 2 - 47 * arc(p),
      () => scrap(-64, -34),
      p * 3.54 - arc(p) * 1.54,
      1 - p * p * 0.89,
    );
  }
  group(
    460,
    641,
    () => {
      path(
        "M-37 -79 L-30 -2 Q0 6 29 -2 L37 -79Z",
        grad(-77, 78, "#e3e3de", "#acaeae", "#e6e6df"),
        ink,
        2.5,
      );
      for (let i = -2; i <= 2; i++) line(i * 12, -67, i * 10, -9, "#818283", 2);
      dot(0, -80, 39, "#545157", ink, 2.4, 7);
      let open = keys(t, [
        [7.23, 0],
        [7.32, 1],
        [7.4, 1],
        [7.47, 0],
        [7.52, 0.16],
        [7.6, 0],
      ]);
      group(
        38,
        -84,
        () => {
          box(-48, -12, 18, 12, 4, "#bebdbc", ink, 2);
          dot(-38, 0, 42, "#dcdddc", ink, 2.1, 6);
        },
        open * 1.91,
      );
    },
    0,
    k,
    k,
  );
  if (t >= 7.47) {
    let scale = 1.18 * bump(t, 7.47, 0.16) * (1 - ease(t, 7.98, 8.2));
    pop("哐当!", 565, 603, 55, gold, -0.11, scale);
    if (t < 7.67) burst(559, 600, 80, 9);
  }
  if (t >= 7.72 && t < 8.1) speech("逃掉～", 523, 544, 14);
}
function keycap(t) {
  let s = bump(t, 13.73, 0.21) * (1 - ease(t, 15.32, 15.55));
  if (s <= 0) return;
  group(
    293,
    keyY(t),
    () => {
      box(-82, 1, 164, 103, 13, "#d6cec2", ink, 3);
      line(-80, 100, -56, 68);
      line(80, 100, 56, 68);
      box(-68, 0, 136, 78, 11, "#fffef9", ink, 2.7);
      label("Ctrl", -30, 41, 35, ink, "center", "Bold", 0.6);
      line(6, 41, 22, 41, ink, 4.6);
      line(14, 33, 14, 49, ink, 4.6);
      label("Z", 42, 41, 37, ink, "center", "Bold", 0.6);
    },
    0,
    s,
    s,
  );
}
function stamp(t) {
  let k = bump(t, 14.73, 0.21) * (1 - ease(t, 15.35, 15.59));
  if (!k) return;
  group(
    847,
    223,
    () => {
      box(-80, -32, 160, 64, 7, null, "#568f59", 3.7);
      box(-74, -26, 148, 52, 4, null, "#77a66a", 1.4);
      label("已修正", 0, 2, 37, "#609e65", "center", "Bold", 1.1, "#589456");
      for (let i = 0; i < 270; i++)
        rect(-79 + 158 * rnd(i), -32 + 64 * rnd(i + 7), 1.8, 1.7, "#fff9e0c2");
    },
    -0.21,
    k,
    k,
    0.86,
  );
}
function effects(t) {
  let p = pose(t);
  for (let a of [
    1.98, 14.12, 15.64, 20.5, 22.54, 22.92, 23.3, 23.68, 26.37, 28.43,
  ]) {
    if (t >= a && t < a + 0.31) {
      let q = pose(a);
      dust(q.x, q.y, u(t, a, a + 0.31));
    }
  }
  if (t >= 2.16 && t < 2.86) speech("开工!", p.x + 14, 358, 21);
  if (t > 9.57 && t < 10.63)
    pop(
      "空心入网!",
      363,
      330,
      34,
      teal,
      -0.075,
      bump(t, 9.57, 0.25) * (1 - ease(t, 10.42, 10.63)),
    );
  if (t > 13.76 && t < 14.27)
    pop("?", p.x + 11, p.y - 108, 45, gold, 0.12, bump(t, 13.76, 0.14));
  if (t > 14.18 && t < 15.02)
    pop(
      "撤销!",
      p.x + 28,
      294,
      37,
      teal,
      -0.12,
      bump(t, 14.18, 0.25) * (1 - ease(t, 14.8, 15.02)),
    );
  if (t >= 17.24 && t < 18.49)
    pop(
      "饱和度:拉满",
      798,
      89,
      53,
      "#f05280",
      -0.038,
      bump(t, 17.24, 0.21) * (1 - ease(t, 18.23, 18.49)),
    );
  if (t > 17.86 && t < 18.39) speech("……太亮了", 486, 354, 18);
  if (t > 19.65 && t < 20.04) speech("稳了", 505, p.y - 72, 19);
  if (t > 21.65 && t < 22.7)
    pop(
      "卡点!",
      290,
      352,
      35,
      teal,
      -0.09,
      bump(t, 21.65, 0.2) * (1 - ease(t, 22.4, 22.7)),
    );
  if (t >= 25.14 && t < 25.72) speech("···", 930, 352, 26);
  if (t >= 25.78 && t < 26.32) {
    let k = keys(t, [
      [25.76, 0],
      [25.8, 1.38],
      [25.9, 0.72],
      [25.98, 0.92],
      [26.08, 0.78],
      [26.24, 0],
    ]);
    if (t < 25.98) {
      let [x, y] = hit;
      star(x, y, 19, gold);
      burst(x, y, 20, 6);
      burst(925, 357, 82, 10);
    }
    pop("BONK!", 898, 298, 76, gold, -0.18, k);
  }
  if (t >= 26 && t < 26.68) {
    pop(
      "叮!",
      937,
      108,
      42,
      "#77c985",
      0.05,
      bump(t, 26, 0.13) * (1 - ease(t, 26.46, 26.68)),
    );
    burst(...exportBtn, 55, 12);
  }
}
function confetti(t) {
  if (t < 26) return;
  for (let i = 0; i < 54; i++) {
    let k = t - 26 - 0.3 * rnd(i + 51),
      a = 0.72 * (1 - u(k, 2.1, 3.3));
    if (k < 0 || a <= 0) continue;
    let x = 1120 + (rnd(i) * 1270 - 1120) * (1 - Math.exp(-k * 2.5)),
      y =
        33 - (120 + 334 * rnd(i + 12)) * k + (158 + 90 * rnd(i + 81)) * k ** 2;
    group(
      x + 13 * Math.sin(i + k * 6),
      y,
      () =>
        box(
          -3.2,
          -1.6,
          6.5,
          3.2,
          0,
          ["#eb8972", "#79c2b4", "#f7cb61", "#9b89cc"][i % 4],
          ink,
          0.9,
        ),
      i + k * 5,
      1,
      0.5 + Math.abs(Math.sin(k * 6 + i)),
      a,
    );
  }
}
function note(t) {
  let k = bump(t, 26.66, 0.49);
  if (!k) return;
  group(
    224,
    326,
    () => {
      box(-178, -160, 363, 326, 9, "#57442a21", null);
      box(-182, -163, 364, 326, 9, "#fffdf9", ink, 2.8);
      for (let i = 0; i < 8; i++)
        line(-175, -125 + 39 * i, 174, -125 + 39 * i, "#eae2d5", 1.2, 0.25);
      group(0, -160, () => rect(-57, -12, 114, 24, "#f6d16ecc"), 0.048);
      let a = "30 秒剪完，".slice(0, Math.ceil(u(t, 27.03, 27.68) * 7));
      label(a, -151, -88, 36, ink, "left");
      let text = "Opus 5.5";
      crop(-160, -52, 330 * u(t, 27.77, 28.71), 109, 0, () => {
        let x = -154;
        for (let i = 0; i < text.length; i++) {
          let ch = text[i];
          group(
            x,
            19 + 3 * rnd(i),
            () => label(ch, 0, 0, 73, ink, "left", "Latin"),
            rnd(i) * 0.11 - 0.065,
          );
          c.font = "73px Latin";
          x += c.measureText(ch).width + 2;
        }
      });
      crop(-163, 40, 335 * u(t, 28.65, 28.98), 24, 0, () =>
        path("M-160 55 Q-50 33 146 54", null, "#dc6a58", 6),
      );
      label(
        "— 小克收工".slice(0, Math.ceil(6 * u(t, 29, 29.59))),
        -57,
        112,
        31,
      );
      if (t >= 29.56) star(152, 108, 13 * bump(t, 29.56, 0.22));
    },
    -0.034,
    k,
    k,
  );
}
function scene(t) {
  reveal(t, 0.76, 1.04, 14, 6, 1252, 704, () => top(t));
  code(t);
  reveal(t, 0.98, 1.25, 27, 66, 254, 314, () => library(t));
  reveal(t, 1.21, 1.44, 999, 66, 254, 314, () => controls(t));
  reveal(t, 1.34, 1.6, 27, 392, 1226, 308, () => timeline(t));
  if (t > 26.35)
    rect(
      -100,
      -100,
      1600,
      1000,
      "rgba(255,253,247," + 0.74 * ease(t, 26.35, 27) + ")",
    );
  if (t >= 1.04) phone(t);
  for (let i = 0; i < 4; i++) {
    let a = pickup[i];
    if (t >= a && t < a + 0.311) {
      let h = hand(t);
      group(
        ...h,
        () => thumb(i, -51, 1, 102, 57),
        -0.12 * arc(u(t, a, a + 0.31)),
        0.84,
      );
    }
  }
  waste(t);
  keycap(t);
  stamp(t);
  actor(t);
  effects(t);
}
let base;
export function draw(canvas, frame) {
  if (!base) {
    base = document.createElement("canvas");
    base.width = 1280;
    base.height = 720;
  }
  bind(base.getContext("2d"));
  const t = frame / 30,
    [x, y, z] = camera(t);
  rect(0, 0, 1280, 720, grad(0, 720, "#f1eae4", "#f7f1e9", "#eee6df"));
  group(x, y, () => scene(t), 0, z);
  note(t);
  confetti(t);
  texture();
  bind(canvas.getContext("2d"));
  c.save();
  let punch = ease(t, 17, 17.43) * (1 - ease(t, 18.21, 18.59));
  if (punch > 0.002)
    c.filter =
      "saturate(" +
      (1 + punch * 2.1) +
      ") contrast(" +
      (1 + 0.12 * punch) +
      ")";
  c.drawImage(base, 0, 0);
  c.restore();
  if (t >= 26 && t < 26.17)
    rect(
      0,
      0,
      1280,
      720,
      "rgba(255,255,255," + 0.69 * (1 - u(t, 26, 26.17)) + ")",
    );
}
