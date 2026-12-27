# 階段 7 刪掉的內容

來源：commit d8afd33（完整原文在該版本的 `src/data/projects.js` 與 `src/i18n/projectCh.js`）。這裡只列頁面上已經看不到的內容，可當面試口說素材。

## Ecommerce Admin

- D01 我學到的：適合的更新策略，取決於失敗的代價。（內文第一句已經說了）
- D01：開關更新失敗時，只復原那一個商品。
- D02 我學到的：依職責拆分元件，讓我看清資料該放在哪裡、互動該在哪裡發生。
- D03 取捨：要處理非同步查詢、環境設定，還要多維護一個測試資料庫。
- 反思的標題：這個作品如何改變我做介面的方式。

## Shopify Translation

- 台灣站的背景句，併進 Summary 的「問題」卡片。
- 流程圖的圖說：每一步的檔案交給下一步使用。
- D01 截圖的完整畫面：`public/projects/shopifyTranslation/case/d1-step-check.webp`，檔案還在。
- 反思段落，併進 D01 的內文。

## Role Fit Analyzer

- D02 我學到的：Prompt 是核心，也因此最容易出錯。

## Shuppatsu!

- D01：小型與中型小工具共用同一個出門時間與倒數。（小工具截圖補上後，圖說會顯示這句）
- 原本的 D03「怎麼快速開始倒數？」整段刪除。圖檔 `d3-routines.webp` 與 `d3-routines-mobile.webp` 還在，要恢復時把下面兩段貼回 `decisions.items` 的第三個位置，中英文都要貼。

```js
// src/data/projects.js
        {
          kind: "Design decision",
          question: "How do you start a countdown quickly?",
          blocks: [
            {
              type: "p",
              text: "Pick a departure time for today or tomorrow, or tap a Quick Start preset. Presets can be edited right from the main screen, in 5-minute steps from 5 to 180 minutes.",
            },
            {
              type: "figure",
              media: "image",
              src: "/projects/shuppatsu/case/d3-routines.webp",
              srcMobile: "/projects/shuppatsu/case/d3-routines-mobile.webp",
              alt: "The departure time picker with today and tomorrow tabs, and the Quick Start editor with three presets",
              caption: "Set a time, or use Quick Start presets you can edit.",
            },
          ],
        },
```

```js
// src/i18n/projectCh.js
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
```

`kind`（Design decision 等小標）已經不再顯示，貼回時可以刪掉那一行。

## 每一頁

- 頁首的標籤列，內容都已經在角色、技術或說明句裡。
- 決定左側的 Design decision、Engineering decision、Product decision 小標。
