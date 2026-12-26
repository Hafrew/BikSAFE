import test from "node:test";
import assert from "node:assert/strict";

import { FeedbackController } from "../src/feedback.js";

function setup(t) {
  const clock = { now: 10000 };
  const saved = {};
  const contexts = [];
  class FakeAudioContext {
    constructor() { this.state = "running"; this.currentTime = 0; this.canResume = true; this.resumes = 0; this.tones = 0; contexts.push(this); }
    async resume() { this.resumes += 1; if (this.canResume) this.state = "running"; }
    createOscillator() { return { frequency: {}, connect() {}, start: () => { this.tones += 1; }, stop() {} }; }
    createGain() { return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }; }
  }
  for (const [key, value] of Object.entries({ window: { AudioContext: FakeAudioContext }, navigator: {} })) {
    saved[key] = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
  }
  t.after(() => {
    for (const [key, descriptor] of Object.entries(saved)) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  });
  t.mock.method(performance, "now", () => clock.now);
  const statuses = [];
  const feedback = new FeedbackController({ onStatus: (status) => statuses.push(status.code) });
  return { feedback, clock, statuses, contexts };
}

test("a distant vehicle sounds once while closer zones keep repeating", async (t) => {
  const h = setup(t);
  await h.feedback.prime();
  for (let i = 0; i < 100; i += 1) { h.feedback.handleZone("FAR"); h.clock.now += 100; }
  assert.equal(h.contexts[0].tones, 1);
  for (let i = 0; i < 30; i += 1) { h.feedback.handleZone("CLOSE"); h.clock.now += 100; }
  assert.ok(h.contexts[0].tones >= 4);
});

test("a distant vehicle never delays a closer alert", async (t) => {
  const h = setup(t);
  await h.feedback.prime();
  h.feedback.handleZone("FAR");
  h.clock.now += 50;
  h.feedback.handleZone("CLOSE");
  assert.equal(h.contexts[0].tones, 2);
});

test("interrupted audio is reported and resumed instead of failing silently", async (t) => {
  const h = setup(t);
  await h.feedback.prime();
  const audio = h.contexts[0];
  audio.state = "interrupted";
  audio.canResume = false;
  h.feedback.handleZone("CLOSE");
  await new Promise(setImmediate);
  assert.equal(audio.tones, 0);
  assert.equal(audio.resumes, 1);
  assert.equal(h.statuses.at(-1), "audio-interrupted");
  audio.canResume = true;
  assert.equal(await h.feedback.prime(), true);
  assert.equal(h.statuses.at(-1), "audio-ready");
  h.clock.now += 1000;
  h.feedback.handleZone("CLOSE");
  assert.equal(audio.tones, 1);
});
