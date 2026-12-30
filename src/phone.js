import { brick } from "./actor.js";
import {
  c,
  bind,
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
import { arts, headline } from "./art.js";
import { u, arc, ease, keys, adjustments } from "./rig.js";
let focus;
function outOfFocus(t) {
  if (!focus) {
    let el = document.createElement("canvas");
    el.width = 180;
    el.height = 274;
    let old = c;
    bind(el.getContext("2d"));
    arts[1](5.95);
    bind(old);
    focus = el;
  }
  c.save();
  c.filter = "grayscale(85%) blur(5px)";
  c.drawImage(focus, -9, -12, 198, 298);
  c.restore();
  rect(0, 0, 180, 274, "#574c424f");
  for (let i of [-1, 1])
    for (let j of [-1, 1])
      group(
        90 + i * 67,
        135 + j * 54,
        () => {
          path("M0 20V0H20", null, ink, 4);
          path("M0 20V0H20", null, sheet, 2.7);
        },
        0,
        -i,
        -j,
      );
  group(
    90,
    120,
    () => {
      c.beginPath();
      c.arc(0, 0, 15, 0, 5);
      c.lineWidth = 4;
      c.strokeStyle = sheet;
      c.stroke();
    },
    t * 8,
  );
  pop(
    "对焦中" + ".".repeat(1 + (Math.floor(6 * t) % 3)),
    90,
    155,
    19,
    sheet,
    0,
  );
}
function content(t) {
  if (t < 2.5) return;
  if (t >= 26.64) {
    let i = t < 27.37 ? 0 : t < 27.88 ? 1 : t < 28.42 ? 2 : 3;
    arts[i](t);
    if (i === 2) headline(t);
    if (i === 3)
      pop(
        "拿捏了!",
        86,
        94,
        32,
        gold,
        -0.05,
        keys(t, [
          [28.42, 0.1],
          [28.57, 1.15],
          [28.7, 1],
        ]),
      );
    return;
  }
  if (t >= 5.84 && t < 7.28) return outOfFocus(t);
  if (t >= 9.63 && t < 10.13) {
    let k = u(t, 9.63, 10.13),
      s = 0.12 + 0.88 * Math.abs(Math.cos(Math.PI * k));
    rect(0, 0, 180, 274, "#241f32");
    group(
      90,
      137,
      () => {
        for (let i = 1; i < 5; i++) {
          c.beginPath();
          c.arc(0, 0, i * 26 + 10, 0, 4);
          c.strokeStyle = "#f9e19499";
          c.lineWidth = 1.4;
          c.stroke();
        }
        crop(-90 * s, -137 * s, 180 * s, 274 * s, 4, () =>
          group(-90 * s, -137 * s, () => arts[k < 0.5 ? 0 : 1](t), 0, s),
        );
      },
      k * 2 * Math.PI,
    );
    return;
  }
  if (t >= 10.86 && t < 11.2) {
    let k = ease(t, 10.86, 11.2),
      D = 466 * (1 - k),
      a = Math.max(0, D - 274),
      b = Math.min(180, D);
    arts[2](t);
    c.save();
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(D, 0);
    c.lineTo(0, D);
    c.closePath();
    c.clip();
    arts[1](t);
    const g = c.createLinearGradient(D / 2 - 44, D / 2 - 44, D / 2, D / 2);
    g.addColorStop(0, "#c5ab80");
    g.addColorStop(0.56, "#fffef7");
    g.addColorStop(1, "#fff");
    c.beginPath();
    c.moveTo(a, D - a);
    c.quadraticCurveTo(a - 10, D - b - 10, b, D - b);
    c.lineTo(a, D - a);
    c.fillStyle = g;
    c.shadowBlur = 9;
    c.shadowColor = "#28190b";
    c.fill();
    c.lineWidth = 1;
    c.strokeStyle = ink;
    c.stroke();
    c.restore();
    return;
  }
  if ((t >= 11.67 && t < 12.01) || (t > 14.1 && t < 14.23)) {
    for (let j = 0; j < 9; j++)
      crop(0, j * 31, 180, 32, 0, () =>
        group((rnd(j + Math.floor(t * 30)) - 0.5) * 34, 0, () => {
          arts[t < 11.83 || t > 14 ? 2 : 3](t);
          rect(-60, 0, 300, 280, j % 2 ? "#00fffb29" : "#ff165034");
        }),
      );
    return;
  }
  let id =
    t < 5.34
      ? 0
      : t < 9.39
        ? 1
        : t < 10
          ? 0
          : t < 11
            ? 1
            : t < 11.83
              ? 2
              : t < 12.35
                ? 3
                : t < 15.48
                  ? 2
                  : 3;
  const [flash, , zoom] = adjustments(t);
  let s = 1 + zoom * 0.25 * Math.pow(1 - ((t * 2) % 1), 3);
  group(90, 137, () => group(-90, -137, () => arts[id](t)), 0, s);
  if (id === 2) headline(t);
  if (id === 3 && flash > 0)
    rect(
      0,
      0,
      180,
      274,
      "rgba(255,239,229," + flash * 0.32 * Math.pow(1 - ((t * 2) % 1), 4) + ")",
    );
}
function social() {
  rect(0, 173, 180, 101, grad(173, 101, "#14112700", "#15112bca"));
  dot(158, 53, 13, "#edc6a0", sheet, 1);
  group(158, 53, () => brick("joy"), 0, 0.196);
  dot(158, 66, 5, "#ea4960");
  label("+", 158, 66, 9, sheet);
  heart(158, 89, 9);
  label("10.2w", 158, 104, 9, sheet, "center", "Pen", 2);
  box(149, 121, 18, 12, 5, sheet, ink, 1);
  for (let i = 0; i < 3; i++) dot(154 + i * 4, 127, 1.1, ink);
  label("2333", 158, 142, 9, sheet, "center", "Pen", 2);
  path(
    "M147 167 Q148 157 159 157 V152 L169 161 L159 167 V163 Q152 163 147 167Z",
    sheet,
    ink,
    1.1,
  );
  label("分享", 158, 177, 9, sheet, "center", "Pen", 2);
  label("@小克 · Opus 5.5", 9, 239, 11, sheet, "left", "Pen", 1.8);
  label("#AI剪辑  #卡点  #code2video", 9, 255, 8.5, sheet, "left", "Pen", 1.3);
}
export function phone(t) {
  let k = ease(t, 26.36, 27.02),
    s =
      (1 + 0.68 * k) *
      keys(t, [
        [1, 0.04],
        [1.23, 1.04],
        [1.35, 1],
      ]);
  group(
    640 - 38 * k,
    214 + 148 * k,
    () => {
      box(-96, -144, 195, 296, 25, "#291f2426", null);
      box(-97, -148, 194, 296, 24, "#252126", ink, 2.5);
      box(-94, -145, 188, 290, 22, "#19171b", "#57504d", 1.3);
      for (let y of [-65, -35]) box(-100, y, 3, 21, 1, ink, null);
      box(97, -42, 3, 33, 1, ink, null);
      group(-90, -137, () => {
        crop(0, 0, 180, 274, 17, () => {
          content(t);
          if (t >= 26.64) group(0, 0, social, 0, 1, 1, k);
        });
        box(0, 0, 180, 274, 17, null, "#171317", 2);
        box(74, 6, 32, 10, 5, "#161619", null);
      });
    },
    0,
    s,
  );
  if (t > 1.25 && t < 26.56)
    group(640, 376, () => {
      dot(0, 0, 10, sheet, ink, 1.3);
      if (t < 5.28 || (t > 7.28 && t < 9.44))
        path("M-3 -5 L5 0 L-3 5Z", ink, null);
      else {
        line(-2, -4, -2, 4, ink, 2);
        line(2, -4, 2, 4, ink, 2);
      }
      for (let i of [-1, 1])
        group(
          i * 31,
          0,
          () => path("M-5 -5L3 0L-5 5Z M5 -5V5", ink, ink, 1.3),
          0,
          i,
          1,
        );
    });
}
