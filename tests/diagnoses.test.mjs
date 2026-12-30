import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import ts from "typescript";

const source = readFileSync(new URL("../data/diagnoses.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
});
const { diagnoses, publishedDiagnoses, comingSoonDiagnoses, categoryGuides } =
  await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);

test("復縁診断を公開済みの独立サイトとして案内する", () => {
  const reunion = diagnoses.find((item) => item.slug === "reunion");
  assert.equal(reunion.status, "published");
  assert.equal(reunion.externalUrl, "https://reunion-diagnosis-site-three.vercel.app/");
  assert.equal(reunion.buttonLabel, "復縁診断サイトを見る");
  assert.equal(reunion.href, "/reunion");
  assert.equal(reunion.description, "元恋人との距離感や連絡状況をもとに、今の気持ちとこれからの向き合い方を整理する診断です。");
  assert.equal(reunion.diagnosisHref, undefined);
});

test("公開済み4件・準備中2件を集計し、美容と性の悩みを準備中に保つ", () => {
  assert.deepEqual(publishedDiagnoses.map((item) => item.slug), ["love", "marriage", "meeting-style", "reunion"]);
  assert.deepEqual(comingSoonDiagnoses.map((item) => item.slug), ["beauty", "sexual-worries"]);
  assert.equal(diagnoses.length, 6);
  for (const item of publishedDiagnoses) {
    assert.equal(new URL(item.externalUrl).protocol, "https:");
    assert.ok(item.buttonLabel);
  }
  for (const item of comingSoonDiagnoses) assert.equal(item.externalUrl, undefined);
});

test("カテゴリー一覧でも復縁を公開済みとして既存の紹介ページへ案内する", () => {
  assert.equal(categoryGuides.length, 6);
  const reunion = categoryGuides.find((item) => item.slug === "reunion");
  assert.equal(reunion.status, "published");
  assert.equal(reunion.href, "/reunion");
  assert.equal(categoryGuides.filter((item) => item.status === "published").length, 4);
  assert.equal(categoryGuides.filter((item) => item.status === "coming-soon").length, 2);
});
