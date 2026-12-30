import test from "node:test";
import assert from "node:assert/strict";
import {
  knife,
  knifeAngle,
  cuts,
  icons,
  pickup,
  carry,
  adjustments,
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
      [
        ...camera(t),
        p.x,
        p.y,
        p.sx,
        p.sy,
        p.rot,
        p.headTilt,
        ...p.blink,
        ...(hand(t) || []),
      ].every(Number.isFinite),
    );
    assert.ok(p.blink.every((v) => v >= 0 && v <= 1));
    assert.ok(p.sx > 0 && p.sy > 0);
  }
});
test("each pickup reaches the matching icon and the center of its own clip", () => {
  pickup.forEach((a, i) => {
    near(hand(a), icons[i]);
    near(hand(a + carry), [clips[i] + widths[i] / 2, land + 7]);
    // Still pressing the clip home when the timeline tile takes over.
    near(hand(a + 0.31), [clips[i] + widths[i] / 2, land + 7]);
  });
  for (let f = 153; f <= 165; f++) near(hand(f / 30), [cursor(f / 30), 405]);
});
test("hauling is fast with overshoot and body lean; clip 2 is home by 3.00s", () => {
  // Clip 2 (index 1) settles on the timeline at 2.89, and by 3.00 the
  // hand is already most of the way back to fetch clip 3.
  near(hand(2.89), [clips[1] + widths[1] / 2, land + 7]);
  assert.ok(hand(3)[0] < 300 && hand(3)[1] < 340, hand(3));
  // The carry overshoots the clip centre before settling (inertia).
  let peak = 0;
  for (let f = Math.ceil(pickup[1] * 30); f <= Math.floor(2.89 * 30); f++)
    peak = Math.max(peak, hand(f / 30)[0]);
  assert.ok(peak > clips[1] + widths[1] / 2 + 3, peak);
  // Body leans toward the clip while hauling, back toward the library
  // while returning for the next one.
  assert.ok(pose(2.89).rot > 0.1);
  assert.ok(pose(3.1).rot < 0);
});
test("knife winds up, bottoms out on cue and swings below the timeline", () => {
  // Windup peaks above the clip track before each stroke.
  assert.ok(knife(6.42)[1] < land - 80 && knife(6.92)[1] < land - 80);
  // Cut 1 bottoms out at 6.58 below the clip track (434-502); cut 2 is
  // under the waveform (514-553) at 7.03, on its way to y=606.
  near(knife(6.58), [cuts[0], 545]);
  near(knife(7.03), [cuts[1], 578]);
  assert.ok(knife(7.15)[1] > 600 && hand(7.15)[1] > 565);
  // Tip stays on the cut line through both strokes and accelerates:
  // the last 0.05s of a stroke covers far more than the first 0.05s.
  for (let [a, b, i] of [
    [6.42, 6.58, 0],
    [6.92, 7.03, 1],
  ]) {
    for (let f = Math.ceil(a * 30); f <= Math.floor(b * 30); f++)
      assert.equal(knife(f / 30)[0], cuts[i]);
    let first = knife(a + 0.05)[1] - knife(a)[1],
      last = knife(b)[1] - knife(b - 0.05)[1];
    assert.ok(last > first * 2, [first, last]);
  }
  // Follow-through flicks toward the bin, waste lands at 7.47.
  assert.ok(Math.abs(knife(7.32)[0] - 460) < 5 && knife(7.32)[1] > 553);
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
    [16.02, 16.38],
    [16.55, 18.58],
    [18.78, 19.41],
  ].forEach(([a, b], i) => {
    for (let f = Math.ceil(a * 30); f <= Math.floor(b * 30); f++)
      near(hand(f / 30), knob(f / 30, i));
  });
  near(hand(21.5), beatBtn);
  near(hand(24.1), exportBtn);
});
test("saturation and zoom hit their timed values, body counter-leans", () => {
  // 100% = 0.33, 300% = 1: 225% at 17.00 is 0.75, burst peak at 17.50,
  // back to ~111% (0.36685) at 18.50; zoom impact is 22% at 19.00.
  near([adjustments(17)[1]], [0.75]);
  assert.ok(adjustments(17.5)[1] > 1);
  near([adjustments(17.78)[1]], [1]);
  near([adjustments(18.5)[1]], [0.36685]);
  near([adjustments(19)[2]], [0.22]);
  // Dragging right throws the body left, worst at the burst; dragging
  // back left at 18.50 tips it the other way.
  assert.ok(pose(17.5).rot < -0.15);
  assert.ok(pose(18.5).rot > 0.1);
});
test("beat hops stand on the audio track with a foot on a yellow marker", () => {
  // Markers are drawn at x = 100 + 32i, y = 565 in the editor.
  assert.equal(pose(21.5).y, 565);
  for (let t of [22.54, 22.92, 23.3, 23.68]) {
    let p = pose(t);
    assert.equal(p.y, 565);
    assert.equal((p.x - 25 - 100) % 32, 0, t + " x=" + p.x);
  }
  // Back on the clip track in time to press export.
  assert.equal(pose(24.3).y, land);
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
  for (let f = 184; f < 227; f++) {
    const t = f / 30,
      [x, y] = knife(t),
      a = knifeAngle(t);
    near(hand(t), [
      x - 32 * Math.cos(a) + 2 * Math.sin(a),
      y - 32 * Math.sin(a) - 2 * Math.cos(a),
    ]);
  }
});
test("blink and head tilt: regular blinks, one-eye wink at 29.50", () => {
  near(pose(3.13).blink, [1, 1]);
  near(pose(29.5).blink, [0, 1]);
  assert.ok(pose(29.5).headTilt < -0.1);
  assert.ok(hand(29.5)); // still waving through the wink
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
  // 67% at 24.30 with the hand still pressed on the button until 24.35.
  assert.equal(exportLabel(24.3), "渲染中 67%");
  near(hand(24.3), exportBtn);
  near(hand(24.35), exportBtn);
});
