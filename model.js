"use strict";
function retryTimeline({
  failures = 2,
  delay = 2,
  limit = 4,
  capped = true,
  pattern = "double",
} = {}) {
  if (
    !Number.isInteger(delay) ||
    delay < 1 ||
    delay > 8 ||
    !Number.isInteger(limit) ||
    limit < 0 ||
    limit > 6
  )
    throw new RangeError("Choose 1–8 seconds and 0–6 retries");
  if (
    (failures !== Infinity && (!Number.isSafeInteger(failures) || failures < 0)) ||
    !["fixed", "double"].includes(pattern) ||
    typeof capped !== "boolean"
  )
    throw new Error("Check the outcome and delay settings");
  const attempts = [];
  let elapsed = 0;
  for (let i = 0; i <= limit; i++) {
    const raw = i === 0 ? 0 : delay * (pattern === "double" ? 2 ** (i - 1) : 1);
    const wait = capped ? Math.min(raw, 8) : raw;
    elapsed += wait;
    const ok = i >= failures;
    attempts.push({ number: i + 1, wait, elapsed, ok });
    if (ok) break;
  }
  return { attempts, elapsed, ok: attempts.at(-1).ok };
}
if (typeof module !== "undefined") module.exports = { retryTimeline };
