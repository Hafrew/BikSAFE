import test from "node:test";
import assert from "node:assert/strict";

import { estimateRangeFromBox, getCameraFocalLengths } from "../src/range.js";

test("focal length increases as FOV narrows", () => {
  const narrow = getCameraFocalLengths(1280, 720, 55);
  const wide = getCameraFocalLengths(1280, 720, 85);
  assert.ok(narrow.focalLengthX > wide.focalLengthX);
});

test("range estimate decreases as the detected box grows", () => {
  const common = {
    className: "car",
    frameWidth: 1280,
    frameHeight: 720,
    horizontalFovDegrees: 67,
  };
  const far = estimateRangeFromBox({ ...common, bbox: [500, 260, 100, 70] });
  const near = estimateRangeFromBox({ ...common, bbox: [400, 180, 300, 210] });
  assert.ok(far > near);
});

test("range is the same whether the phone is held upright or sideways", () => {
  const focal = 1280 / (2 * Math.tan((67 * Math.PI) / 360));
  for (const distance of [10, 20, 30]) {
    const bbox = [200, 300, (1.82 * focal) / distance, (1.47 * focal) / distance];
    for (const [frameWidth, frameHeight] of [[1280, 720], [720, 1280]]) {
      const range = estimateRangeFromBox({
        className: "car", bbox, frameWidth, frameHeight, horizontalFovDegrees: 67,
      });
      assert.ok(Math.abs(range - distance) < 0.01, `${frameWidth}x${frameHeight}: ${range}`);
    }
  }
});

test("a car cut off by the frame edge does not read as farther away", () => {
  const focal = 1280 / (2 * Math.tan((67 * Math.PI) / 360));
  const range = estimateRangeFromBox({
    className: "car",
    bbox: [0, 200, (1.82 * focal) / 4 / 2, (1.47 * focal) / 4],
    frameWidth: 1280, frameHeight: 720, horizontalFovDegrees: 67,
  });
  assert.ok(Math.abs(range - 4) < 0.01);
});
