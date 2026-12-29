const test = require("node:test");
const assert = require("node:assert/strict");
const { retryTimeline } = require("./model.js");
test("finishes as soon as the read succeeds", () => {
  const r = retryTimeline();
  assert.equal(r.elapsed, 6);
  assert.deepEqual(
    r.attempts.map((a) => a.elapsed),
    [0, 2, 6],
  );
  assert.equal(r.ok, true);
  assert.equal(retryTimeline({ failures: 0 }).elapsed, 0);
});
test("a cap bounds each delay and a retry is additional", () => {
  const r = retryTimeline({ failures: Infinity });
  assert.equal(r.attempts.length, 5);
  assert.equal(r.elapsed, 22);
  assert.equal(r.ok, false);
  assert.equal(retryTimeline({ failures: Infinity, capped: false }).elapsed, 30);
  assert.equal(retryTimeline({ failures: Infinity, pattern: "fixed" }).elapsed, 8);
});
test("zero retries still includes one attempt and invalid limits fail", () => {
  assert.equal(retryTimeline({ limit: 0 }).attempts.length, 1);
  assert.throws(() => retryTimeline({ limit: -1 }));
  assert.throws(() => retryTimeline({ delay: 0 }));
  assert.throws(() => retryTimeline({ pattern: "wrong" }));
});
