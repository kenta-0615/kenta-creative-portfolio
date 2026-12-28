import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";

const directory = resolve(import.meta.dirname, "../drizzle");

test("every SQL migration is recorded in the journal with a snapshot", () => {
  const files = readdirSync(directory).filter((file) => file.endsWith(".sql")).map((file) => file.slice(0, -4)).sort();
  const journal = JSON.parse(readFileSync(resolve(directory, "meta/_journal.json"), "utf8")) as { entries: { tag: string }[] };
  assert.deepEqual(journal.entries.map(({ tag }) => tag), files);
  for (const file of files) {
    assert.ok(existsSync(resolve(directory, `meta/${file.slice(0, 4)}_snapshot.json`)), `${file} needs a snapshot`);
  }
});
