import { CHECK_MARKERS_CODE, DEFLATE_CODE } from "../data/shopifyTranslationCode";

const lensLabelsZh = {
  User: "使用者",
  "Product Goal": "產品目標",
  "Key Decision": "關鍵決策",
  Measure: "衡量指標",
};

const PROJECT_ZH = {
  ecommerceAdmin: {
    tags: ["Next.js", "PostgreSQL", "全端開發"],
    tagline: "按鈕背後發生的事。",
    desc: "一個給小型網店團隊管理商品、訂單與顧客的後台。我用 Next.js 和 PostgreSQL 把它做出來，想了解電商商店的後台是怎麼運作的。",
    focus: "前端架構 · 非同步狀態",
    meta: {
      Role: "設計 + 全端開發",
      Status: "已上線",
    },
    decisions: {
      intro:
        "有三個決定形塑了這個應用程式的做法，從日常的互動處理，到整個系統的資料管理。",
      items: [
        {
          question: "介面應該在什麼時候更新？",
          title: "樂觀更新與悲觀更新",
          blocks: [
            {
              type: "p",
              text: "製作商品列表時，我得決定介面要立即更新，還是等伺服器回應後再更新。",
            },
            { type: "p", text: "我用一個問題來判斷。" },
            { type: "quote", text: "如果請求失敗，這個變更能多安全地復原？" },
            { type: "h", text: "精選開關" },
            {
              type: "p",
              text: "切換商品是否精選，只是一個布林值的更新。使用者可能連續切換好幾個商品，如果每次都等伺服器回應，操作就會被拖慢。",
            },
            {
              type: "p",
              text: "所以我用樂觀更新，讓介面立即改變。請求失敗時，只有受影響的那個商品會回到原本的狀態。",
            },
            { type: "h", text: "刪除商品" },
            {
              type: "p",
              text: "刪除比較難復原。先把商品移除、請求失敗後再放回來，畫面會跳動。",
            },
            {
              type: "p",
              text: "如果還原整份舊的商品列表，也可能覆蓋這段期間其他商品的變更。",
            },
            {
              type: "p",
              text: "所以我等伺服器確認刪除成功後，才從介面移除商品。",
            },
            {
              type: "table",
              head: ["", "精選開關", "刪除商品"],
              rows: [
                ["策略", "樂觀更新", "悲觀更新"],
                ["介面更新", "立即", "API 成功後"],
                ["失敗時", "只復原單一商品", "保留商品"],
                ["優先考量", "反應速度", "資料一致性"],
              ],
            },
            {
              type: "p",
              text: "我也用 `pendingIds` 追蹤進行中的操作，只停用相關商品的按鈕，其他商品仍然可以操作。",
            },
          ],
          learned:
            "適合的更新策略取決於失敗的代價。我學會在設計互動時，就一併思考它該如何從錯誤中復原。",
        },
        {
          question: "哪些該放在伺服器，哪些該放在瀏覽器？",
          title: "Server Components 與 Client Components",
          blocks: [
            {
              type: "p",
              text: "隨著後台變大，我需要一個清楚的方式，把資料讀取和使用者互動分開。",
            },
            {
              type: "p",
              text: "需要讀資料的頁面，我用 Server Components 直接透過 store 函式讀取。資料庫憑證因此留在伺服器，傳到瀏覽器的 JavaScript 也比較少。",
            },
            {
              type: "p",
              text: '只有需要使用者互動的元件，例如精選開關和訂單狀態按鈕，才使用 `"use client"`。',
            },
            { type: "h", text: "資料怎麼流動" },
            {
              type: "diagram",
              name: "dataFlow",
              labels: { read: "讀取資料", update: "更新資料" },
            },
            {
              type: "table",
              head: ["職責", "實作方式"],
              rows: [
                ["讀取資料", "Server Components"],
                ["處理互動", "Client Components"],
                ["處理資料變更", "Route Handlers"],
                ["執行資料庫查詢", "Store 函式"],
              ],
            },
          ],
          tradeoff:
            "這個做法需要為資料變更多寫幾個 API 路由，也要更仔細地規劃元件的邊界。",
          learned:
            "依職責拆分元件，讓我理解資料該放在哪裡、互動該在哪裡發生，以及兩者該如何溝通。",
        },
        {
          question: "為什麼部署後資料消失了？",
          title: "從記憶體儲存搬到 PostgreSQL",
          blocks: [
            {
              type: "p",
              text: "開發時，我把商品、訂單和顧客存在伺服器記憶體的陣列裡。",
            },
            {
              type: "p",
              text: "在本機一切正常。但部署到 Vercel 後，每次伺服器重新啟動，新增和修改的資料就不見了。",
            },
            {
              type: "p",
              text: "我需要能持久保存資料的儲存方式，所以把應用程式搬到 Supabase PostgreSQL。",
            },
            { type: "h", text: "先前的一個決定，讓搬移變得容易" },
            {
              type: "p",
              text: "在搬移之前，我已經建立了一個 product store，負責所有和商品有關的資料操作。",
            },
            {
              type: "p",
              text: "頁面和 Route Handlers 透過 `listProducts()`、`findProduct()` 這類函式取得商品，不需要知道資料存在哪裡。",
            },
            { type: "p", text: "這層分離讓搬移簡單了很多。" },
            {
              type: "diagram",
              name: "storeMigration",
              labels: {
                callers: "頁面與 Route Handlers",
                store: "Product Store",
                before: "搬移前",
                after: "搬移後",
                memory: "記憶體陣列",
                db: "PostgreSQL",
              },
            },
            {
              type: "p",
              text: "商品的部分，我只需要替換 store 函式內部的實作，並在呼叫端加上 `await`。",
            },
            { type: "h", text: "比較費工的部分" },
            {
              type: "p",
              text: "訂單和顧客的寫法不同。它們的頁面仍直接呼叫 mock API，所以我得先建立 `orderStore` 和 `customerStore`，再修改頁面。",
            },
            {
              type: "table",
              head: ["", "商品", "訂單與顧客"],
              rows: [
                ["既有的 store 層", "有", "沒有"],
                ["需要的修改", "更新 store 實作", "建立 store 並修改頁面"],
                ["搬移工作量", "較低", "較高"],
              ],
            },
          ],
          tradeoff:
            "改用 PostgreSQL 後，多了非同步操作、環境設定，以及一個需要維護的獨立測試資料庫。",
          learned:
            "看到不同模組的搬移工作量差異，讓我理解抽象化的價值。一個當初為了整理程式碼而做的決定，在底層儲存方式改變時，減少了需要的工作量。",
        },
      ],
    },
    reflection: {
      heading: "這個專案如何改變我打造介面的方式",
      paragraphs: [
        "當 UI/UX 設計師的時候，我花很多時間思考使用者按下按鈕之後應該發生什麼。",
        "做這個專案，讓我開始思考按鈕背後發生的一切。",
        "如果請求失敗呢？如果兩個操作同時發生呢？如果之後儲存資料的方式改變了呢？",
        "我開始更注意介面如何從錯誤中復原、資料如何在應用程式中流動，以及今天的技術決定會如何影響之後的開發。",
        "這也是我最喜歡在設計與工程之間工作的地方：我可以設計一個互動、把它做出來、測試它的行為，也理解讓它運作的那些決定。",
      ],
    },
  },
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
          "我在 2026 年 7 月加入一間香港電商公司，之前沒用過 Shopify。第一個重建案是海外精品品牌客戶：把英文的新加坡站，重建成獨立的台灣繁體中文站。",
          "每一步的產出都是下一步的輸入，選錯一個檔案，後面全錯。匯出的資料混著真正的文案、handle、網址、JSON 和重複的句子，都要先整理才能交給行銷翻譯。其餘細節只存在我腦中：Excel 會把 ID 變成 8.1E+12、譯文可能漏掉 HTML 標籤、主題圖片只認完整檔名。",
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
              type: "image",
              src: "/projects/shopifyTranslation/case/d1-step-lock.webp",
              alt: "鎖定的步驟，以及已經命名好的下一個檔案",
            },
          ],
          tradeoff:
            "工具比檢查清單嚴格，就算我知道某一步沒問題，也不能跳過。",
        },
        {
          kind: "設計決策",
          question: "怎麼讓翻譯人員調整格式，又不會把 HTML 改壞？",
          blocks: [
            {
              type: "p",
              text: "翻譯人員用 Excel 作業，一個壞掉的標籤就會直接進到正式商店。所以翻譯檔中每個句子只出現一次，數字轉成 `{1}`，HTML 轉成 `〔1〕文字〔/1〕` 這類標記。翻譯人員可以依語序移動標記，但看不到 HTML 本身。",
            },
            {
              type: "p",
              text: "工具也會略過 handle、網址、主題範例文字與顧客欄位，每一筆略過的資料都記錄原因。合併時，若譯文破壞了標記，就保留原文並在報告中標出。",
            },
            {
              type: "image",
              src: "/projects/shopifyTranslation/case/d2-marker-before-after.webp",
              alt: "同一列的前後對照：原始 HTML 與翻譯人員看到的內容",
            },
            { type: "code", lang: "js", code: CHECK_MARKERS_CODE },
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
            { type: "code", lang: "js", code: DEFLATE_CODE },
          ],
          tradeoff:
            "要維護的程式碼比用套件多。換來的是雙擊就能在任何地方執行，檔案也都留在自己的電腦。",
        },
      ],
    },
    reflection: {
      paragraphs: [
        "設計可以從日常工作的問題出發，不只是從產品點子開始。同時身為需求方、設計者和使用者，我得分辨哪些是真正的問題，哪些只是自己的習慣。",
        "如果之後行銷團隊或負責其他市場的同事也開始使用，我會再和他們一起測試流程與引導。",
      ],
    },
    process: [
      {
        title: "來源商店資料",
        desc: "載入現有商店的翻譯 CSV 與主題 zip，在開始前先擋下錯誤或被 Excel 破壞的檔案。",
      },
      {
        title: "翻譯範圍",
        desc: "確認哪些內容需要翻譯，預設規則會排除網站上不會出現的文字。",
      },
      {
        title: "翻譯工作表",
        desc: "產出給翻譯人員的 Excel：每個句子只出現一次，HTML 轉成可以移動、但不會被改壞的標記。",
      },
      {
        title: "匯入已完成的譯文",
        desc: "上傳填好的工作表，工具會檢查每個標記，再把譯文套用到來源商店資料。",
      },
      {
        title: "主題與圖片",
        desc: "準備翻譯後的主題 zip，並從來源商店整理主題使用的圖片。",
      },
      {
        title: "商品",
        desc: "把譯文填入來源商店的商品 CSV，產出可匯入的檔案；匯入失敗的商品可以單獨重新匯入。",
      },
      {
        title: "手動建立內容",
        desc: "列出需要手動建立的商品系列、頁面、部落格、政策與選單，以及對應的譯文。",
      },
      {
        title: "檢查搬移結果",
        desc: "逐項檢查新商店：商品、主題、商品系列、頁面、選單、桌機與手機畫面，以及發布設定。",
      },
    ],
  },
  roleFitAnalyzer: {
    tags: ["Claude API", "React", "產品工具"],
    tagline: "投遞前先判斷是否值得。",
    desc: "從真實求職痛點出發的決策輔助工具：貼上職缺說明，幾秒內得到匹配分數、強項與技能落差。",
    focus: "AI 產品策略 · 決策輔助",
    meta: {
      Role: "產品 + 設計 + 工程",
      Status: "已上線",
    },
    overview: {
      problemSummary: "求職很耗時，因為很難快速判斷一個職缺是否值得投遞。",
      problem:
        "每次投遞前都要讀職缺說明、猜自己是否符合，再花時間寫 cover letter。等到發現匹配度不高時，判斷的成本早就已經付出了。",
      solutionSummary:
        "一個 AI 工具，讀取職缺說明後直接回傳匹配分數、強項與技能缺口。",
      solution:
        "貼上職缺說明後，工具會產出匹配百分比、強項與缺口拆解、逐項技能比較，以及是否值得投遞的清楚摘要。結果會被保存，方便比較不同職缺。",
    },
    story: [
      {
        label: "問題",
        heading: "我在求職時，很難快速判斷一個職缺值不值得投。",
        body: "我正在職涯轉向，背景是 UX/UI，目標是 Design Engineer 或 Product Engineer。每份職缺說明的要求都不一樣，我常常花 20 到 30 分鐘準備投遞，最後才發現匹配度很低。我需要一個更快的判斷方式。",
      },
      {
        label: "決策",
        heading: "我不想做 checklist，而是想做真正的比較工具。",
        body: "手動勾選技能雖然簡單，但不夠細緻也不符合真實求職情境。我希望使用者只要貼上職缺說明，就能得到有脈絡的判斷。這讓 Claude API 成為合適選擇：輸入清楚、輸出可結構化，問題也足夠真實。",
      },
      {
        label: "取捨",
        heading: "Prompt 是核心，也因此最容易出錯。",
        body: "分析品質高度依賴 prompt。早期版本常回傳不一致的結果，導致 UI 壞掉。若職缺說明本身缺少明確需求，工具會顯示不匹配技能，而不是假裝分析仍然可靠。",
      },
      {
        label: "建置",
        heading: "React 前端、Claude API，週末完成並部署到 Vercel。",
        body: "這是一個單頁 React app。主畫面是 textarea 與分析按鈕，回傳的結構化 JSON 會驅動分數環、技能條與摘要卡。我也加入 localStorage 的歷史紀錄，方便比較多個職缺說明。",
      },
      {
        label: "結果",
        heading: "我真的拿它來求職，也改變了投遞策略。",
        body: "不是比喻：在促使我做這個工具的那段求職期間，我真的用它來篩選職缺，投遞時間大約減半。更重要的是，它改變了我的篩選標準：我不再投遞匹配度低於 60% 的職缺，而是專注在缺口可以學起來、而不是根本不符的角色。比較已儲存的結果，也讓我更清楚了解市場。",
      },
    ],
    productLens: [
      "職涯轉換者與求職者，需要快速判斷一個職缺是否值得投遞。",
      "降低投遞前的判斷時間，並讓技能落差變得足夠具體、可行動。",
      "用 AI 比較完整職缺說明與候選人背景，而不是要求使用者手動填 checklist。",
      "節省的投遞時間、投遞或略過的決策信心，以及跨多個職缺說明的重複使用。",
    ],
  },
  runApp: {
    tags: ["React", "Supabase", "產品流程"],
    tagline: "零時差的一起跑步。",
    desc: "設計並打造完整跑步產品：包含登入、即時 GPS 追蹤與社群回饋循環，幫助使用者維持動力。",
    focus: "完整產品流程 · 社群回饋循環",
    meta: { Role: "產品設計 + 前端" },
    overview: {
      problemSummary: "跑步 app 很會記錄數字，卻不一定讓你想明天再跑。",
      problem:
        "我開始跑步後發現，真正讓我持續下去的不是數據，而是朋友的鼓勵。但很多跑步 app 並沒有讓分享與互動變得自然。",
      solutionSummary: "一個結合 GPS 追蹤與社群 feed 的 full-stack 跑步 app。",
      solution:
        "包含 Supabase 登入、Leaflet.js 即時路線追蹤，以及可以發佈跑步紀錄、互動與追蹤朋友的社群 feed。",
    },
    inspiration: "一句話！要不要一起跑步🏃",
    process: [
      {
        title: "先設計，再實作",
        desc: "先在 Figma 定義完整流程，包含追蹤、發佈與瀏覽，再開始寫程式。設計限制也影響了元件架構。",
      },
      {
        title: "真實後端，不用假資料",
        desc: "使用 Supabase 處理登入與資料庫，讓每筆跑步紀錄與每個使用者都是真實狀態。",
      },
      {
        title: "Leaflet.js 即時 GPS",
        desc: "透過瀏覽器 geolocation API 串接 Leaflet.js，並處理權限拒絕、GPS 飄移等邊界情境。",
      },
      {
        title: "手機優先",
        desc: "跑步時使用者多半拿手機，所以開始跑步、發文與互動都以單手操作為優先。",
      },
    ],
    productLens: [
      "需要記錄進度，也需要社群動力維持習慣的 casual runners。",
      "不只追蹤數字，而是建立跑步、分享、回饋之間的輕量循環。",
      "優先做真實登入、儲存跑步紀錄與社群 feed，讓 demo 像真正產品而不是靜態原型。",
      "跑步完成率、發文率、回訪率，以及與朋友活動互動的頻率。",
    ],
  },
  planify: {
    tags: ["Vue", "生產力工具"],
    tagline: "計畫真正有用的時候，是它能告訴你下一步該做什麼。",
    desc: "一個 workspace planning 工具，將目標拆成可執行步驟，並把團隊任務、負責人、期限與個人 focus work 放在同一個工作區。",
    focus: "目標規劃 · 團隊執行",
    meta: { Role: "產品 UX + 前端", Stack: "Vue · Vite" },
    overview: {
      problemSummary:
        "很多任務工具能追蹤工作，卻不一定能幫助團隊決定下一步該做什麼。",
      problem:
        "當目標、專案看板、負責人、期限與個人優先事項分散在不同脈絡裡，規劃本身就會變成另一個任務。真正的問題不只是記錄工作，而是如何把一個目標轉成清楚步驟，並讓每個人知道下一個有用行動。",
      solutionSummary:
        "Planify 將 goal planning、kanban execution、personal focus 與 calendar timing 放進同一個 workspace。",
      solution:
        "使用者可以先建立 goal plan，Planify 會把它拆成成功標準、第一個 milestone、下一步 action 與 review tasks。這些工作會同步出現在專案看板、個人 focus list 與 timeline view，讓團隊能從規劃直接進入執行，不需要重新整理脈絡。",
    },
    inspiration: "各就各位！！我們要下一步啦！",
    process: [
      {
        title: "以目標為起點建立任務",
        desc: "設計從 outcome 開始的建立流程，讓使用者先定義目標，再產出第一批執行步驟，而不是手動從空白任務開始。",
      },
      {
        title: "工作區層級的架構",
        desc: "建立 project selection、members、owners、priorities 與 statuses，讓看板能支援團隊規劃，而不只是個人 task tracking。",
      },
      {
        title: "個人執行的 Focus 視圖",
        desc: "新增 My Tasks view，根據 status、priority 與 due date 推薦下一個任務，並區分 due today、upcoming、review 與 completed work。",
      },
      {
        title: "看板之外的交付視圖",
        desc: "串接 board、list、timeline 與 settings views，讓使用者能用不同角度檢視工作，但不需要重複建立任務資料。",
      },
    ],
    productLens: [
      "需要把目標轉成可見任務、負責人與下一步行動的小型團隊與 solo builders。",
      "縮短規劃到執行之間的落差，讓 goals、team board 與 personal focus 留在同一個系統。",
      "以 goal planning 作為起點，再把拆解出的工作分配到 board、personal 與 timeline contexts。",
      "從建立目標到開始第一個 action 的時間、open task progress、overdue tasks，以及使用者能否快速辨識下一步任務。",
    ],
  },
  easyBank: {
    tags: ["React", "CSS", "信任感 UX"],
    tagline: "用精準前端打造值得信任的銀行體驗。",
    desc: "研究銀行產品如何透過資訊層級、回饋與一致實作傳達信任感的介面練習。",
    focus: "信任感 UX · Design system",
    meta: { Role: "UI 策略 + 前端" },
    overview: {
      problemSummary: "銀行必須安全可信，但也不能有距離。",
      problem:
        "數位銀行需要透過視覺語言建立信任。研究真實 app 後可以看到，顏色、層級與微互動都在默默影響使用者信心。",
      solutionSummary:
        "以嚴謹 design token 建構的模組化 React component system。",
      solution:
        "我不是直接複製既有銀行app，而是身為使用者時，我會希望有什麼改變後，透過 CSS variables 維持每個元件的一致性。",
    },
    inspiration: "好的前端實作，讓你攔不住地發大財！",
    process: [
      {
        title: "先研究再建置",
        desc: "分析多個銀行 app，理解視覺模式如何建立可信感，而不只是看起來像什麼。",
      },
      {
        title: "Design token 系統",
        desc: "用 CSS variables 管理顏色、間距與字級，讓一致性不需要靠手動記憶。",
      },
      {
        title: "元件架構",
        desc: "餘額卡、交易列表、匯率模組與轉帳表單都以可重用元件拆分。",
      },
    ],
    productLens: [
      "需要快速理解帳戶狀態、交易與操作的銀行使用者。",
      "透過清楚層級與互動回饋，讓金融操作更清楚、一致且可信。",
      "建立 token-based component system，讓信任訊號在不同流程中保持一致。",
      "任務清晰度、錯誤預防、感知信任度，以及找到關鍵帳戶資訊的速度。",
    ],
  },
  bookFlight: {
    tags: ["React", "表單 UX", "錯誤預防"],
    tagline: "訂好機票，提早請假，出發吧！",
    desc: "一個訂票流程原型，透過驗證規則與條件式介面狀態預防常見錯誤。",
    focus: "商業規則 · 錯誤預防",
    meta: { Role: "UI/ UX + 前端" },
    overview: {
      problemSummary: "訂票表單充滿使用者不應該能犯的錯。",
      problem:
        "回程日期早於去程、單程與來回狀態不清楚、表單未完成就能送出，這些都是常見且可避免的問題。",
      solutionSummary: "讓 UI 主動處理驗證，而不是把負擔丟給使用者。",
      solution:
        "回程日期不可早於去程；單程模式隱藏不相關欄位；只有表單完整時才能提交。",
    },
    inspiration: "無止盡的等待連假，我現在就想出去玩！！",
    process: [
      {
        title: "整理失敗情境",
        desc: "列出自己曾遇過或看過的訂票錯誤，並把每個錯誤轉成設計限制。",
      },
      {
        title: "日期驗證",
        desc: "元件層級限制回程日期不能早於去程，並提供即時視覺回饋。",
      },
      {
        title: "條件式 UI",
        desc: "單程模式直接移除回程日期區塊，降低不必要資訊與錯誤機會。",
      },
    ],
    productLens: [
      "希望快速完成訂票，且避免日期、路線或乘客數錯誤的旅客。",
      "在送出前預防無效輸入，降低訂票流程摩擦。",
      "把商業規則直接編進 UI 狀態，包括單程、日期順序與完成條件。",
      "表單完成率、避免的驗證錯誤、可提交前所需時間與欄位修正頻率。",
    ],
  },
  goTravel: {
    tags: ["HTML/CSS", "內容策略", "版面設計"],
    tagline: "感同身受的旅行家",
    desc: "研究如何透過圖片、內容層級與畫面排版引導旅遊探索的介面練習。",
    focus: "內容層級 · 探索體驗",
    meta: { Role: "UI/UX + 設計系統" },
    overview: {
      problemSummary: "旅遊網站常把感受埋在過多資訊下面。",
      problem:
        "使用者剛開始探索目的地時，不一定想先讀大量文字。很多旅遊網站追求資訊完整，卻讓人感受不到想出發的理由。",
      solutionSummary: "以圖片優先的版面，讓目的地先說話。",
      solution:
        "用 CSS Grid 與 Flexbox 建立卡片式版面，讓圖片先引導情緒，文字再支援決策。",
    },
    inspiration: "我嚮往的永遠是下一站要去哪！",
    process: [
      {
        title: "以視覺為優先的限制",
        desc: "設定規則：每個區塊都要先透過圖片傳達目的，再由文字補充。",
      },
      {
        title: "以 CSS Grid 作為結構",
        desc: "用 Grid 安排目的地卡片，讓版面本身呈現多樣與豐富感。",
      },
      {
        title: "手機優先",
        desc: "手機上卡片堆疊、桌機展開成 grid，符合旅行中用手機瀏覽的情境。",
      },
    ],
    productLens: [
      "正在瀏覽目的地、需要快速情緒與實用訊號的旅客。",
      "讓使用者透過圖片快速掃描選項，再用內容支援比較與決策。",
      "採用 visual-first grid，讓不同目的地在桌機與手機上都能快速被理解。",
      "目的地點擊率、捲動深度、收藏目的地，以及比較選項的速度。",
    ],
  },
  publicTransp: {
    tags: ["UI 設計", "資訊架構", "行動裝置"],
    tagline: "搞清楚自己在哪裡。",
    desc: "由台灣與倫敦的跨城市觀察發展出的交通產品概念：在決策瞬間呈現正確即時資訊，好的交通設計不是顯示更多資料，而是在正確時間顯示正確資料。",
    focus: "資訊架構 · 即時資訊 UX",
    meta: { Role: "產品 UI/ UX + 設計系統" },
    overview: {
      problemSummary: "交通 app 顯示太多資訊，真正問題是過濾，而不是取得資料。",
      problem:
        "從台灣到倫敦，我都感受到複雜交通系統的相同痛點：資料很多，但使用者在移動中真正需要的是被優先排序後的資訊。",
      solutionSummary: "一個重視資訊優先級，而不是一次顯示所有資料的交通介面。",
      solution:
        "透過清楚層級、即時更新與快速搜尋，把複雜交通資料整理成移動中也能快速判斷的體驗。",
    },
    inspiration: "拜託別再罷工了！我就是想回家！",
    process: [
      {
        title: "跨文化觀察",
        desc: "在台灣日常使用交通系統，再到倫敦觀察更大規模的相同痛點。",
      },
      {
        title: "資訊層級",
        desc: "把公車、火車、捷運與高鐵整理成一致層級，支援快速掃描。",
      },
      {
        title: "即時行為設計",
        desc: "思考 live data 應該如何更新，讓資訊可信而不是干擾使用者。",
      },
      {
        title: "即時搜尋與篩選",
        desc: "輸入後立即回應，降低移動中做決策的摩擦。",
      },
    ],
    productLens: [
      "在高壓時間內使用複雜交通系統的通勤者與旅客。",
      "透過過濾資訊，讓即時交通資料更容易被信任與行動。",
      "圍繞資訊優先級設計，而不是顯示更多資料，特別是搜尋、即時更新與路線掃描。",
      "做出路線決策的時間、搜尋成功率、錯過轉乘減少，以及對即時狀態的信心。",
    ],
  },
  shuppatsu: {
    tags: ["iOS", "生產力工具", "多感官設計"],
    tagline: "還可以化妝化多久？！",
    desc: "一款以小工具為主的 iOS App，透過一眼就能看懂的倒數、有趣的插圖，以及越來越急促的聲音與震動回饋，幫助使用者掌握出門時間。",
    focus: "一眼可讀的 UX · 多感官互動",
    meta: {
      Role: "產品 UX + 開發",
    },
    overview: {
      problemSummary: "知道現在幾點，和知道還剩多少時間，是兩回事。",
      problem:
        "準備出門時，常常要反覆看時鐘，在腦中計算還剩多少時間。傳統鬧鐘只在時間到了才提醒，很難讓人感受到出門前這段時間的流逝。挑戰在於：如何傳達剩餘時間，又不需要使用者一直盯著螢幕。",
      solutionSummary:
        "Shuppatsu 以小工具為主，讓出門時間看得到、聽得到，也感覺得到。",
      solution:
        "使用者可以排定出門時間，或用可自訂的預設時長直接開始倒數。主畫面小工具提供一眼可讀的時間感，表情豐富的企鵝插圖傳達倒數狀態；隨著出門時間接近，漸進的聲音、震動回饋與本機通知會傳達越來越強的急迫感。",
    },
    inspiration: "「現在到底幾點！！！！！」",
    process: [
      {
        title: "以小工具為主的體驗",
        desc: "把主畫面小工具設計成主要的資訊介面，讓使用者不必反覆打開 App 就能查看剩餘時間。小型與中型小工具共用同一個出門時間與倒數狀態。",
      },
      {
        title: "由狀態驅動的互動",
        desc: "定義三種狀態：待機、倒數中與已超時。每種狀態都搭配清楚的時間資訊與表情豐富的企鵝插圖。倒數到零之後不會停下，而是繼續顯示已經超過多少時間。",
      },
      {
        title: "個人化的出門流程",
        desc: "設計排程出門與可自訂的「快速開始」預設，配合不同的日常習慣。使用者可以立即開始倒數，或調整偏好的時長，不必進入複雜的設定。",
      },
      {
        title: "急迫感的節奏",
        desc: "設計三種受木魚啟發的聲音模式，節奏越來越快、音調越來越高，並同步震動回饋。本機通知則把出門提醒延伸到背景執行與鎖定畫面。",
      },
    ],
    productLens: [
      "需要管理每天出門流程、想在準備時掌握剩餘時間，又不想一直看手機的人。",
      "透過一眼可讀的資訊與依情境調整的感官回饋，降低出門前追蹤時間的認知負擔。",
      "以主畫面小工具作為主要資訊介面，搭配依狀態變化的插圖、漸進的聲音與震動回饋。",
      "手動查看時間的頻率、開始倒數所需的時間、感官提示的辨識度，以及使用者是否覺得回饋有幫助而不是干擾。",
    ],
  },
};

function mergeArrayByIndex(base = [], translated = []) {
  return base.map((item, index) => {
    const copy = translated[index];
    if (!copy) return item;
    if (typeof copy === "string") return { ...item, value: copy };
    return { ...item, ...copy };
  });
}

export function localizeProject(project, language) {
  if (language !== "zh") return project;

  const copy = PROJECT_ZH[project.id];
  if (!copy) return project;

  return {
    ...project,
    name: copy.name ?? project.name,
    tags: copy.tags ?? project.tags,
    tagline: copy.tagline ?? project.tagline,
    desc: copy.desc ?? project.desc,
    summary: copy.summary ?? project.summary,
    focus: copy.focus ?? project.focus,
    meta: {
      ...project.meta,
      ...(copy.meta ?? {}),
    },
    overview: {
      ...project.overview,
      ...(copy.overview ?? {}),
    },
    story: mergeArrayByIndex(project.story, copy.story),
    process: mergeArrayByIndex(project.process, copy.process),
    productLens: mergeArrayByIndex(project.productLens, copy.productLens).map(
      (item) => ({
        ...item,
        label: lensLabelsZh[item.label] ?? item.label,
      }),
    ),
    inspiration: copy.inspiration ?? project.inspiration,
    // Structured sections are translated whole, not merged field by field.
    decisions: copy.decisions ?? project.decisions,
    reflection: copy.reflection ?? project.reflection,
  };
}
