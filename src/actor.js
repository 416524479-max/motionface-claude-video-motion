import {
  c,
  box,
  dot,
  group,
  grad,
  line,
  path,
  star,
  ink,
  red,
  sheet,
  gold,
  paint,
} from "./ink.js";
import { pose, hand, knife, knifeAngle, ease } from "./rig.js";
export function arm(x, y, X, Y, bend = 0, r = 5.2) {
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo((x + X) / 2, (y + Y) / 2 + bend, X, Y);
  paint(null, ink, r * 2 + 3.8);
  paint(null, red, r * 2);
  paint(null, "#e4917255", r * 0.58);
  dot(X, Y, r + 1, red, ink, 1.8);
}
export function brick(
  face = "watch",
  spec = 0,
  arms = true,
  legs = true,
  blink = [0, 0],
  headTilt = 0,
) {
  if (legs)
    for (let s of [-1, 1]) {
      box(s * 25 - 9, 20, 17, 23, 2, "#b35948", ink, 2);
      line(s * 25, 27, s * 25, 42, ink, 1.6);
    }
  if (arms) for (let s of [-1, 1]) box(s * 43 - 10, -1, 20, 12, 2, red, ink, 2);
  path(
    "M-41 -25 Q-42 -29 -38 -29 L39 -28 Q42 -28 42 -25 L42 25 Q42 29 38 29 L-39 28 Q-42 28 -42 25Z",
    grad(-29, 58, "#dc816c", "#ce705d", "#c96755"),
    ink,
    2.3,
  );
  line(-38, -25, 36, -25, "#eda388", 1.4, 0.4);
  line(-38, 25, 39, 26, "#a55341", 1.5);
  // Eyes and shades tilt together as the head; blink closes each eye
  // independently so the finale wink reads on one side only.
  group(0, -4, () => {
    for (let s of [-1, 1]) {
      let x = s * 14,
        y = 0,
        b = blink[s < 0 ? 0 : 1] || 0;
      if (b > 0.55)
        group(x, y, () => path("M-4 0 Q0 2.5 4 0", null, ink, 3.3));
      else if (face === "stars") star(x, y, 11 * (1 - 0.6 * b), gold);
      else if (face === "joy") {
        group(x, y, () =>
          path(`M-4 2 Q0 ${-7 * (1 - b)} 4 2`, null, ink, 3.3),
        );
        dot(x + s * 7, 10, 6, "#f4938a", null, 0, 3);
      } else if (face === "wince")
        group(x, y, () => path("M4 -5 L-3 0 L4 5", null, ink, 3), 0, s, 1);
      else if (face === "angry" || face === "flat")
        line(
          x - 4,
          y + (face === "flat" ? 0 : s * 1.5),
          x + 4,
          y - (face === "flat" ? 0 : s * 1.5),
          ink,
          4.6,
        );
      else {
        dot(
          x,
          y,
          3.3,
          ink,
          null,
          0,
          Math.max(0.8, (face === "wow" ? 8 : 6) * (1 - b)),
        );
        if (b < 0.3) dot(x - 0.6, y - 2, 1.1, sheet);
        if (face === "wow") line(x - 4, y - 12, x + 4, y - 12, ink, 1.7);
      }
    }
    if (spec > 0) {
      group(
        0,
        spec < 1 ? -42 * (1 - spec) : -26 * (spec - 1),
      () => {
        for (let s of [-1, 1]) {
          group(s * 14, 0, () => {
            path(
              "M-14 -7 L14 -7 L10 5 Q8 9 4 9 L-6 9 Q-12 7 -14 -7Z",
              "#211d26",
              ink,
              2,
            );
            line(-3, -5, -10, 4, "#fcf1d9", 1.6);
            line(2, -5, -3, 2, "#fcf1d9", 1.3);
          });
        }
        line(-32, -7, 32, -7, ink, 3);
      },
      -0.05,
      1,
      1,
        Math.min(1, spec * 3),
      );
    }
  }, headTilt);
}
export function actor(t) {
  if (t < 1.48) return;
  const p = pose(t),
    h = hand(t, p),
    cut = t >= 6.12 && t < 7.58;
  if (h) {
    let dir = h[0] < p.x ? -1 : 1;
    arm(
      p.x + dir * 32,
      p.y - 39 * p.sy,
      h[0],
      h[1],
      cut ? -14 : t > 15.68 && t < 19.72 ? 8 : t > 28 ? -1 : 21,
    );
    if (cut) {
      let [x, y] = knife(t);
      group(
        x,
        y,
        () => {
          path("M-21 -20 L5 -7 L0 0 L-22 -9Z", "#e4e1dc", ink, 1.8);
          box(-46, -8, 34, 13, 4, "#fac653", ink, 2);
          line(-39, -2, -20, -2, ink, 2);
          dot(-32, -2, 6, red, ink, 1.8);
        },
        knifeAngle(t),
      );
    }
  }
  if (t > 26 && t < 26.37)
    for (let s of [-1, 1])
      arm(p.x + 36 * s, p.y - 40, p.x + s * 61, p.y - 85, 10);
  const endS = 1 + 0.42 * ease(t, 26.4, 27.1);
  group(
    p.x,
    p.y - 43 * p.sy * endS,
    () => {
      brick(p.face, p.spec, !h, true, p.blink, p.headTilt);
      if (t > 25.17 && t < 25.78)
        path("M-43 -22 Q-57 -6 -45 -6 Q-34 -6 -43 -22Z", "#93dbf2", ink, 1.5);
    },
    p.rot,
    p.sx * endS,
    p.sy * endS,
  );
}
