import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import { serviceDetails } from "../data/portfolio-content.ts";
import { createPageMetadata, formatPriceInMan, ogImage } from "../lib/page-metadata.ts";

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

test("prices are shortened for search results without changing the amount", () => {
  assert.equal(formatPriceInMan("300,000円〜"), "30万円〜");
  assert.equal(formatPriceInMan("月額20,000円〜"), "月額2万円〜");
});

test("every service has its own search description of a useful length", () => {
  const descriptions = serviceDetails.map(({ description }) => description);
  assert.equal(new Set(descriptions).size, descriptions.length);
  for (const description of descriptions) assert.ok(description.length >= 70 && description.length <= 120, `${description.length}: ${description}`);
});
