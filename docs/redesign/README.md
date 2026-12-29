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
| 375px 寬圖內文字 14px 以上 | 圖表與截圖 14px，無橫向捲軸；D01 截圖在手機改用只含 Data check 面板的裁切版。D02 互動 demo 內的文字是 12～13px，當時漏量，階段 6 補量後決定維持 |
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

### 階段 6｜收尾（完成，2026-12-26 合併到 main）

#### 首頁封面同步

- 首頁的專案封面改成直接讀案例頁的 `heroImage`，主圖只要設定一次，兩頁就會一致。目前只有 Shuppatsu! 有新主圖；Role Fit Analyzer 補上橫式主圖後，首頁會自動跟著換。
- Ecommerce Admin 兩頁本來就是同一支影片；Shopify Translation 首頁用中英對照版型，維持原樣。
- 封面的 `sizes` 依實際顯示寬度設定：手機載入 1040px 版本，2x 螢幕的桌機才載入 2080px 版本。

#### 中英一致與用語

- Shuppatsu! 中文版主圖的 alt 原本顯示英文：`localizeProject` 沒有套用 `heroImage`，已修正。
- 修正這次改版寫的中文文案：Shopify Translation 有三處用了禁用詞，改成「合格」；Shuppatsu! D02 原本是「不是⋯而是⋯」類的句型，改成直述句。Role Fit Analyzer 英文版的數字區間改用 to，和中文的「20 到 30 分鐘」一致。
- 新增 `src/i18n/projectCh.test.js`，跟著 `npm test` 執行：檢查四個專案的中英版結構一致（段落數、每段的圖與檔案、Trade-off 與 Learned），中文版每段文字都有翻譯，也沒有禁用詞與破折號。故意改壞三種情況，測試都會失敗。
- 不在網站上的六個舊專案（`runApp`、`planify` 等）的中文稿還在 `projectCh.js` 裡，不會顯示，沒有處理。

#### 驗收清單

視窗 1024px，中英文版各跑一次。中文版的影像佔比是 38～47%，字數另計，不和 450 比較。

| 頁面 | 影像佔比 | 字數 | 頁首主圖 | 每個決定一張圖 | alt 與 poster | 375px |
|---|---|---|---|---|---|---|
| 首頁 | 42% | 178 | 923px | | 齊全 | 無橫向捲軸 |
| About | 7% | 457 | | | 齊全 | 無橫向捲軸 |
| Ecommerce Admin | 41% | 424 | 928px | 3／3 | 齊全 | 無橫向捲軸，圖內文字 14px |
| Shopify Translation | 41% | 448 | 853px | 3／3 | 齊全 | 無橫向捲軸，圖內文字 14px；D02 demo 維持 12～13px（例外） |
| Role Fit Analyzer | 37% | 308 | 640px，待新主圖 | 1／2，缺結果截圖 | 齊全 | 無橫向捲軸，圖內文字 14px |
| Shuppatsu! | 46% | 331 | 928px | 3／4，缺 widget 截圖 | 齊全 | 無橫向捲軸，圖內文字 14px |

- 快速捲動測試：每頁只看 H3 問題與圖說，就能看出要解決的問題和每個決定；Role Fit Analyzer 與 Shuppatsu! 的 D01 要等截圖補上才完整。
- Ecommerce Admin 頁首影片補上 poster：0:09 的商品列表畫面，WebP 44 KB。原本用 `#t=0.1` 顯示第一格，但那一格幾乎空白；減少動態與 iOS 低耗電模式下，訪客看到的就是 poster。

#### 效能

正式站第一次量測（Lighthouse 12 行動裝置預設，每頁三次取中位數）：Ecommerce Admin 89、Shopify Translation 91、Role Fit Analyzer 93、Shuppatsu! 91，都低於階段 1 記下的 96～98。LCP 都在 1.5～1.7 秒，差距來自 TBT。這台量測機器的速度每天不同，所以改用同一台機器、同一時段，輪流跑改版前的 main（`f7f5695`）與現在的版本，才分得出哪些是真的退步。

找到兩個真的退步，都已修正：

1. 階段 5 把 `fetchpriority="high"` 加在所有頁首主圖上。Shopify Translation 的主圖是 397 KB 的 PNG，在手機上位於標題下方，搶到頻寬後，本機 LCP 從 1.4 秒變成 3.5 秒。改成只有 `heroImage`（已最佳化、本身就是 LCP 的主圖）才加。
2. 文字進場動畫在 React 渲染時讀取元素位置，把整頁的版面計算擠進同一個長任務，每頁多 50～90 ms 的阻塞時間。改成第一次繪製之後才讀，而且只隱藏當下在畫面外的文字，所以不會閃。改版前後被隱藏的元素逐一比對相同；唯一差別是 Role Fit Analyzer 與 Shuppatsu! 在 1280px 寬時，Story 段落改成捲到才出現，因為主圖載入後它本來就在畫面外。

同一台機器的最終比較（Performance，每頁三次取中位數）：

| 頁面 | 改版前 | 現在 | LCP | TBT |
|---|---|---|---|---|
| Ecommerce Admin | 91 | 95 | 1.4 → 1.7 秒 | 360 → 250 ms |
| Shopify Translation | 95 | 94 | 1.5 → 1.5 秒 | 250 → 270 ms |
| Role Fit Analyzer | 93 | 96 | 1.9 → 1.4 秒 | 290 → 220 ms |
| Shuppatsu! | 78 | 94 | 3.8 → 1.7 秒 | 420 → 280 ms |

三頁高於同一台機器上的改版前版本；Shopify Translation 低 1 分，在每次量測的浮動範圍內。

階段 6 合併後的正式站（2026-12-26，Lighthouse 12 行動裝置預設，每頁三次取中位數）：

| 頁面 | Performance | Accessibility | Best Practices | SEO | 階段 1 的 Performance |
|---|---|---|---|---|---|
| Ecommerce Admin | 99 | 95 | 100 | 91 | 96 |
| Shopify Translation | 98 | 96 | 100 | 92 | 98 |
| Role Fit Analyzer | 99 | 95 | 100 | 92 | 98 |
| Shuppatsu! | 98 | 95 | 100 | 92 | 98 |

這次量測時機器比較快（TBT 110～180 ms，前一天是 230～470 ms），分數的提升有一部分來自機器；有沒有退步，仍以上面同一台機器的比較為準。

- 首次渲染比改版前多約 8～12 ms，來自新增的圖、圖表與 demo。最大的兩個長任務一直是 Google Analytics（gtag.js），改版前後都有，這次沒有動。
- Ecommerce Admin 的 LCP 晚 0.3 秒只出現在模擬：D01 短片的 poster 與影片資訊一開始就會下載（影片元素不能 lazy load），模擬把這段頻寬算進 LCP。實際載入時，說明文字在第一次繪製就出現。

#### Marker Merge demo（Shopify Translation D02）

- 決定（2026-12-26）：標籤、圖例、程式碼標記與提示維持 12～13px。demo 視為互動介面，不套用圖內文字 14px 的規則。Fan 比較過兩個 preview 後選定：A 維持字級，B 把次要文字放大到 14px。B 的程式在 `5f99d09`，已由 `035b29d` 還原；之後想改用 B，還原 `035b29d` 就可以。
- 補量時發現三個手機上的既有問題，一起修正（`e5bdc5f`）：
  1. 預設按鈕被擠壓，文字被切掉。按鈕改成維持原本寬度，整列左右滑。
  2. 標記與數字比旁邊的文字高約 7px，改成對齊同一行。
  3. 譯者儲存格只露出兩行，第三行被切掉，手機上改成三行高。
- 檢查範圍：中英文、375／1024／1280px、八種狀態，都沒有橫向溢出，也沒有內容超出卡片。

#### 觀察

- Marker Merge demo 的英文版在 375px 寬時，有五個步驟的狀態說明會被截斷，只看得到 56～84%，維持字級時一併保留。
- 同一個 demo 的預設按鈕在手機上要左右滑，有些寬度看不出右邊還有按鈕（例如英文版 360px）。改成兩行就能全部看到，估計高度多約 70px。
- tagline 與標籤的淺黃色 `#f3e29a` 在白底上對比很低，改版前就有。
- About 頁的年份區間與首頁主視覺上方的「作品集 2026」標示用了破折號，不是這次改版的內容，沒有動。
- Ecommerce Admin 頁首影片 127 秒、5.1 MB。規劃中「每段 2 MB 以內」是段落短片的規格，頁首影片這次沒有更動，它只在畫面上時播放。

### 階段 7｜顏色與內容取捨（完成）

起因：和 kicets.com 的案例頁比較，字數與影像佔比已經相近，但我們每個決定要切換 6 到 8 種區塊，讀起來比較累。

#### 顏色

- 重點色拆成兩個變數：`--accent` 當底色與框線，`--accent-fg` 當文字。只有 Shuppatsu! 兩者不同，因為黃字在白底上看不清楚。
- Shuppatsu! 的白底、淺黃按鈕與主圖都不動，只把原本的淺黃字加深成同色系的金色 `#806400`（白底對比 5.61:1）。試過整片黃色的頁首與更鮮豔的 `#f5cf2e`，Fan 認為太顯眼、不協調，不採用。
- 次要文字統一成一種灰（`--text-soft`，由各頁文字色混出 68%），取代原本 55～68% 的五種灰與固定的 `#9d9d9d`。
- Role Fit Analyzer 是深色頁，導覽列原本也是深色字（對比 1.06:1），改成淺色；手機選單打開時維持深色。
- 所有頁面的文字對比都在 4.5:1 以上（大字 3:1），改之前有 29 種文字不到。

#### 內容

原則：講兩次的刪掉，只講一次的留下。刪掉的內容在 `docs/case-study-originals/phase7-cuts.md`。

- Trade-off 與 What I learned 的方框拿掉，每個決定最多留一句，併進內文。
- 每個決定只剩問題、一段內文、一張圖與圖說。
- Shuppatsu! 從四個決定減為三個，刪掉「怎麼快速開始倒數」：它是功能說明，其他三個才是決定。
- Shopify Translation 的「重建成另一種語言」原本連講四次，現在兩次；反思併進 D01。
- Shopify Translation D01 的桌機截圖換成只有 Data check 卡片的 `d1-data-check.webp`，一眼就能看懂。
- 內文從 15px 改成 16px，行寬縮到約 75 個字元。

| 頁面（1024px，只算 `main`） | 字數 | 影像佔比 |
|---|---|---|
| Ecommerce Admin | 414 → 308 | 41% → 46% |
| Shopify Translation | 438 → 362 | 41% → 47% |
| Role Fit Analyzer | 298 → 261 | 37% → 38% |
| Shuppatsu! | 321 → 208 | 47% → 41% |

### 關於頁動態頭像（2026-12-28）

- 原本的 `portrait.webp` 是從 GIF 轉來的動態圖，4.5 MB，大半花在 GIF 的網點上。改成 H.264 影片 `portrait.mp4`（667 KB）加第一格封面 `portrait-poster.webp`（47 KB），長度、速度與循環都和原本一樣。
- 壓縮方式：先輕輕去掉網點、保留邊緣，再用 macOS 內建編碼器壓到約 2 Mbps。334 KB 與 467 KB 也試過，臉會糊；同樣去掉網點的動態 WebP 至少要 1.3 MB。
- 不能播放時（減少動態、iPhone 低耗電模式）顯示 `portrait-still.webp`，選臉朝鏡頭的那一格；原本的靜態圖是背影。
- 本機量測（390px，慢速 4G 1.6 Mbps）：整段動畫載入完成從 24.5 秒縮短到 5.6 秒。
- 原檔可以從 git 取回：`git show c03f4da:public/portrait.webp > portrait.webp`。

### 分享預覽與關於頁間距（2026-12-29）

- 分享標籤（`og:url`、`og:image`、`twitter:image`）原本指向已停用的 GitHub Pages，網頁與圖片都是 404。改成正式站網址，並補上 `public/og-image.png`（1200 × 630，49 KB）。
- 預覽圖沿用首頁主視覺的文字與顏色，拿掉導覽列、按鈕和年份，小字放大到縮圖也能讀。首頁問候語或職稱改動時，這張圖要一起重做。
- 關於頁自介與按鈕之間加上至少 32px 的間距。原本靠剩餘高度撐開，英文版在 1280 × 800 會貼在一起。

## 待補清單（每個階段結束、合併 main 前都要提醒 Fan）

- [ ] Role Fit Analyzer 分析結果截圖：`public/projects/roleFitAnalyzer/case/d1-result.webp`（Fan 自己截，2x，完整結果頁，由 Claude 裁切）。
- [ ] Role Fit Analyzer 橫式主圖：取代現在的正方形手機 mockup，可以和結果截圖同一次拍。
- [ ] iPhone Safari 實機確認 Ecommerce Admin D01 短片會自動播放。
- [ ] Shuppatsu! 主畫面 widget 截圖：`public/projects/shuppatsu/case/d1-widgets.webp`（Fan 從 iPhone 或模擬器截，Small 與 Medium 各一，由 Claude 裁切）。
- [ ] demo 站 bug：Ecommerce Admin 的 Silk Scarf（id 2）切換精選時，`PATCH /api/products/2` 回 500。
