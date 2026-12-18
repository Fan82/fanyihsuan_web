# Role Fit Analyzer 改版前原文（階段 4 前）

來源：commit 0a9b222。Product Lens 區塊與完整的故事段落都在這裡，可當口說素材。

## English (src/data/projects.js)

```js
    id: "roleFitAnalyzer",
    theme: "theme-rfa",
    work: { layout: "wide" },
    accent: "#05df72",
    name: "Role Fit Analyzer",
    tagline: "Know before you apply.",
    tags: ["Claude API", "React", "Product Tool"],
    meta: {
      Role: "Product + Design + Engineering",
      Stack: "React · Claude API · Vite",
      Year: "2026",
      Status: "Shipped",
    },
    desc: "A decision-support tool built from a real job-search pain point: paste a job description, get a match score, strengths, and skill gaps in seconds.",
    focus: "AI product strategy · Decision support",
    demoUrl: "https://role-fit-analyzer.vercel.app/",
    demoMobile: true,

    // overview kept for HeroSection context
    overview: {
      problemSummary:
        "Job hunting is slow because you can't tell fast enough if a role is worth pursuing.",
      problem:
        "Every application cycle looks the same: read a job description, guess whether you qualify, then spend time writing a cover letter. By the time you realise the match is low, you've already paid the decision cost.",
      solutionSummary:
        "An AI tool that reads a job description and returns your match score, strengths, and skill gaps.",
      solution:
        "Paste a job description and get back a match percentage, strengths and gaps, per-skill comparisons, and a clear summary of whether the role is worth applying to. Results are saved so you can compare different roles.",
    },

    // story — triggers the new StorySection in ProjectDetail
    story: [
      {
        label: "Problem",
        heading:
          "I was applying for jobs and couldn't tell fast enough if a role was worth it.",
        body: "I was in a career transition with a UX/UI background, aiming for Design Engineer or Product Engineer roles. Every job description asked for something slightly different, and I often spent 20–30 minutes preparing an application before realising the match was low. I needed a faster way to judge whether a role was worth it.",
      },
      {
        label: "Decision",
        heading:
          "Build a tool that does the comparison — not just a checklist.",
        body: "A manual checklist would have been easy, but it would not match the real job-search situation. I wanted users to paste a job description and receive a contextual judgment. That made Claude API a good fit: the input was clear, the output could be structured, and the problem was real enough to matter.",
      },
      {
        label: "Trade-off",
        heading:
          "The prompt is the core, which also makes it the easiest place for things to go wrong.",
        body: "The analysis quality depends heavily on the prompt. Early versions returned inconsistent results that broke the UI. If a job description lacks clear requirements, the tool shows unmatched skills instead of pretending the analysis is still reliable.",
      },
      {
        label: "Build",
        heading: "React frontend, Claude API, deployed on Vercel in a weekend.",
        body: "This is a single-page React app. The main screen is a textarea and analyse button; structured JSON drives the score ring, skill bars, and summary card. I also added localStorage history so multiple job descriptions can be compared.",
      },
      {
        label: "Result",
        heading: "I actually used it. It changed which jobs I applied to.",
        body: "Not metaphorically — I used it during the job search that prompted building it. It cut my application time by about half. More importantly, it changed my selection criteria: I stopped applying to roles under 60% match and started focusing on roles where the gaps were learnable rather than fundamental. Comparing saved results also helped me understand the market more clearly.",
      },
    ],

    productLens: [
      {
        label: "User",
        value:
          "Career switchers and job seekers who need to decide quickly whether a role is worth applying to.",
      },
      {
        label: "Product Goal",
        value:
          "Reduce decision time before applying and make skill gaps explicit enough to act on.",
      },
      {
        label: "Key Decision",
        value:
          "Use AI to compare a full job description against a candidate profile instead of forcing users through a manual checklist.",
      },
      {
        label: "Measure",
        value:
          "Application time saved, confidence in apply/skip decisions, and repeat usage across multiple job descriptions.",
      },
    ],

    screenCount: 0,
```

## 中文 (src/i18n/projectCh.js)

```js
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
```
