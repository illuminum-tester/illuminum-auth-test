import test from "node:test";
import assert from "node:assert/strict";
import { simulate } from "./delivery.mjs";

test("a transient failure and a rate limit can recover", () => {
  assert.deepEqual(simulate([503, 429, 204]), [
    { status: 503, time: 0, outcome: "Retry" },
    { status: 429, time: 5, outcome: "Retry" },
    { status: 204, time: 20, outcome: "Delivered" },
  ]);
});

test("stop after success or a permanent rejection", () => {
  assert.deepEqual(simulate([200, 503]), [{ status: 200, time: 0, outcome: "Delivered" }]);
  assert.deepEqual(simulate([401, 200]), [{ status: 401, time: 0, outcome: "Rejected" }]);
});

test("a third transient failure ends the delivery", () => {
  const attempts = simulate([500, 502, 503, 200]);
  assert.equal(attempts.length, 3);
  assert.deepEqual(attempts.at(-1), { status: 503, time: 20, outcome: "Retries exhausted" });
});
