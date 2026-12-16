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
    en: "The client's Taiwan store was built with the tool and is live in preview mode. The tool cut 2,824 source rows and strings down to 1,367 for marketing to translate.\n\nWhen 8 products failed to import on category metafield conflicts, I re-exported only those 8, then built a partial re-import into step 6, so it no longer needs a manual fix.",
    zh: "這個海外精品品牌客戶的台灣站以這個工具建置完成，目前以預覽模式上線。工具把 2,824 筆原始資料與字串整理到 1,367 筆，再交給行銷翻譯。\n\n有 8 個商品因分類 metafield 衝突匯入失敗時，我只重新匯出這 8 個，之後把部分重新匯入做進第 6 步，不必再手動修正。",
    stats: [
      {
        value: "2,824 → 1,367",
        label: {
          en: "rows left for marketing to translate",
          zh: "整理後交給行銷翻譯的筆數",
        },
      },
      {
        value: "93 / 93",
        label: { en: "products filled", zh: "填入的商品" },
      },
      {
        value: "0",
        label: { en: "marker errors in the merge", zh: "合併時的標記錯誤" },
      },
    ],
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
