import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import { createPageMetadata, ogImage } from "../lib/page-metadata.ts";

test("social metadata describes the shared page itself", () => {
  const metadata = createPageMetadata({ title: "制作事例", description: "説明", path: "/works" });
  assert.equal(metadata.alternates?.canonical, "/works");
  assert.equal(metadata.openGraph?.url, "/works");
  assert.equal(metadata.openGraph?.title, "制作事例｜KENTY CREATIVE");
  assert.equal(metadata.twitter?.title, "制作事例｜KENTY CREATIVE");
});

test("the social image is an existing raster file", () => {
  assert.match(ogImage.url, /\.png$/);
  assert.ok(existsSync(resolve(import.meta.dirname, "../public", ogImage.url.slice(1))));
});
