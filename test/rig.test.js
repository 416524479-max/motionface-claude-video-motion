import test from "node:test";
import assert from "node:assert/strict";
import {
  knife,
  cuts,
  icons,
  pickup,
  clips,
  widths,
  land,
  knob,
  camera,
  pose,
  hand,
  flight,
  throws,
  joints,
  gap,
  keyY,
  beatBtn,
  exportBtn,
  hit,
  exportLabel,
} from "../src/rig.js";
import { cursor } from "../src/editor.js";
function near(a, b, epsilon = 1e-5) {
  assert.equal(a.length, b.length);
  a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < epsilon, a + " vs " + b));
}
test("900 poses have deterministic, finite camera and actor coordinates", () => {
  for (let f = 0; f < 900; f++) {
    const t = f / 30,
      p = pose(t);
    assert.deepEqual(p, pose(t));
    assert.ok(
      [...camera(t), p.x, p.y, p.sx, p.sy, p.rot, ...(hand(t) || [])].every(
        Number.isFinite,
      ),
    );
    assert.ok(p.sx > 0 && p.sy > 0);
  }
});
test("each pickup reaches the matching icon and the center of its own clip", () => {
  pickup.forEach((a, i) => {
    near(hand(a), icons[i]);
    near(hand(a + 0.31), [clips[i] + widths[i] / 2, land + 7]);
  });
  for (let f = 153; f <= 165; f++) near(hand(f / 30), [cursor(f / 30), 405]);
});
test("knife tip crosses the full height of both edges of the waste", () => {
  for (let i of [0, 1]) {
    let a = 6.46 + 0.46 * i;
    let samples = Array.from({ length: 7 }, (_, k) =>
      knife((Math.ceil(a * 30) + k) / 30),
    );
    assert.ok(samples[0][1] < land && samples.at(-1)[1] > land + 68);
    for (let [x] of samples) assert.equal(x, cuts[i]);
  }
  assert.equal(gap(8), cuts[1] - cuts[0]);
});
test("the three discs start in the hand and end at separate cut boundaries", () => {
  assert.deepEqual(joints, [clips[1], clips[2] - gap(8), clips[3] - gap(8)]);
  throws.forEach(([, a, b], i) => {
    near(flight(a, i), hand(a));
    near(flight(b, i), [joints[i], land + 34]);
  });
});
test("feet descend with keycap, hand stays on each moving knob and both buttons", () => {
  for (let f = 424; f < 457; f++) near([pose(f / 30).y], [keyY(f / 30)]);
  [
    [16.08, 16.72],
    [16.99, 18.64],
    [18.94, 19.41],
  ].forEach(([a, b], i) => {
    for (let f = Math.ceil(a * 30); f <= Math.floor(b * 30); f++)
      near(hand(f / 30), knob(f / 30, i));
  });
  near(hand(21.5), beatBtn);
  near(hand(24.1), exportBtn);
});
test("the rotated body reaches the panel at the BONK frame", () => {
  const { x, y, rot, sx, sy } = pose(25.8);
  const corner = [
    x + 42 * sx * Math.cos(rot) - 28 * sy * Math.sin(rot),
    y - 43 * sy + 42 * sx * Math.sin(rot) + 28 * sy * Math.cos(rot),
  ];
  near(corner, hit, 7);
});

test("hand grips rotated knife handle center", () => {
  for (let f = 184; f < 221; f++) {
    const t = f / 30, [x, y] = knife(t), a = 0.56;
    near(hand(t), [x - 32*Math.cos(a) + 2*Math.sin(a), y - 32*Math.sin(a) - 2*Math.cos(a)]);
  }
});
test("export label monotonic and never 100 before done", () => {
  let prev = -1;
  for (let f = 725; f < 780; f++) {
    const v = parseFloat(exportLabel(f/30).match(/[\d.]+/)[0]);
    assert.ok(v < 100 && v >= prev, f + " " + v);
    prev = v;
  }
  assert.equal(exportLabel(774/30), "渲染中 99.999%");
  assert.equal(exportLabel(26), "完成 ✓");
});
