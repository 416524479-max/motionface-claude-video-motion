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
// RGB channel split: render the painting once offscreen, tint two copies
// red / cyan, then recombine them offset in opposite directions. The subject
// itself fringes and ghosts; there are no horizontal slice strips.
let splitCanvases;
function channelSplit(t, id, k) {
  if (!splitCanvases)
    splitCanvases = [0, 1, 2].map(() => {
      let el = document.createElement("canvas");
      el.width = 180;
      el.height = 274;
      return el;
    });
  let [base, redCopy, cyanCopy] = splitCanvases,
    old = c;
  bind(base.getContext("2d"));
  c.clearRect(0, 0, 180, 274);
  arts[id](t);
  for (let [el, tint] of [
    [redCopy, "#ff1e56"],
    [cyanCopy, "#00e5ff"],
  ]) {
    let g = el.getContext("2d");
    g.globalCompositeOperation = "source-over";
    g.clearRect(0, 0, 180, 274);
    g.drawImage(base, 0, 0);
    g.globalCompositeOperation = "source-in";
    g.fillStyle = tint;
    g.fillRect(0, 0, 180, 274);
    g.globalCompositeOperation = "source-over";
  }
  bind(old);
  let frame = Math.floor(t * 30),
    env = Math.sin(Math.PI * Math.min(1, Math.max(0, k))),
    d = (2.5 + 12 * env) * (0.65 + 0.7 * rnd(frame * 3 + id)),
    jx = (rnd(frame + 11) - 0.5) * 5 * env,
    jy = (rnd(frame + 23) - 0.5) * 4 * env;
  rect(0, 0, 180, 274, "#140f22");
  c.save();
  c.globalCompositeOperation = "screen";
  c.globalAlpha = 0.9;
  c.drawImage(cyanCopy, d + jx, -d * 0.38 + jy);
  c.drawImage(redCopy, -d + jx, d * 0.34 - jy);
  c.restore();
  c.save();
  c.globalAlpha = 0.94;
  c.drawImage(base, jx * 0.4, jy * 0.4);
  c.restore();
  c.save();
  c.globalCompositeOperation = "screen";
  c.globalAlpha = 0.42 * env;
  c.drawImage(redCopy, d * 0.55, -d * 0.2);
  c.drawImage(cyanCopy, -d * 0.55, d * 0.22);
  c.restore();
  // A few chromatic crosses, split the same way, instead of scanlines.
  for (let i = 0; i < 6; i++) {
    let x = 14 + rnd(frame + i * 7) * 152,
      y = 18 + rnd(frame + i * 13 + 4) * 238;
    line(x - 5 - d * 0.4, y, x + 5 - d * 0.4, y, "#ff1e56aa", 1.6);
    line(x - 5 + d * 0.4, y, x + 5 + d * 0.4, y, "#00e5ffaa", 1.6);
    line(x, y - 5, x, y + 5, "#ffffffcc", 1.3);
  }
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
    // Full-bleed whip spin: the painting itself rotates and swells past the
    // screen edges (its backdrop already overdraws the 180x274 box), so the
    // ramen bowl sweeps huge across the whole phone. No shrunken card, no
    // black surround, no concentric rings. The subject swaps at the
    // upside-down midpoint, masked by a warm flash and a motion ghost.
    let k = u(t, 9.63, 10.13),
      spin = k * k * (3 - 2 * k),
      angle = -2 * Math.PI * spin,
      swell = Math.sin(Math.PI * k),
      s = 1 + 0.52 * swell,
      id = spin < 0.5 ? 0 : 1,
      cx = 90 + 13 * Math.sin(2 * Math.PI * k),
      cy = 137 - 11 * swell,
      paint = (a, sc, alpha) =>
        group(cx, cy, () => group(-90, -137, () => arts[id](t)), a, sc, sc, alpha);
    paint(angle + 0.34 * swell, s * 0.97, 0.16 * swell);
    paint(angle, s, 1);
    // Radial speed streaks near the edges, turning with the spin.
    for (let i = 0; i < 14; i++) {
      let a = angle + (i / 14) * 2 * Math.PI,
        r0 = 104 + 22 * rnd(i + 3);
      line(
        90 + Math.cos(a) * r0,
        137 + Math.sin(a) * r0 * 1.35,
        90 + Math.cos(a) * (r0 + 34 * swell),
        137 + Math.sin(a) * (r0 + 34 * swell) * 1.35,
        "rgba(255,226,160," + 0.3 * swell + ")",
        2.2,
      );
    }
    if (swell > 0.55)
      rect(0, 0, 180, 274, "rgba(255,214,150," + 0.16 * (swell - 0.55) + ")");
    return;
  }
  if (t >= 10.86 && t < 11.2) {
    // One big diagonal page turn, top-left to bottom-right. The fold line
    // (x + y = F) sweeps the whole screen; behind it the paper's back is a
    // wide curved band that covers most of the phone at mid-turn, with a
    // curl highlight at the fold, a shaded far edge, bleed-through print,
    // and soft cast shadows on both the revealed dog and the flat page.
    let k = ease(t, 10.86, 11.2),
      F = -14 + 484 * k,
      w = 208 * Math.sin(Math.PI * Math.min(1, k * 1.04)),
      bow = 17 * Math.sin(Math.PI * k),
      band = (hi, lo, bowHi, bowLo) => {
        c.beginPath();
        c.moveTo(hi, 0);
        c.quadraticCurveTo(hi / 2 + bowHi, hi / 2 + bowHi, 0, hi);
        c.lineTo(0, lo);
        c.quadraticCurveTo(lo / 2 - bowLo, lo / 2 - bowLo, lo, 0);
        c.closePath();
      };
    arts[1](t);
    // Cast shadow of the lifted sheet onto the revealed painting.
    if (w > 4) {
      let g = c.createLinearGradient(
        (F - w) / 2,
        (F - w) / 2,
        (F - w - 52) / 2,
        (F - w - 52) / 2,
      );
      g.addColorStop(0, "rgba(43,26,12,0.44)");
      g.addColorStop(1, "rgba(43,26,12,0)");
      band(F - w, F - w - 52, -bow * 1.5, -bow * 1.5);
      c.fillStyle = g;
      c.fill();
    }
    // The still-flat part of the old page, beyond the fold.
    c.save();
    c.beginPath();
    c.moveTo(F, 0);
    c.quadraticCurveTo(F / 2 + bow, F / 2 + bow, 0, F);
    c.lineTo(0, 330);
    c.lineTo(280, 330);
    c.lineTo(280, 0);
    c.closePath();
    c.clip();
    arts[2](t);
    // Fold shadow falling back onto the flat page.
    let gs = c.createLinearGradient(F / 2, F / 2, (F + 40) / 2, (F + 40) / 2);
    gs.addColorStop(0, "rgba(43,26,12,0.38)");
    gs.addColorStop(1, "rgba(43,26,12,0)");
    band(F + 40, F, bow, -bow);
    c.fillStyle = gs;
    c.fill();
    c.restore();
    // The paper back: large, curved, graded from curl highlight to shade.
    if (w > 2) {
      let g = c.createLinearGradient(F / 2, F / 2, (F - w) / 2, (F - w) / 2);
      g.addColorStop(0, "#fff9ea");
      g.addColorStop(0.16, "#f6e7c6");
      g.addColorStop(0.52, "#ecd7ae");
      g.addColorStop(0.84, "#cda878");
      g.addColorStop(1, "#a87e50");
      c.save();
      c.shadowBlur = 20;
      c.shadowColor = "rgba(40,22,8,0.55)";
      c.shadowOffsetX = -7;
      c.shadowOffsetY = -7;
      band(F, F - w, bow, bow * 1.6);
      c.fillStyle = g;
      c.fill();
      c.restore();
      c.save();
      band(F, F - w, bow, bow * 1.6);
      c.clip();
      // Creases running with the curl, and mirrored bleed-through print.
      for (let i = 1; i < 5; i++) {
        let d = F - (w * i) / 5;
        line(d, 0, 0, d, "rgba(150,112,66,0.20)", 5);
      }
      group(
        F / 2 - w / 4,
        F / 2 - w / 4,
        () => label("拉面", 0, 0, 46, "rgba(179,84,63,0.20)", "center", "Bold"),
        -Math.PI / 4,
        -1,
        1,
      );
      c.restore();
      band(F, F - w, bow, bow * 1.6);
      c.lineWidth = 1.6;
      c.strokeStyle = "rgba(122,90,52,0.75)";
      c.stroke();
      // Bright paper-thickness edge right on the fold.
      c.beginPath();
      c.moveTo(F, 0);
      c.quadraticCurveTo(F / 2 + bow, F / 2 + bow, 0, F);
      c.lineWidth = 2.6;
      c.strokeStyle = "rgba(255,252,240,0.9)";
      c.stroke();
    }
    return;
  }
  if ((t >= 11.67 && t < 12.01) || (t > 14.1 && t < 14.23)) {
    let k =
      t < 13 ? u(t, 11.67, 12.01) : u(t, 14.1, 14.23);
    channelSplit(t, t < 11.83 || t > 14 ? 2 : 3, k);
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
