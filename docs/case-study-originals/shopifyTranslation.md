# Shopify Translation 改版前原文（階段 3 前）

來源：commit 53d91e4。改版後砍掉的內容（例如 8 個商品部分重新匯入、角色與限制清單、三段背景說明）都留在這裡，可當面試口說素材。

## English (src/data/projects.js)

```js
    id: "shopifyTranslation",
    theme: "theme-shopifyTranslation",
    // Work section layout (see components/Work.jsx).
    // Fill `fields` with one real product from the Taiwan store rebuild:
    // same field, English source and the Traditional Chinese translation.
    // Until every field has both sides, the section uses the wide layout.
    work: {
      layout: "comparison",
      comparison: {
        source: {
          lang: "en",
          label: { en: "English · source", zh: "英文 · 原文" },
        },
        target: {
          lang: "zh-Hant",
          label: { en: "繁體中文 · translation", zh: "繁體中文 · 譯文" },
        },
        fields: [
          // { label: "Product title", source: "", target: "" },
          // { label: "Description", source: "", target: "" },
        ],
      },
    },
    accent: "#3f51d6",
    name: "Shopify Translation Workflow Tool",
    tagline: "A guided tool for rebuilding a store in another language.",
    tags: ["Workflow Design", "UX Design", "HTML / JavaScript"],
    meta: {
      Role: "Frontend Engineer · sole designer, developer and user",
      Stack: "HTML · JavaScript · Browser APIs",
      Year: "2026",
      Status: "In use",
    },
    desc: "To rebuild an overseas luxury brand client's Singapore store as a Traditional Chinese store for Taiwan, I turned a long chain of exports, cleanup, merges and imports into an eight-step browser tool.",
    focus: "Workflow design · Problem solving",
    demoUrl: "https://fan82.github.io/shopify-translation-demo/",
    repoUrl: "https://github.com/Fan82/shopify-translation-demo",
    demoMode: "desktop",

    // Summary, shown right below the hero as three cards.
    summary: [
      {
        label: "Problem",
        text: "Rebuilding a client's English Shopify store in Traditional Chinese meant eight order-dependent steps, each with its own file format.",
      },
      {
        label: "What I built",
        text: "A single-file browser tool that unlocks steps one by one, prepares clean files for translators and checks every merge.",
      },
      {
        label: "Result",
        text: "2,824 source rows cut to 1,367 for translation, all 93 products filled, and 0 marker errors in the merge.",
      },
    ],

    story: [
      {
        label: "Context & Problem",
        paragraphs: [
          "Excel turned product IDs into 8.1E+12. Translations dropped HTML tags. Theme images matched only by exact file name. My first Shopify rebuild, an overseas luxury brand's English Singapore store as a Traditional Chinese store for Taiwan, was a chain of steps where one wrong file broke everything after it.",
          "The export mixed real copy with handles, URLs, JSON and repeated sentences, all of which had to be sorted before marketing could translate.",
          "No single step was hard. The difficulty was how much I had to remember and re-check.",
        ],
        image: {
          src: "/projects/shopifyTranslation/case/c1-original-flow.webp",
          alt: "The original workflow, with the three places it broke",
        },
      },
      {
        label: "Role & Constraints",
        list: [
          {
            term: "Role:",
            text: "requester, designer, developer and first user. The marketing team translates the worksheet.",
          },
          {
            term: "No terminal:",
            text: "my work computer can't run Python or Node scripts.",
          },
          { term: "No custom apps:", text: "the store doesn't allow them." },
          {
            term: "Local files only:",
            text: "every file stays on my own computer.",
          },
        ],
      },
    ],

    decisions: {
      items: [
        {
          kind: "Design decision",
          question:
            "How do I keep someone on track through eight steps that break if one file is wrong?",
          blocks: [
            {
              type: "p",
              text: "Writing the workflow down, a fixed order appeared in four stages: prepare the data, translate, migrate the content, check the new store. I could speed up single steps, or guide the whole flow. I chose to guide the whole flow, because the errors came from the hand-offs between steps.",
            },
            {
              type: "p",
              text: "A step unlocks only when the previous one is done. Each step shows which files it needs and where to find them in the Shopify admin, and hands back files already named for the next step.",
            },
            {
              type: "flow",
              label: "Four stages, eight steps",
              stages: [
                {
                  name: "Prepare data",
                  steps: ["Source store data", "Translation scope"],
                },
                {
                  name: "Translate",
                  steps: ["Translation worksheet", "Import translations"],
                },
                {
                  name: "Migrate content",
                  steps: ["Theme & images", "Products", "Manual content"],
                },
                { name: "Check", steps: ["Check the result"] },
              ],
            },
          ],
          tradeoff:
            "The tool is stricter than a checklist. I can't jump ahead, even when I know a step is fine.",
        },
        {
          kind: "Design decision",
          question:
            "How can translators move formatting without breaking HTML?",
          blocks: [
            {
              type: "p",
              text: "Translators work in Excel, and a broken tag would reach the live store. So the worksheet shows HTML as markers like `〔1〕text〔/1〕` that translators can move but never see as code. At merge, every marker is checked, and a broken row keeps its original text.",
            },
            { type: "demo", name: "markerMerge" },
          ],
          tradeoff:
            "A flagged row stays in English until someone fixes it, which is safer than shipping broken HTML.",
        },
        {
          kind: "Engineering decision",
          question:
            "How do I process ZIP and Excel files with no terminal and no libraries?",
          blocks: [
            {
              type: "p",
              text: "Scripts were out, and custom apps aren't allowed on this store. So the tool is one HTML file, and the ZIP, XLSX and CSV handling runs on native browser APIs: `CompressionStream`, `DOMParser` and `Blob`. On start, it checks that the browser supports these streams.",
            },
          ],
          tradeoff:
            "More code to maintain than a library would need. In return it runs anywhere with a double-click, and every file stays on my computer.",
        },
      ],
    },

    reflection: {
      paragraphs: [
        "The tool locks each step until the previous one is done. I built that rule for safety, yet I still wanted to skip ahead on steps I trusted. If other teams start using it, the first thing I'll test is where that strictness helps and where it only slows people down.",
      ],
    },

    screenCount: 0,
```

## 中文 (src/i18n/projectCh.js)

```js
  shopifyTranslation: {
    tags: ["流程設計", "UX 設計", "HTML / JavaScript"],
    name: "Shopify 翻譯流程工具",
    tagline: "一步步引導，把商店重建成另一種語言。",
    desc: "為了把海外精品品牌客戶的新加坡站重建成台灣繁體中文站，我把一長串匯出、整理、合併與匯入的工作，做成八個步驟的瀏覽器工具。",
    focus: "流程設計 · 問題解決",
    meta: {
      Role: "前端工程師 · 獨自負責設計與開發，也是使用者",
      Stack: "HTML · JavaScript · 瀏覽器 API",
      Status: "使用中",
    },
    summary: [
      {
        label: "問題",
        text: "把客戶的英文 Shopify 商店重建成繁體中文站，要走八個前後相依的步驟，每一步的檔案格式都不同。",
      },
      {
        label: "做法",
        text: "一個單一檔案的瀏覽器工具，依序解鎖步驟、產出乾淨的翻譯檔，並在合併時逐筆檢查。",
      },
      {
        label: "成果",
        text: "2,824 筆原始資料整理到 1,367 筆交給翻譯，93 個商品全部填入，合併時標記錯誤為 0。",
      },
    ],
    story: [
      {
        label: "背景與問題",
        paragraphs: [
          "Excel 把商品 ID 變成 8.1E+12，譯文漏掉 HTML 標籤，主題圖片只認完整檔名。我的第一個 Shopify 重建案，是把海外精品品牌的英文新加坡站，重建成台灣的繁體中文站，整個流程一環扣一環，選錯一個檔案，後面全錯。",
          "匯出的資料混著真正的文案、handle、網址、JSON 和重複的句子，都要先整理才能交給行銷翻譯。",
          "單一步驟都不難，難在整個流程要我記住並反覆確認的細節太多。",
        ],
        image: {
          src: "/projects/shopifyTranslation/case/c1-original-flow.webp",
          alt: "原本的流程，標出三個容易出錯的地方",
        },
      },
      {
        label: "角色與限制",
        list: [
          {
            term: "角色：",
            text: "需求方、設計者、開發者，也是第一個使用者。翻譯工作表由行銷團隊填寫。",
          },
          {
            term: "不能開終端機：",
            text: "公司電腦無法執行 Python 或 Node 腳本。",
          },
          { term: "不能裝自訂 App：", text: "這間商店不允許。" },
          { term: "檔案留在本機：", text: "所有檔案都留在自己的電腦。" },
        ],
      },
    ],
    decisions: {
      items: [
        {
          kind: "設計決策",
          question: "八個步驟只要一個檔案錯就全錯，怎麼讓人不走偏？",
          blocks: [
            {
              type: "p",
              text: "把流程寫下來後，出現固定的順序，分成四個階段：準備資料、完成翻譯、搬移內容、檢查新商店。我可以加快單一步驟，也可以引導整個流程。我選了後者，因為錯誤都出在步驟之間的交接。",
            },
            {
              type: "p",
              text: "前一步完成，下一步才會解鎖。每一步都會告訴我需要哪些檔案、去 Shopify 後台哪裡拿，並把下一步要用的檔案直接命名好交給我。",
            },
            {
              type: "flow",
              label: "四個階段，八個步驟",
              stages: [
                { name: "準備資料", steps: ["來源商店資料", "翻譯範圍"] },
                { name: "完成翻譯", steps: ["翻譯工作表", "匯入已完成的譯文"] },
                {
                  name: "搬移內容",
                  steps: ["主題與圖片", "商品", "手動建立內容"],
                },
                { name: "檢查", steps: ["檢查搬移結果"] },
              ],
            },
          ],
          tradeoff: "工具比檢查清單嚴格，就算我知道某一步沒問題，也不能跳過。",
        },
        {
          kind: "設計決策",
          question: "怎麼讓翻譯人員調整格式，又不會把 HTML 改壞？",
          blocks: [
            {
              type: "p",
              text: "翻譯人員用 Excel 作業，一個壞掉的標籤就會直接進到正式商店。所以工作表把 HTML 換成 `〔1〕文字〔/1〕` 這類標記，譯者可以移動標記，但永遠看不到程式碼。合併時會檢查每一個標記，有問題的那一列保留原文。",
            },
            { type: "demo", name: "markerMerge" },
          ],
          tradeoff:
            "被標出的那一列會維持英文，直到有人修正，這比讓壞掉的 HTML 上線安全。",
        },
        {
          kind: "工程決策",
          question: "不能用終端機、也不能裝套件，怎麼處理 ZIP 和 Excel？",
          blocks: [
            {
              type: "p",
              text: "腳本不能用，這間商店也不允許自訂 App。所以工具是單一 HTML 檔，ZIP、XLSX 和 CSV 都用瀏覽器原生 API 處理：`CompressionStream`、`DOMParser` 和 `Blob`。啟動時會先確認瀏覽器支援這些串流功能。",
            },
          ],
          tradeoff:
            "要維護的程式碼比用套件多。換來的是雙擊就能在任何地方執行，檔案也都留在自己的電腦。",
        },
      ],
    },
    reflection: {
      paragraphs: [
        "工具會鎖住每一步，直到前一步完成。這條規則是為了安全而設，但遇到我有把握的步驟，我還是想跳過。如果其他團隊開始使用，我第一個要測的，就是這份嚴格在哪裡有幫助、在哪裡只是拖慢速度。",
      ],
    },
  },
```

## Result (src/data/outcomes.js)

```js
  shopifyTranslation: {
    en: "The client's Taiwan store was built with the tool and is live in preview mode.\n\nWhen 8 products failed to import on category metafield conflicts, I re-exported only those 8, then built a partial re-import into step 6, so it no longer needs a manual fix.",
    zh: "這個海外精品品牌客戶的台灣站以這個工具建置完成，目前以預覽模式上線。\n\n有 8 個商品因分類 metafield 衝突匯入失敗時，我只重新匯出這 8 個，之後把部分重新匯入做進第 6 步，不必再手動修正。",
  },
```
