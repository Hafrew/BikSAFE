import test from "node:test";
import assert from "node:assert/strict";

import { getScreenSignal } from "../src/signal.js";

const live = (zone) => ({ updatedAt: 1, stale: false, zone, primary: { label: "Car" } });
const ready = { state: "READY", issues: [] };
const withIssue = (code, state) => ({ state, issues: [{ code, state }] });

test("vehicle zones map to the whole-screen signal with a direction", () => {
  assert.equal(getScreenSignal({ snapshot: live("FAR"), health: ready }).state, "watching");
  const near = getScreenSignal({ snapshot: live("MEDIUM"), health: ready, mode: "rear" });
  assert.deepEqual([near.state, near.title], ["near", "Car behind"]);
  assert.equal(getScreenSignal({ snapshot: live("CLOSE"), health: ready }).title, "Car close");
});

test("a fault or stale output always replaces a vehicle alert", () => {
  const fault = withIssue("camera.stream", "RECOVERING");
  assert.equal(getScreenSignal({ snapshot: live("CLOSE"), health: fault }).title, "Not watching");
  assert.equal(getScreenSignal({ snapshot: { ...live("CLOSE"), stale: true }, health: ready }).title, "Not watching");
  assert.equal(getScreenSignal({ snapshot: live("CLOSE"), health: ready, paused: true }).title, "Paused");
});

test("slow but working detection keeps vehicle alerts on screen", () => {
  const slow = withIssue("detector.slow", "DEGRADED");
  assert.equal(getScreenSignal({ snapshot: live("CLOSE"), health: slow }).state, "close");
});

test("the first wait says Starting, but losing the camera says Not watching", () => {
  const empty = { updatedAt: 0, stale: true, zone: "CLEAR", primary: null };
  assert.equal(getScreenSignal({ snapshot: empty, health: withIssue("detector.stale", "RECOVERING") }).key, "starting");
  assert.equal(getScreenSignal({ snapshot: empty, health: withIssue("camera.stream", "RECOVERING") }).key, "fault");
  assert.equal(getScreenSignal({ snapshot: empty, health: withIssue("detector.stale", "UNSAFE") }).key, "fault");
});
