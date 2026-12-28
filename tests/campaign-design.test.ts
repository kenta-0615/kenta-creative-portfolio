import assert from "node:assert/strict";
import test from "node:test";
import { industries } from "../data/industries.ts";
import { works } from "../data/portfolio-content.ts";

test("campaign case keeps its own restrained palette", () => {
  const campaign = industries.find(({ id }) => id === "campaign");
  assert.ok(campaign);
  assert.equal(campaign.concept, "東京を、アイデアの会場に。");
  assert.doesNotMatch(JSON.stringify(campaign.palette), /#FFF200|#FFFF00|#D9FF43/i);
});

test("every industry case has its own palette and a published case page", () => {
  const palettes = industries.map(({ palette }) => palette.primary + palette.surface);
  assert.equal(new Set(palettes).size, industries.length);
  for (const { slug } of industries) assert.ok(works.some((work) => work.slug === slug), slug);
});

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

test("case text and buttons are readable on their own colours", () => {
  for (const { id, palette } of industries) {
    assert.ok(contrast(palette.ink, palette.surface) >= 4.5, `${id} text`);
    assert.ok(contrast(palette.onPrimary, palette.primary) >= 4.5, `${id} button`);
  }
});
