# 作品集全站改版：基準與驗收紀錄

目標：專案頁「看圖就懂重點，有興趣再讀字」。每頁影像佔頁面高度 30% 以上、字數 450 以內、桌機頁首主圖至少與內文欄同寬、每個案例段落一張圖。

## 量測方法

- 視窗 1024 × 800，只計算大於 200 × 120px 的圖片、影片與圖表（`[data-figure]`）。
- 影像佔比：影像在頁面垂直方向涵蓋的高度 ÷ 頁面高度，並排的圖只算一次。
- 字數：整頁 `document.body.innerText` 以空白切開計算，與規劃文件的數字一致（Ecommerce Admin 改版前 868）。中文版改算「漢字數＋英文字數」，不能直接和英文的 450 比較。
- 腳本：`node docs/redesign/measure.cjs <網址> [en|zh]`，需要 Playwright。

## 改版前基準（正式站 fanyihsuan-web.vercel.app，2026-12-18）

Lighthouse 12，行動裝置預設設定，每頁跑三次取中位數。

| 頁面 | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Ecommerce Admin | 96 | 95 | 100 | 91 |
| Shopify Translation | 98 | 96 | 100 | 92 |
| Role Fit Analyzer | 98 | 93 | 100 | 92 |
| Shuppatsu! | 98 | 95 | 100 | 92 |

| 頁面 | 頁面高度 | 影像佔比 | 字數 | 頁首主圖寬 |
|---|---|---|---|---|
| Ecommerce Admin | 5,772px | 4% | 868 | 432px |
| Shopify Translation | 5,209px | 6% | 978 | 432px |
| Role Fit Analyzer | 2,475px | 17% | 466 | 432px |
| Shuppatsu! | 2,423px | 18% | 422 | 432px |

## 階段進度

### 階段 1｜共用元件（完成）

- 頁首改成上文下圖，主圖最寬 1040px。沒有影片的頁面，圖片高度上限 80vh（最高 760px），正方形圖在換新主圖前不會佔滿一整個螢幕。
- 案例段落新增 `figure` 區塊：`media` 可以是 `video`、`image` 或 `diagram`，下方一行 `caption`。影片或圖片檔不存在時，整個 figure（含 caption）自動隱藏。
- 影片 `figure` 模式：muted、loop、playsinline，捲到畫面上才播放，`preload="metadata"`，有 poster；減少動態時不自動播放，改顯示控制列。
- 圖表改用程式畫（`src/pages/ProjectDetail.jsx` 的 `FlowArrow`、`flow-node`），中英文共用同一張圖，只換文字。圖內文字一律 14px 以上。
- 文字進場動畫改成只套用在載入後才捲入畫面的文字。原本首屏文字也會先透明再淡入，讓 LCP 從 1.6 秒延後到 3.0 秒。

### 階段 2｜Ecommerce Admin（完成）

改版前原文備份：`docs/case-study-originals/ecommerceAdmin.md`。

| 驗收項目 | 結果 |
|---|---|
| 影像佔比 30% 以上 | 41% |
| 字數 450 以內 | 424 |
| 頁首主圖至少與內文欄同寬 | 928px（內文欄 664px） |
| 每段一張圖 | D01 操作短片，D02、D03 圖表；比較表已移除 |
| 375px 寬圖內文字 14px 以上 | 14px，無橫向捲軸 |
| Lighthouse Performance 不低於 96 | 本機 97～98（LCP 1.6 秒） |
| 中文版同步 | 完成，內容與英文版一一對應 |

D01 短片：從 demo 站 Products 頁錄製，Chrome 模擬慢速網路（延遲 2 秒、50 KB/s），頁面縮放 2 倍錄成 2x 畫面，裁成 1440 × 810、8.6 秒、H.264 約 139 KB；poster 取刪除處理中的畫格。

### 階段 3｜Shopify Translation（完成）

改版前原文備份：`docs/case-study-originals/shopifyTranslation.md`（含砍掉的角色與限制清單、8 個商品部分重新匯入的經過，可當口說素材）。

| 驗收項目 | 結果 |
|---|---|
| 影像佔比 30% 以上 | 41%（改前 6%） |
| 字數 450 以內 | 448（改前 978） |
| 頁首主圖至少與內文欄同寬 | 853px（內文欄 664px） |
| 每段一張圖 | Context：八步驟流程圖；D01：步驟檢查截圖；D02：互動 demo；D03：瀏覽器內檔案處理圖 |
| 375px 寬圖內文字 14px 以上 | 14px，無橫向捲軸；D01 截圖在手機改用只含 Data check 面板的裁切版 |
| Lighthouse Performance 不低於 96 | 本機 95～97（同一台機器改版前 97，差距來自 TBT 波動，LCP 都是 1.5 秒左右） |
| 中文版同步 | 完成，內容與英文版一一對應 |

結構調整：

- 「角色與限制」併進 D03 的第一句與 meta 的 Role，不再單獨成段。
- 八步驟流程圖從 D01 移到 Context，D01 改放工具第 1 步的截圖，維持每段一張圖。
- Result 段落拿掉，「台灣站以預覽模式上線」併進 Summary 的 Result 卡片。
- 流程圖的階段與步驟編號改用 CSS counter，屬於裝飾，不計入頁面文字，螢幕報讀也不會唸。
- D02 的互動 demo 計為該段的圖（`data-figure`），它沒有另外加 caption，demo 內已有一行說明。

### 階段 4｜Role Fit Analyzer（進行中，缺分析結果截圖與新主圖）

改版前原文備份：`docs/case-study-originals/roleFitAnalyzer.md`（含 Product Lens 與完整故事段落）。

內容依線上版改寫：線上版已改成會員制（Supabase，帳號需 email 驗證）、伺服器端 `/api/analyze` 呼叫 Claude API、Beta 期間每人 3 次免費分析。Stack 補上 Supabase 與 Vercel，Status 改成 Public beta。

| 驗收項目 | 結果 |
|---|---|
| 影像佔比 30% 以上 | 37%（截圖補上後會再提高） |
| 字數 450 以內 | 306（截圖的 caption 補上後約 316） |
| 頁首主圖至少與內文欄同寬 | 640px，未達標；現有主圖是正方形，待換成桌機寬版截圖 |
| 每段一張圖 | D02 有流程圖；D01 結果截圖待補 |
| 圖內文字 14px 以上 | 14px，無橫向捲軸 |
| 中文版同步 | 完成 |

待補：`public/projects/roleFitAnalyzer/case/d1-result.webp`（分析結果截圖）與新的橫式主圖。線上版要登入才能分析，需要一組已驗證的測試帳號。

### 階段 5｜Shuppatsu!（完成，缺 widget 截圖）

改版前原文備份：`docs/case-study-originals/shuppatsu.md`（含 Inspiration、Process 四個小節與 Product Lens）。

| 驗收項目 | 結果 |
|---|---|
| 影像佔比 30% 以上 | 46%（改前 21%） |
| 字數 450 以內 | 331（改前 422） |
| 頁首主圖至少與內文欄同寬 | 928px（改前 640px） |
| 每段一張圖 | D02、D03 截圖，D04 節奏圖；D01 widget 截圖待補 |
| 375px 寬圖內文字 14px 以上 | 14px，無橫向捲軸 |
| Lighthouse Performance | 本機 91～94（中位數 93）；同一台機器改版前 94～95 |
| 中文版同步 | 完成；tagline 中英不同是刻意的在地化，維持原樣 |

做法與取捨：

- 畫面截自 `public/projects/shuppatsu/demo.html`，用 Playwright 固定時鐘（台北時間 07:20～07:47、出門時間 07:45）截出待機、倒數中、已超時，不必等 30 秒 demo。demo 介面只有中文與日文，英文頁的截圖也是中文介面。
- 頁首主圖改成三種狀態的手機畫面橫排（`hero-states.webp`，另有 1040px 寬的 `hero-states-1040.webp` 給手機）。首頁封面仍是 `hero-mockup.png`，階段 6 再決定是否同步。
- 頁首和 D02 原本都要放三種狀態，會重複。D02 改放「出門前 5 秒」與「超過 12 秒」兩個畫面，聚焦這段的決定：倒數到零不會停。
- D04 用節奏圖取代短片，因為自動播放的影片必須靜音。節奏資料取自 demo 的聲音設定：三次提示分別敲 2、3、8 下，間隔 130、100、80 ms，音高 1,800、2,100、2,400 Hz，每一下同步震動。
- Lighthouse：新主圖變成 LCP 元素（改版前是一段文字），LCP 從 1.4 秒變 1.6 秒。已改用 `srcset` 讓手機載入 1040px 版本、加上 `fetchpriority="high"`，並把主圖陰影從 `filter: drop-shadow` 換成 `box-shadow`。其餘差距主要是 TBT 在 270～370 ms 之間波動。
- 觀察（未處理）：tagline 與標籤使用的淺黃色 `#f3e29a` 在白底上對比很低，是改版前就有的問題，階段 6 可以一起看。

## 待補清單（每個階段結束、合併 main 前都要提醒 Fan）

- [ ] Role Fit Analyzer 分析結果截圖：`public/projects/roleFitAnalyzer/case/d1-result.webp`（Fan 自己截，2x，完整結果頁，由 Claude 裁切）。
- [ ] Role Fit Analyzer 橫式主圖：取代現在的正方形手機 mockup，可以和結果截圖同一次拍。
- [ ] iPhone Safari 實機確認 Ecommerce Admin D01 短片會自動播放。
- [ ] Shuppatsu! 主畫面 widget 截圖：`public/projects/shuppatsu/case/d1-widgets.webp`（Fan 從 iPhone 或模擬器截，Small 與 Medium 各一，由 Claude 裁切）。
- [ ] demo 站 bug：Ecommerce Admin 的 Silk Scarf（id 2）切換精選時，`PATCH /api/products/2` 回 500。
