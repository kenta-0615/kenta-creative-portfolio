import assert from "node:assert/strict";
import test from "node:test";
import { formatDatabaseDate, parseDatabaseDate } from "../lib/database-date.ts";

test("SQLite timestamps are read as UTC", () => {
  assert.equal(parseDatabaseDate("2026-12-27 20:00:00").toISOString(), "2026-12-27T20:00:00.000Z");
});

test("dates are shown in Japan time around midnight", () => {
  assert.equal(formatDatabaseDate("2026-12-27 14:59:59"), "2026/12/27");
  assert.equal(formatDatabaseDate("2026-12-27 15:00:00"), "2026/12/28");
  assert.equal(formatDatabaseDate("2026-12-27T15:00:00.000Z"), "2026/12/28");
});
