import { test } from "node:test";
import assert from "node:assert/strict";
import { projects } from "../data/projects.js";
import { getOutcome } from "../data/outcomes.js";
import { localizeProject } from "./projectCh.js";

const CJK = /[\u4e00-\u9fff]/;
// Banned in Chinese copy: these words, dashes, and the 不是⋯而是⋯ pattern.
const BANNED = /不僅|通過|信息|質量|——|—|–|而是/;

const both = (project) => [
  localizeProject(project, "en"),
  localizeProject(project, "zh"),
];

// Everything a reader sees on the case study, minus code and file paths.
function caseText(p) {
  const decisions = p.decisions?.items ?? [];
  return [
    p.tagline,
    p.desc,
    p.focus,
    p.heroImage?.alt,
    ...(p.summary ?? []).flatMap((s) => [s.label, s.text]),
    ...(p.story ?? []).flatMap((s) => [s.label, ...(s.paragraphs ?? []), s.flow?.caption]),
    ...decisions.flatMap((d) => [
      d.kind,
      d.question,
      d.tradeoff,
      d.learned,
      ...d.blocks.flatMap((b) => [b.text, b.caption, b.alt]),
    ]),
    ...(p.reflection?.paragraphs ?? []),
  ].filter(Boolean);
}

for (const project of projects) {
  test(`${project.id}: English and Chinese case studies have the same structure`, () => {
    const shape = (p) => ({
      summary: (p.summary ?? []).length,
      story: (p.story ?? []).map((s) => [(s.paragraphs ?? []).length, Boolean(s.flow)]),
      decisions: (p.decisions?.items ?? []).map((d) => ({
        blocks: d.blocks.map((b) =>
          [b.type, b.media, b.name, b.src, b.srcMobile].filter(Boolean).join(" "),
        ),
        tradeoff: Boolean(d.tradeoff),
        learned: Boolean(d.learned),
      })),
      reflection: (p.reflection?.paragraphs ?? []).length,
      hero: [p.heroImage?.src, p.heroImage?.srcSet],
      outcome: Boolean(getOutcome(p.id, "en")) === Boolean(getOutcome(p.id, "zh")),
    });
    const [en, zh] = both(project);
    assert.deepEqual(shape(zh), shape(en));
  });

  test(`${project.id}: Chinese case study text is translated and follows the copy rules`, () => {
    const zh = localizeProject(project, "zh");
    const texts = [...caseText(zh), getOutcome(project.id, "zh")].filter(Boolean);
    for (const text of texts) {
      assert.match(text, CJK, `not translated: ${text}`);
      assert.doesNotMatch(text, BANNED, `breaks the copy rules: ${text}`);
    }
  });
}
