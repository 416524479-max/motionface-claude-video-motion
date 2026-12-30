// All coordinates are in the 1280 x 720 artwork plane, except inside a local group.
export let c;
export const bind = (ctx) => {
  c = ctx;
  c.lineCap = c.lineJoin = "round";
};
export const ink = "#302425",
  sheet = "#fffdf6",
  gold = "#f7cf58",
  red = "#d4735d",
  teal = "#65beb5";
export const rnd = (i) => {
  let a = Math.sin(i * 73.492 + 43.18) * 16417.29;
  return a - Math.floor(a);
};
export function group(x, y, fn, r = 0, s = 1, sy = s, a = 1) {
  c.save();
  c.translate(x, y);
  c.rotate(r);
  c.scale(s, sy);
  c.globalAlpha *= Math.min(1, Math.max(0, a));
  fn();
  c.restore();
}
export function paint(f, d = ink, l = 2.1, p = null) {
  if (f) {
    c.fillStyle = f;
    p ? c.fill(p) : c.fill();
  }
  if (d && l > 0) {
    c.strokeStyle = d;
    c.lineWidth = l;
    p ? c.stroke(p) : c.stroke();
  }
}
export function path(data, f = null, d = ink, l = 2) {
  paint(f, d, l, new Path2D(data));
}
export function line(x, y, u, v, d = ink, l = 2, b = 0) {
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(
    (x + u) / 2 - b * (v - y) * 0.006,
    (y + v) / 2 + b * (u - x) * 0.006,
    u,
    v,
  );
  paint(null, d, l);
}
export function dot(x, y, r, f, d = null, l = 1.8, ry = r) {
  c.beginPath();
  c.ellipse(x, y, r, ry, 0, 0, Math.PI * 2);
  paint(f, d, l);
}
export function rect(x, y, w, h, f) {
  c.fillStyle = f;
  c.fillRect(x, y, w, h);
}
export function crop(x, y, w, h, r, fn) {
  c.save();
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.clip();
  fn();
  c.restore();
}
// Slightly bowed edges, independent of playback order.
export function box(x, y, w, h, r = 5, f = sheet, d = ink, l = 2.1) {
  const a = Math.min(1.9, w / 48, h / 24),
    q = Math.min(r, h / 2, w / 2),
    X = x + w,
    Y = y + h;
  c.beginPath();
  c.moveTo(x + q, y);
  c.bezierCurveTo(x + w * 0.36, y - a, X - w * 0.27, y + a, X - q, y);
  c.quadraticCurveTo(X + 0.5, y, X, y + q);
  c.bezierCurveTo(X - a, y + h * 0.34, X + a, Y - h * 0.24, X, Y - q);
  c.quadraticCurveTo(X, Y, X - q, Y);
  c.bezierCurveTo(X - w * 0.3, Y + a, x + w * 0.2, Y - 0.5 * a, x + q, Y);
  c.quadraticCurveTo(x - 0.4, Y, x, Y - q);
  c.bezierCurveTo(x + 0.6 * a, y + h * 0.75, x - a, y + h * 0.36, x, y + q);
  c.quadraticCurveTo(x, y, x + q, y);
  c.closePath();
  paint(f, d, l);
}
export function grad(y, h, ...colors) {
  let g = c.createLinearGradient(0, y, 0, y + h);
  colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
  return g;
}
export function glow(x, y, r, color) {
  let g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "#ffffff00");
  dot(x, y, r, g);
}
export function label(
  str,
  x,
  y,
  size = 16,
  fill = ink,
  align = "center",
  family = "Pen",
  sw = 0,
  stroke = ink,
) {
  c.font = size + "px " + family + ", Pen, sans-serif";
  c.textBaseline = "middle";
  c.textAlign = align;
  if (sw) {
    c.lineWidth = sw;
    c.strokeStyle = stroke;
    c.strokeText(str, x, y);
  }
  c.fillStyle = fill;
  c.fillText(str, x, y);
}
export function pop(str, x, y, size, fill = gold, r = -0.055, s = 1) {
  if (s <= 0) return;
  group(
    x,
    y,
    () => {
      let w = size * 0.16;
      label(
        str,
        2,
        w * 0.58,
        size,
        "#281f30",
        "center",
        "Bold",
        w * 1.52,
        "#281f30",
      );
      label(str, 0, 0, size, fill, "center", "Bold", w, "#2b1f28");
      label(str, 0, 0, size, fill, "center", "Bold", size * 0.025, fill);
    },
    r,
    s,
  );
}
export function star(x, y, r, f = gold, d = ink) {
  group(
    x,
    y,
    () =>
      path("M0 -12 Q2 -3 9 0 Q2 2 0 12 Q-2 3 -9 0 Q-2 -2 0 -12Z", f, d, 1.5),
    0,
    r / 11,
  );
}
export function heart(x, y, r, f = "#f285a1") {
  group(
    x,
    y,
    () =>
      path(
        "M0 9 C-4 5 -13 -4 -7 -9 Q-3 -12 0 -6 Q6 -14 9 -6 Q11 0 0 9Z",
        f,
        ink,
        1.6,
      ),
    -0.14,
    r / 9,
  );
}
export function speech(str, x, y, size = 19) {
  c.font = size + "px Pen";
  let w = c.measureText(str).width + 22;
  group(
    x,
    y,
    () => {
      box(-w / 2, -size - 22, w, size + 13, 8, sheet, ink, 2.2);
      path("M-7 -11 L2 0 L7 -11", sheet);
      label(str, 0, -size * 0.5 - 15, size);
    },
    -0.026,
  );
}
export function dust(x, y, a) {
  if (a <= 0 || a >= 1) return;
  for (let i = 0; i < 8; i++) {
    let s = (1 - a ** 2) * (0.35 + rnd(i) * 0.9),
      u = x + (i % 2 ? 1 : -1) * (15 + (32 + rnd(i) * 40) * Math.sqrt(a));
    group(
      u,
      y - 3 - a * rnd(i + 4) * 24,
      () => {
        path(
          "M-10 4 Q-17 2 -12 -7 Q-6 -18 4 -13 Q11 -12 11 -5 Q20 -1 12 5 Q2 9 -10 4Z",
          grad(-10, 18, "#fffef7", "#e9e6dd"),
          ink,
          1.2,
        );
      },
      rnd(i) - 0.5,
      s,
      s,
      1 - a * 0.56,
    );
  }
}
export function burst(x, y, r, n = 9) {
  for (let i = 0; i < n; i++)
    group(
      x,
      y,
      () => line(r * 0.7, 0, r * (1 + rnd(i) * 0.4), 0, ink, 2.2),
      (i * 6.28) / n,
    );
}
let paper;
export function texture() {
  if (!paper) {
    paper = document.createElement("canvas");
    paper.width = paper.height = 512;
    let p = paper.getContext("2d"),
      data = p.createImageData(512, 512);
    for (let i = 0; i < 512 ** 2; i++) {
      let t = rnd(i);
      data.data.set(
        t > 0.5 ? [255, 250, 232, t * 20] : [62, 30, 7, t * 30],
        i * 4,
      );
    }
    p.putImageData(data, 0, 0);
    p.strokeStyle = "#b4946652";
    p.lineWidth = 0.58;
    for (let i = 0; i < 550; i++) {
      let x = 512 * rnd(i * 2),
        y = 512 * rnd(i * 2 + 1);
      p.beginPath();
      p.moveTo(x, y);
      p.lineTo(x + 4 * rnd(i), y - 2);
      p.stroke();
    }
  }
  rect(0, 0, 1280, 720, c.createPattern(paper, "repeat"));
}
