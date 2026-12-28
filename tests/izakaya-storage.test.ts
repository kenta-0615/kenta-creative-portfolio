import assert from "node:assert/strict";
import test from "node:test";
import type { IzakayaReservation } from "../lib/izakaya-reservation.ts";
import { mergeReservations, parseStoredReservations } from "../lib/izakaya-storage.ts";

const sample: IzakayaReservation = { id: "R-DEMO01", createdAt: "2026-09-25T09:00:00.000Z", date: "2026-09-26", time: "18:00", name: "佐藤", email: "demo@example.com", phone: "090-0000-0001", partySize: 2, course: "席のみ", notes: "", status: "new" };

test("broken storage does not throw and valid records survive", () => {
  for (const raw of [null, "", "{", "{}", "null", "1"]) assert.deepEqual(parseStoredReservations(raw), []);
  assert.deepEqual(parseStoredReservations(JSON.stringify([null, { id: "x" }, { ...sample, status: "unknown" }, sample])), [sample]);
});

test("a saved change to a sample wins over the original sample", () => {
  const changed = { ...sample, status: "cancelled" as const };
  const other = { ...sample, id: "R-DEMO02" };
  assert.deepEqual(mergeReservations([changed], [sample, other]), [changed, other]);
});
