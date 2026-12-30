import {
  c,
  box,
  group,
  ink,
  red,
  teal,
  sheet,
  gold,
  line,
  star,
  path,
  dot,
  label,
  grad,
  pop,
  crop,
  rect,
  rnd,
} from "./ink.js";
import { thumb } from "./art.js";
import {
  adjustments,
  knob,
  panel,
  clips,
  widths,
  gap,
  cuts,
  land,
  icons,
  pickup,
  joints,
  throws,
  flight,
  beatBtn,
  exportBtn,
  keys,
  u,
  ease,
  arc,
  hand,
  clamp,
  exportLabel,
} from "./rig.js";
import { brick } from "./actor.js";
const names = ["夜景.mp4", "拉面.mp4", "柴犬.mov", "小克蹦迪.mp4"];
export function top(t) {
  box(14, 6, 1252, 704, 14, "#f8f5ed", ink, 2.7);
  box(27, 14, 1226, 41, 9, "#fffefa", ink, 2.2);
  ["#f56b63", "#f9ca64", "#79c796"].forEach((f, i) =>
    dot(44 + 16 * i, 34, 4.7, f, ink, 1.5),
  );
  group(108, 35, () => brick("joy"), -0.08, 0.24);
  label("小克剪辑_最终版_打死不改(3).mp4", 129, 34, 20, ink, "left");
  box(567, 18, 147, 33, 6, "#2f2520", ink, 1.4);
  let n = Math.floor(t * 30 + 0.0001),
    two = (v) => String(v).padStart(2, "0");
  label("00:00:" + two(Math.floor(t)) + ":" + two(n % 30), 640, 34, 19, sheet);
  label("· 已自动保存", 781, 34, 14, "#726962");
  box(994, 21, 60, 26, 5, "#f6f0e4", ink, 1.6);
  label("1080P", 1024, 34, 15);
  const a = t >= 24.16 && t < 26;
  let k = keys(t, [
    [24.16, 0.01],
    [24.3, 0.67],
    [24.55, 0.93],
    [25, 0.99],
    [25.43, 0.9999],
    [25.7, 0.99999],
  ]);
  group(
    ...exportBtn,
    () => {
      box(
        -88,
        -16,
        176,
        32,
        7,
        a ? "#f4eacb" : t >= 26 ? "#80ce83" : "#67c3ba",
        ink,
        2.1,
      );
      if (a)
        crop(-87, -15, k * 174, 30, 5, () => {
          rect(-87, -15, 174, 30, "#ffdd78");
          for (let i = 0; i < 20; i++) {
            let x = i * 12 - 100 + ((t * 40) % 12);
            line(x, -14, x - 20, 14, "#f1c14a81", 5);
          }
        });
      label(
        exportLabel(t),
        0,
        0,
        a ? 16 : 19,
        a ? ink : sheet,
        "center",
        "Pen",
        0.6,
        a ? ink : sheet,
      );
    },
    0,
    t >= 24 && t < 24.35 ? 0.93 : 1,
  );
}
function symbol(i) {
  if (i === 0) {
    let pts = [];
    for (let j = 0; j < 72; j++) {
      let r = j * 0.22;
      pts.push([r * Math.cos(j * 0.21), r * Math.sin(j * 0.21)]);
    }
    for (let [col, l] of [
      [ink, 6],
      [teal, 3],
    ]) {
      c.beginPath();
      pts.forEach((p) => c.lineTo(...p));
      c.strokeStyle = col;
      c.lineWidth = l;
      c.stroke();
    }
    path("M-15 3L-20 15L-7 12Z", teal, ink, 1.4);
  }
  if (i === 1) {
    group(0, 0, () => box(-9, -13, 20, 26, 1, sheet, ink, 1.6), 0.21);
    box(-12, -15, 20, 26, 1, sheet, ink, 1.5);
    for (let k = 0; k < 4; k++) line(-8, k * 5 - 10, 3, k * 5 - 10, ink, 1.2);
  }
  if (i === 2) {
    box(-15, -10, 29, 22, 5, "#9ecbfa", ink, 1.7);
    rect(-19, -3, 37, 6, "#c7a4d6");
    line(-17, -4, -8, -4, "#de606e", 2);
    line(2, 5, 17, 5, "#4946a2", 2);
  }
  if (i === 3) {
    line(4, 4, 15, 15, ink, 6);
    dot(-4, -4, 11, "#ceeeff", ink, 2);
    line(-9, -4, 1, -4);
    line(-4, -9, -4, 1);
  }
  if (i === 4) {
    box(-9, -12, 21, 25, 3, teal, ink, 1.6);
    path("M-3 -7L4 0L-3 7", null, sheet, 3);
    for (let j = 0; j < 3; j++) line(-20, j * 6 - 6, -13, j * 6 - 6, ink, 1.5);
  }
  if (i === 5) {
    box(-10, -14, 22, 21, 4, "#aea8df", ink, 1.5);
    path("M0 5V17M-4 14L0 18L4 14", null, ink, 1.6);
  }
}
export function badge(i, x, y, s = 1) {
  group(
    x,
    y,
    () => {
      dot(1, 2, 15, "#251c2b42");
      dot(0, 0, 14, sheet, ink, 1.9);
      group(0, 0, () => symbol(i), 0, 0.52);
    },
    0,
    s,
  );
}
export function library(t) {
  box(27, 66, 254, 314, 10, "#fffcf5", ink, 2.5);
  let mode = t < 8.42 ? 0 : t < 12 ? 1 : 2;
  ["素材", "转场", "文字"].forEach((n, i) => {
    box(39 + i * 78, 75, 73, 26, 6, i === mode ? gold : "#f4f1e9", ink, 1.5);
    label(n, 76 + i * 78, 88, 15, i === mode ? ink : "#736e6b");
  });
  if (!mode) {
    for (let i = 0; i < 6; i++) {
      let [x, y] = icons[i] || [88 + (i - 4) * 122, 319];
      group(x, y, () => {
        if (i < 4) {
          thumb(i, -53, -32, 106, 62);
          box(24, 11, 26, 16, 4, "#282331b8", null);
          label(["2.4s", "4.6s", "2.4s", "2.8s"][i], 37, 19, 10, sheet);
          label(names[i], 0, 38, 13);
        } else {
          c.setLineDash([4, 5]);
          box(-53, -29, 106, 60, 7, null, "#928676", 1.3);
          c.setLineDash([]);
          label("+", 0, 0, 27, "#928676");
          label("导入素材", 0, 39, 13, "#928676");
        }
      });
    }
  } else if (mode === 1) {
    for (let i = 0; i < 6; i++)
      group(88 + 117 * (i % 2), 143 + 88 * Math.floor(i / 2), () => {
        box(
          -52,
          -31,
          104,
          62,
          6,
          ["#ded9f4", "#d5f5e7", "#f7dbe4", "#d4e7fb", "#fff1c8", "#ece6dd"][i],
          ink,
          1.8,
        );
        group(
          0,
          0,
          () => symbol(i),
          0,
          1,
          1,
          i < 3 && t >= throws[i][1] ? 0.3 : 1,
        );
        label(["旋转", "翻页", "故障", "推近", "滑动", "落下"][i], 0, 40, 14);
      });
  } else {
    ["#fff0cf", "#ffe6ee", "#312b42"].forEach((f, i) =>
      box(40, 117 + 85 * i, 225, 73, 8, f, ink, 1.8),
    );
    pop("前方高能", 152, 152, 26, gold, 0);
    box(84, 220, 136, 37, 19, "#fffdf9", "#de7597", 2);
    label("好耶～", 152, 238, 23, "#d56b91", "center", "Bold");
    c.save();
    c.shadowColor = "#f6b8ff";
    c.shadowBlur = 7;
    label("霓虹 NEON", 152, 325, 22, "#fff6ff", "center", "Bold", 1, "#fff");
    c.restore();
    ["经典", "气泡", "霓虹"].forEach((v, i) =>
      label(v, 62, 131 + 85 * i, 11, i === 2 ? sheet : ink),
    );
  }
}
export function controls(t) {
  let { x, y, w, h } = panel;
  box(x, y, w, h, 10, "#fffcf6", ink, 2.5);
  label("调整", 1017, 94, 23, ink, "left", "Pen", 0.65);
  star(1076, 95, 9);
  line(1014, 114, 1238, 114, "#89796e", 1.3);
  const a = adjustments(t);
  ["闪光", "饱和度", "缩放冲击", "速度"].forEach((n, i) => {
    let [X, Y] = knob(t, i),
      hot = i === 1 && a[i] > 0.97;
    let val = [
      Math.round(a[0] * 100) + "%",
      hot ? "爆表!!" : Math.round(100 + (a[1] - 0.33) * 298.5) + "%",
      Math.round(a[2] * 100) + "%",
      "1.0x",
    ][i];
    label(n, 1017, Y - 24, 18, ink, "left");
    label(
      val,
      1235,
      Y - 24,
      17,
      hot ? "#cc2342" : "#625449",
      "right",
      "Pen",
      hot ? 0.65 : 0,
      "#cc2342",
    );
    box(1020, Y - 4, 214, 8, 4, "#ece8df", ink, 1.7);
    if (X > 1021)
      box(1020, Y - 4, X - 1020, 8, 4, hot ? "#ed3558" : teal, ink, 1.3);
    dot(X, Y, 10, sheet, ink, 2.1);
    dot(X, Y, 1.5, "#715d51");
    if (t > 15.82 && t < 19.42) {
      let h = hand(t);
      if (h && Math.hypot(h[0] - X, h[1] - Y) < 3) dot(X, Y, 11, gold, ink, 2);
    }
  });
}
function tile(i, x, w, t, src = 0) {
  let y = land;
  if (w < 1) return;
  crop(x, y, w, 68, 6, () => {
    let tw = i === 1 ? 110 : i === 3 ? 99 : 85;
    for (let k = 0; k < 4; k++) {
      let z = x + k * tw - src;
      if (z >= x + w) break;
      thumb(i, z, y, tw, 68, 1);
    }
    if (i === 1 && src === 0 && t < 7.3) scrap(cuts[0], y);
    if (i !== 1 || !src) {
      box(
        x + 6,
        y + 5,
        Math.min(76, names[i].length * 9 + 4),
        15,
        4,
        "#fffff3ef",
        null,
      );
      label(names[i], x + 10, y + 12, 11, ink, "left");
    }
  });
  box(x, y, w, 68, 6, null, ink, 2.3);
}
export function scrap(x, y) {
  crop(x, y, 128, 68, 1, () => {
    rect(x, y, 128, 68, "#595250d9");
    for (let i = -10; i < 35; i++)
      line(
        x + i * 7,
        y + 68,
        x + i * 7 + 66,
        y,
        "#eae5d080",
        1 + rnd(i) * 1.5,
        1,
      );
  });
  box(x, y, 128, 68, 2, null, "#786e68", 1.4);
}
export const cursor = (t) =>
  keys(t, [
    [0, 100],
    [5.1, 100],
    [5.51, 286],
    [5.91, 410],
    [7.23, 410],
    [7.46, 390],
    [8.1, 390],
    [9.38, 219],
    [9.65, 270],
    [10.92, 472],
    [11.71, 642],
    [12.33, 678],
    [12.58, 491],
    [15.47, 649],
    [20.1, 712],
    [21, 748],
    [21.66, 766],
    [22.48, 798],
    [23.3, 824],
    [23.9, 842],
    [24.26, 842],
  ]);
function wave(t) {
  let w = 1065 * ease(t, 4.16, 4.66);
  if (!w) return;
  crop(100, 514, w, 39, 6, () => {
    box(100, 514, 1065, 39, 6, "#e5dff8", "#645277", 1.6);
    for (let i = 0; i < 348; i++) {
      let x = 105 + i * 3.02,
        h = i < 46 ? 3 : 5 + Math.abs(Math.sin(i * 0.23)) * 5 + rnd(i) * 5;
      line(x, 538 - h, x, 538 + Math.min(11, h), "#8576b7", 1.6);
    }
    label("♪ bgm_小克.wav", 109, 523, 12, ink, "left");
  });
}
export function timeline(t) {
  box(27, 392, 1226, 308, 10, "#fdfaf4", ink, 2.4);
  if (t < 1.52) return;
  for (let j = 0; j < 3; j++)
    box(
      36,
      441 + j * 47,
      42,
      40,
      6,
      ["#fff0c4", "#d5f1e5", "#e6def9"][j],
      ink,
      2,
    );
  label("T", 57, 462, 21, ink, "center", "Bold");
  path("M51 498 L65 507 L51 516Z", ink);
  label("♪", 57, 554, 19);
  line(88, 427, 1240, 427, ink, 1.4);
  for (let i = 0; i <= 64; i++) {
    let x = 100 + i * 17.7;
    line(x, 427, x, i % 8 ? 422 : 414, "#62574c", i % 8 ? 0.85 : 1.5);
    if (i % 8 === 0) label("0:" + String(i / 4).padStart(2, "0"), x, 405, 13);
  }
  line(80, 580, 1230, 580, "#dbd6d1", 0.8);
  label("−", 56, 676, 18, "#827b75");
  line(72, 676, 151, 676, "#837a72", 1.1);
  dot(106, 676, 4, sheet, "#928883", 1.3);
  label("+", 169, 676, 16, "#827b75");
  label("帧率 30    项目长度  0:10:16", 1234, 676, 12, "#978e84", "right");
  const g = gap(t);
  for (let i = 0; i < 4; i++) {
    let k = ease(t, pickup[i] + 0.28, pickup[i] + 0.45);
    if (i === 1 && t >= 7.3) {
      tile(i, 270, 128, t);
      tile(i, 526 - g, 74, t, 256);
    } else if (k > 0) tile(i, clips[i] - (i >= 2 ? g : 0), widths[i] * k, t);
  }
  wave(t);
  if (t > 12.37) {
    let h = hand(t),
      x = t < 12.55 ? h[0] - 84 : 472,
      y = t < 12.55 ? h[1] - 9 : 401;
    box(x, y, 170, 24, 5, gold, ink, 1.6);
    let s = "前方高能预警";
    if (t >= 13.72 && t < 14.17) s = "前方高能预敬";
    if (t > 14.16 && t < 14.53) s = s.slice(0, 5);
    label(
      "T " + s.slice(0, Math.max(0, 1 + Math.floor((t - 12.68) / 0.18))),
      x + 8,
      y + 12,
      13,
      ink,
      "left",
    );
  }
  throws.forEach(([, a, b], i) => {
    if (t >= b) badge(i, joints[i], 468, 1 + 0.37 * arc(u(t, b, b + 0.21)));
    else if (t >= a) {
      c.save();
      c.setLineDash([3, 5]);
      c.beginPath();
      for (let j = 0; j <= 32; j++)
        c.lineTo(...flight(a + ((b - a) * j) / 32, i));
      c.lineWidth = 1.5;
      c.strokeStyle = "#6f655d";
      c.stroke();
      c.restore();
      badge(i, ...flight(t, i));
    }
  });
  let x = cursor(t);
  line(x, 408, x, 582, "#cb3b54", 2.3);
  group(x, 395, () => path("M-8 0 H8 V10 L0 17 L-8 10Z", "#dc4a5a", ink, 1.6));
  if (t >= 20.2) {
    group(
      ...beatBtn,
      () => {
        box(
          -43,
          -17,
          86,
          34,
          6,
          t > 21.38 && t < 21.78 ? gold : "#fff1ca",
          ink,
          2,
        );
        label("▽ 卡点", 0, 0, 17);
      },
      0,
      t > 21.4 && t < 21.6 ? 0.92 : 1,
    );
    let n = 10 * u(t, 20.51, 21.16) + 25 * u(t, 21.46, 21.78);
    for (let i = 0; i < n; i++)
      group(
        100 + i * 32,
        565,
        () => path("M-7 0 H7 L0 13 Z", gold, ink, 1.6),
        0,
        1 + arc(clamp(n - i)) * 0.45,
      );
  }
}
