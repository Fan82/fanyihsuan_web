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
    desc: "一個給小型網店團隊管理商品、訂單與顧客的後台。",
    focus: "前端架構 · 非同步狀態",
    meta: {
      Role: "設計 + 全端開發",
      Status: "已上線",
    },
    decisions: {
      items: [
        {
          question: "介面應該在什麼時候更新？",
          title: "樂觀更新與悲觀更新",
          blocks: [
            {
              type: "p",
              text: "我用一個問題判斷：請求失敗時，這個改變能多安全地復原？精選開關立即更新，失敗時只復原那一個商品；刪除則等伺服器確認後，才把商品從列表移除。",
            },
            {
              type: "figure",
              media: "video",
              src: "/projects/ecommerceAdmin/case/d1-updates.mp4",
              poster: "/projects/ecommerceAdmin/case/d1-updates.webp",
              alt: "網路很慢時，精選開關立即切換，被刪除的商品則以處理中狀態留在列表",
              caption:
                "Slow 3G 下：開關立即切換；被刪除的商品標成處理中，等伺服器確認。",
            },
          ],
          learned: "適合的更新策略，取決於失敗的代價。",
        },
        {
          question: "哪些該放在伺服器，哪些該放在瀏覽器？",
          title: "Server Components 與 Client Components",
          blocks: [
            {
              type: "p",
              text: "只讀資料的頁面用 Server Components 直接呼叫 store 函式，資料庫憑證因此留在伺服器。只有需要互動的部分（例如精選開關）在瀏覽器執行，資料變更經由 Route Handlers 處理。",
            },
            {
              type: "figure",
              media: "diagram",
              name: "dataFlow",
              labels: { read: "讀取", update: "更新" },
              caption: "讀取直接走 store；變更經過 Route Handlers。",
            },
          ],
          tradeoff: "資料變更要多寫 API 路由，元件邊界也得事先規劃。",
          learned: "依職責拆分元件，讓我看清資料該放在哪裡、互動該在哪裡發生。",
        },
        {
          question: "為什麼部署後資料消失了？",
          title: "從記憶體儲存搬到 PostgreSQL",
          blocks: [
            {
              type: "p",
              text: "存在伺服器記憶體的資料，每次 Vercel 重新啟動伺服器就會消失，所以我搬到 Supabase PostgreSQL。商品早就透過 store 存取，只要換掉 store；訂單和顧客得先各自建立 store。",
            },
            {
              type: "figure",
              media: "diagram",
              name: "migrationPaths",
              labels: {
                productsLane: "商品",
                othersLane: "訂單與顧客",
                productCallers: "頁面與 Route Handlers",
                store: "Product store",
                before: "搬移前",
                after: "搬移後",
                memory: "記憶體",
                db: "PostgreSQL",
                otherPages: "頁面",
                mockApi: "Mock API",
                othersNote: "沒有 store 可以替換，只好先建一個。",
              },
              caption:
                "商品在同一個 store 後面換掉儲存方式；訂單和顧客當時還沒有東西可換。",
            },
          ],
          tradeoff: "要處理非同步查詢、環境設定，還要多維護一個測試資料庫。",
          learned:
            "當初為了整理程式碼加的一層，後來決定了換儲存方式要花多少力氣。",
        },
      ],
    },
    reflection: {
      heading: "這個作品如何改變我做介面的方式",
      paragraphs: [
        "當 UI/UX 設計師時，我想的是使用者按下按鈕後該發生什麼。做這個作品讓我開始想按鈕背後的事：請求失敗、兩個操作同時發生，以及日後儲存方式改變。",
      ],
    },
  },
  shopifyTranslation: {
    tags: ["流程設計", "UX 設計", "HTML / JavaScript"],
    name: "Shopify 翻譯流程工具",
    tagline: "一步步引導，把商店重建成另一種語言。",
    desc: "八個步驟的瀏覽器工具，用來把客戶的 Shopify 商店重建成繁體中文站。",
    focus: "流程設計 · 問題解決",
    meta: {
      Role: "前端工程師 · 獨自負責設計與開發",
      Stack: "HTML · JavaScript · 瀏覽器 API",
      Status: "使用中",
    },
    summary: [
      {
        label: "問題",
        text: "把英文 Shopify 商店重建成繁體中文站，要走八個前後相依的步驟。",
      },
      {
        label: "做法",
        text: "一個單一檔案的瀏覽器工具，依序解鎖步驟，並檢查每一次合併。",
      },
      {
        label: "成果",
        text: "台灣站已以預覽模式上線。2,824 筆原始資料整理到 1,367 筆交給翻譯，93 個商品全部填入，標記錯誤 0 筆。",
      },
    ],
    story: [
      {
        label: "背景與問題",
        paragraphs: [
          "我把精品品牌的英文 Shopify 商店重建成台灣的繁體中文站。一個檔案出錯（例如 Excel 把 ID 變成 8.1E+12），後面每一步就全錯。",
        ],
        flow: {
          label: "四個階段，八個步驟",
          caption: "每一步的檔案交給下一步使用。",
          stages: [
            { name: "準備資料", steps: ["來源商店資料", "翻譯範圍"] },
            { name: "完成翻譯", steps: ["翻譯工作表", "匯入已完成的譯文"] },
            { name: "搬移內容", steps: ["主題與圖片", "商品", "手動建立內容"] },
            { name: "檢查", steps: ["檢查搬移結果"] },
          ],
        },
      },
    ],
    decisions: {
      items: [
        {
          kind: "設計決策",
          question: "八個容易出錯的步驟，怎麼讓人不走偏？",
          blocks: [
            {
              type: "p",
              text: "錯誤都出在步驟之間的交接，所以我引導整個流程：前一步的檔案檢查通過，下一步才會解鎖。",
            },
            {
              type: "figure",
              media: "image",
              src: "/projects/shopifyTranslation/case/d1-step-check.webp",
              srcMobile: "/projects/shopifyTranslation/case/d1-step-check-mobile.webp",
              alt: "八個步驟中的第 1 步：兩個匯出檔都已檢查通過，右側資料檢查面板確認後才能按「確認並繼續」",
              caption: "兩個匯出檔都通過檢查前，第 2 步保持鎖定。",
            },
          ],
          tradeoff: "比檢查清單嚴格：有把握的步驟也不能跳過。",
        },
        {
          kind: "設計決策",
          question: "怎麼讓翻譯人員調整格式，又不會把 HTML 改壞？",
          blocks: [
            {
              type: "p",
              text: "行銷團隊用 Excel 翻譯，一個壞掉的標籤就會進到正式商店。所以 HTML 換成可移動的 `〔1〕文字〔/1〕` 這類標記，標記有問題的列保留原文。",
            },
            { type: "demo", name: "markerMerge" },
          ],
          tradeoff: "被標出的那一列維持英文直到修正，比壞掉的 HTML 上線安全。",
        },
        {
          kind: "工程決策",
          question: "不能跑腳本，怎麼處理 ZIP 和 Excel？",
          blocks: [
            {
              type: "p",
              text: "公司電腦不能執行腳本，也不能裝自訂 App，所以工具是單一 HTML 檔，只用瀏覽器原生 API。",
            },
            {
              type: "figure",
              media: "diagram",
              name: "browserFiles",
              labels: {
                boundary: "全部在瀏覽器裡 · 不經伺服器",
                input: "ZIP · XLSX · CSV",
                read: "解壓縮與解析",
                check: "檢查與合併",
                output: "給下一步的檔案",
              },
              caption: "在同一個頁面裡讀取、檢查、輸出。",
            },
          ],
          tradeoff: "程式碼比用套件多，但雙擊就能執行。",
        },
      ],
    },
    reflection: {
      paragraphs: [
        "步驟鎖是為了安全而設，但遇到有把握的步驟，我還是想跳過。如果其他團隊開始使用，這是我第一個要測的地方。",
      ],
    },
  },
  roleFitAnalyzer: {
    tags: ["Claude API", "React", "產品工具"],
    tagline: "投遞前先判斷是否值得。",
    desc: "比對你的履歷與職缺說明，回傳匹配分數、技能落差與下一步建議的工具。",
    focus: "AI 產品策略 · 決策輔助",
    meta: {
      Role: "產品 + 設計 + 工程",
      Status: "公開 Beta",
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
        label: "背景與問題",
        paragraphs: [
          "從 UX/UI 設計轉向 Design Engineer 的過程中，我發現每份職缺說明的要求都略有不同。我常花 20 到 30 分鐘準備投遞，最後才發現匹配度很低。",
        ],
      },
    ],
    decisions: {
      items: [
        {
          kind: "產品決策",
          question: "讓使用者勾選技能，還是交給 AI 比對？",
          blocks: [
            {
              type: "p",
              text: "技能清單做起來簡單，但看不到脈絡，例如某個落差能不能學起來。所以使用者貼上履歷和完整的職缺說明，AI 回傳匹配分數、強項、落差與下一步建議。",
            },
            {
              type: "figure",
              media: "image",
              src: "/projects/roleFitAnalyzer/case/d1-result.webp",
              alt: "一次分析的結果：匹配分數、對照職缺要求的技能拆解，以及下一步建議",
              caption: "一次分析：分數、對照職缺要求的技能、下一步建議。",
            },
          ],
        },
        {
          kind: "工程決策",
          question: "怎麼讓 AI 的輸出穩定到介面可以用？",
          blocks: [
            {
              type: "p",
              text: "分數環、技能條和摘要都由結構化 JSON 產生，所以只要回答格式不一致，介面就會壞掉，早期版本就發生過。職缺說明缺少明確要求時，工具會顯示未匹配的技能，不假裝分析仍然可靠。",
            },
            {
              type: "figure",
              media: "diagram",
              name: "aiFlow",
              labels: {
                input: "履歷 + 職缺說明",
                inputWarn: "要求寫得模糊",
                server: "伺服器 · /api/analyze",
                prompt: "Prompt → Claude API",
                json: "結構化 JSON",
                jsonWarn: "格式不一致",
                ui: "分數 · 技能 · 下一步",
              },
              caption: "兩個容易出錯的地方：模糊的職缺說明，和介面讀不懂的 JSON。",
            },
          ],
          learned: "Prompt 是核心，也因此最容易出錯。",
        },
      ],
    },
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
    desc: "一款以小工具為主的 iOS App，用一眼就能看懂的倒數，和越來越急促的聲音與震動，幫人掌握出門時間。",
    focus: "一眼可讀的 UX · 多感官互動",
    meta: {
      Role: "產品 UX + 開發",
    },
    heroImage: {
      src: "/projects/shuppatsu/hero-states.webp",
      srcSet:
        "/projects/shuppatsu/hero-states-1040.webp 1040w, /projects/shuppatsu/hero-states.webp 2080w",
      alt: "Shuppatsu! 的三個畫面：尚未設定出門時間、倒數中、已超過出門時間",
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
    story: [
      {
        label: "背景與問題",
        paragraphs: [
          "準備出門時，常常要反覆看時鐘，在腦中計算還剩多少時間。鬧鐘只在時間到了才響，所以挑戰在於：不必一直盯著螢幕，也能掌握剩下的時間。",
        ],
      },
    ],
    decisions: {
      items: [
        {
          kind: "設計決策",
          question: "倒數應該放在哪裡？",
          blocks: [
            {
              type: "p",
              text: "放在主畫面。小工具是主要的資訊介面，不必打開 App 就能看剩餘時間；小型與中型小工具共用同一個出門時間與倒數。",
            },
            {
              type: "figure",
              media: "image",
              src: "/projects/shuppatsu/case/d1-widgets.webp",
              alt: "iPhone 主畫面上的 Shuppatsu! 小型與中型小工具",
              caption: "小型與中型小工具共用同一個倒數。",
            },
          ],
        },
        {
          kind: "設計決策",
          question: "倒數到零之後會怎樣？",
          blocks: [
            {
              type: "p",
              text: "App 有三種狀態：待機、倒數中、已超時，每一種都把時間和一個企鵝姿勢放在一起。倒數到零不會停下，而是繼續顯示已經超過多久。",
            },
            {
              type: "figure",
              media: "image",
              src: "/projects/shuppatsu/case/d2-zero.webp",
              srcMobile: "/projects/shuppatsu/case/d2-zero-mobile.webp",
              alt: "出門前 5 秒，企鵝提著包包等待；超過 12 秒後，紅字顯示已超過出門時間，計時繼續走",
              caption: "出門前 5 秒與超過 12 秒：標題變紅，計時繼續走。",
            },
          ],
        },
        {
          kind: "設計決策",
          question: "怎麼快速開始倒數？",
          blocks: [
            {
              type: "p",
              text: "可以選今天或明天的出門時間，也可以直接點「快速開始」的預設時長。預設時長能在主畫面直接編輯，以 5 分鐘為單位，範圍 5 到 180 分鐘。",
            },
            {
              type: "figure",
              media: "image",
              src: "/projects/shuppatsu/case/d3-routines.webp",
              srcMobile: "/projects/shuppatsu/case/d3-routines-mobile.webp",
              alt: "有今天與明天分頁的出門時間選擇器，以及有三個預設時長的快速開始編輯畫面",
              caption: "設定出門時間，或用可以編輯的快速開始預設時長。",
            },
          ],
        },
        {
          kind: "多感官設計",
          question: "不看螢幕，怎麼感覺到時間緊迫？",
          blocks: [
            {
              type: "p",
              text: "三種受木魚啟發的提示音，越接近出門節奏越快、音調越高，每一下都同步震動。本機通知則把提醒延伸到背景與鎖定畫面。",
            },
            {
              type: "figure",
              media: "diagram",
              name: "rhythm",
              labels: {
                cues: ["第一次提示", "第二次提示", "出門時間到"],
                axisStart: "0 ms",
                axisEnd: "800 ms",
              },
              caption: "每次提示的敲擊從 2 下、3 下到 8 下，間隔越來越短、音調越來越高。",
            },
          ],
        },
      ],
    },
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
