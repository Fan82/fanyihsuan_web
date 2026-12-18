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

### 階段 2｜Ecommerce Admin（完成，缺一段短片）

改版前原文備份：`docs/case-study-originals/ecommerceAdmin.md`。

| 驗收項目 | 結果 |
|---|---|
| 影像佔比 30% 以上 | 33% |
| 字數 450 以內 | 427 |
| 頁首主圖至少與內文欄同寬 | 928px（內文欄 664px） |
| 每段一張圖 | D02、D03 有圖表；D01 的短片待補，目前保留兩列比較表 |
| 375px 寬圖內文字 14px 以上 | 14px，無橫向捲軸 |
| Lighthouse Performance 不低於 96 | 本機 97～98（LCP 1.6 秒） |
| 中文版同步 | 完成，內容與英文版一一對應 |

待補：D01 操作短片 `public/projects/ecommerceAdmin/case/d1-updates.mp4` 與 poster `d1-updates.webp`。demo 站的 Products 頁需要登入才能錄。檔案放進去就會顯示，之後可以拿掉 D01 的比較表。
