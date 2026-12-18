/**
 * Case study outcomes, keyed by project id.
 *
 * Only add results Fan has confirmed. Leave a value blank (or whitespace)
 * and the whole Outcome block is hidden on that case study — no heading,
 * no placeholder. If `zh` is blank, the English text is shown instead.
 * Optional `stats` render as number cards above the text.
 */
export const OUTCOMES = {
  ecommerceAdmin: { en: "", zh: "" },
  shopifyTranslation: {
    // Result now lives in the Summary card; the old text is in
    // docs/case-study-originals/shopifyTranslation.md.
    en: "",
    zh: "",
  },
  roleFitAnalyzer: { en: "", zh: "" },
  runApp: { en: "", zh: "" },
  planify: { en: "", zh: "" },
  easyBank: { en: "", zh: "" },
  bookFlight: { en: "", zh: "" },
  goTravel: { en: "", zh: "" },
  publicTransp: { en: "", zh: "" },
};

export function getOutcomeStats(id, language) {
  return (OUTCOMES[id]?.stats ?? []).map((stat) => ({
    value: stat.value,
    label: stat.label[language] ?? stat.label.en,
  }));
}

export function getOutcome(id, language) {
  const entry = OUTCOMES[id];
  if (!entry) return "";
  const localized = (entry[language] ?? "").trim();
  return localized || (entry.en ?? "").trim();
}
