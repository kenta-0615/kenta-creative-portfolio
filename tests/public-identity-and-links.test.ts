import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { extname, resolve } from "node:path";
import test from "node:test";
import { parseEnv } from "node:util";

const root = resolve(import.meta.dirname, "..");
const envFile = resolve(root, ".env.local");
const localEnv = existsSync(envFile) ? parseEnv(readFileSync(envFile, "utf8")) : {};
// 非公開の名前はコードに書かず、.env.local の FORBIDDEN_IDENTITY（カンマ区切り）から読む。
const forbiddenNames = (process.env.FORBIDDEN_IDENTITY ?? localEnv.FORBIDDEN_IDENTITY ?? "")
  .split(",")
  .map((name) => name.trim())
  .filter(Boolean);

function sourceFiles(directory: string): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const path = resolve(directory, entry);
    return statSync(path).isDirectory()
      ? sourceFiles(path)
      : [".ts", ".tsx", ".css", ".md", ".svg"].includes(extname(path))
        ? [path]
        : [];
  });
}

test("public and private source does not expose the previous real name", {
  skip: forbiddenNames.length === 0 && "FORBIDDEN_IDENTITY が .env.local に未設定です",
}, () => {
  const files = [
    ...sourceFiles(resolve(root, "app")),
    ...sourceFiles(resolve(root, "components")),
    ...sourceFiles(resolve(root, "public")),
    resolve(root, "README.md"),
  ];

  for (const file of files) {
    const source = readFileSync(file, "utf8");
    // 失敗時の表示に名前そのものを出さない。
    assert.ok(!forbiddenNames.some((name) => source.includes(name)), `${file} に非公開の名前が含まれています`);
  }
});

test("metadata and structured data publish the Kenty identity", () => {
  const layout = readFileSync(resolve(root, "app/layout.tsx"), "utf8");
  assert.match(layout, /KENTY CREATIVE/);
  assert.match(layout, /name: "ケンティ"/);
  assert.match(layout, /kenty-creative-portfolio\.ka-k-miwa\.chatgpt\.site/);
});

const home = readFileSync(resolve(root, "components/templates/home-template.tsx"), "utf8");
const globals = readFileSync(resolve(root, "app/globals.css"), "utf8");
const ownPages = [
  "components/templates/home-template.tsx",
  "components/templates/services-template.tsx",
  "app/works/page.tsx",
  "app/works/[slug]/page.tsx",
  "app/services/[slug]/page.tsx",
  "app/privacy/page.tsx",
];

test("every own page can reach the contact form with the same wording", () => {
  const header = readFileSync(resolve(root, "components/organisms/site-header.tsx"), "utf8");
  const cta = readFileSync(resolve(root, "components/organisms/contact-cta.tsx"), "utf8");
  assert.match(header, /href="\/#contact"/);
  assert.match(cta, /href="\/#contact">無料で案件相談する</);
  assert.match(home, /href="#contact">無料で案件相談する</);
  assert.match(home, /id="contact"/);
  assert.match(home, /<InquiryForm \/>/);
});

test("own pages share one shell and demo pages stay outside it", () => {
  for (const file of ownPages) assert.match(readFileSync(resolve(root, file), "utf8"), /<SiteShell /, file);
  for (const file of ["izakaya-home", "izakaya-reservation", "izakaya-admin", "vtuber-shop", "react-native-portfolio"]) {
    assert.doesNotMatch(readFileSync(resolve(root, `components/templates/${file}-template.tsx`), "utf8"), /SiteShell/, file);
  }
});

test("global styles do not leak page design into the demos", () => {
  assert.doesNotMatch(globals, /^\s*(?:footer|header|nav|section|h[1-6]|p)\b[^{]*\{/m);
  assert.match(globals, /\.site :where\(h1, h2, h3\) \{[^}]*text-wrap: balance/);
});

test("own pages take their colours from the shared tokens", () => {
  for (const file of ["app/home.module.css", "app/info.module.css", "components/organisms/site-chrome.module.css"]) {
    const colours = readFileSync(resolve(root, file), "utf8").match(/#[0-9a-f]{3,8}\b/gi) ?? [];
    assert.deepEqual(colours.filter((colour) => colour !== "#fff"), [], file);
  }
});

test("home page communicates commercial frontend experience and clear inquiry paths", () => {
  assert.match(home, /\["React・TypeScriptの実務", "3年"\]/);
  assert.match(home, /\["制作会社でのHP・LP制作", "1年7か月"\]/);
  assert.match(home, /料金・制作条件を見る/);
});
