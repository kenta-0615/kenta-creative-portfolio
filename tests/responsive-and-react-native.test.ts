import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";

const root=resolve(import.meta.dirname,"..");
const css=readFileSync(resolve(root,"app/home.module.css"),"utf8");
const mobile=readFileSync(resolve(root,"components/templates/react-native-portfolio-template.tsx"),"utf8");
const content=readFileSync(resolve(root,"data/portfolio-content.ts"),"utf8");

test("two column areas collapse to one column on narrow screens",()=>{
  assert.match(css,/@media \(max-width: 900px\) \{[\s\S]*?\.heroCopy, \.columns, \.contact \{ grid-template-columns: 1fr/);
  assert.match(css,/@media \(max-width: 700px\) \{[\s\S]*?\.demos \{ grid-template-columns: 1fr/);
});

test("the case comparison is operable by keyboard and respects narrow screens",()=>{
  const stage=readFileSync(resolve(root,"components/organisms/case-stage.tsx"),"utf8");
  const stageCss=readFileSync(resolve(root,"components/organisms/case-stage.module.css"),"utf8");
  assert.match(stage,/type="range"[^\n]*aria-label=/);
  assert.match(stage,/aria-valuetext=/);
  assert.match(stageCss,/\.range:focus-visible/);
  assert.match(stageCss,/@media \(max-width: 600px\)[\s\S]*?aspect-ratio: 4 \/ 5/);
});

test("React Native case is clearly labeled as self-initiated",()=>{
  assert.match(mobile,/SELF-INITIATED CASE \/ MOBILE APP/);
  assert.match(mobile,/React Native・Expo・TypeScript/);
  assert.match(mobile,/この事例は自主制作です/);
  assert.match(content,/slug:"rhythm-mobile-app"/);
});

test("mobile demo exposes three operable screens",()=>{
  for(const label of ["ホーム","進捗","設定"]) assert.match(mobile,new RegExp(`label:"${label}"`));
  assert.match(mobile,/toggleHabit|setCompleted/);
});
