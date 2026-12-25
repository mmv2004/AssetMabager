import test from "node:test";
import assert from "node:assert/strict";
import { parseSlotQuery } from "./server/slot-query.ts";
test("valid leap day", () => {
  assert.deepEqual(parseSlotQuery("2024-02-29", "7"), {
    date: "2024-02-29",
    specialistId: 7,
  });
});
test("reject malformed or impossible dates", () => {
  for (const date of ["2025-02-29", "2024-13-01", "12/31/2024", null])
    assert.equal(parseSlotQuery(date, "7"), null);
});
test("reject malformed ids", () => {
  for (const id of ["0", "7abc", "1.5", "-1", "9007199254740992", ["7"]])
    assert.equal(parseSlotQuery("2026-01-01", id), null);
});
