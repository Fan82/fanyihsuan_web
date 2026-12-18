# Ecommerce Admin：改版前的原文

2026-12 全站改版（「看圖就懂重點，有興趣再讀字」）把這一頁的文字砍到約一半。這裡保存改版前的完整內容，被砍掉的細節可以當面試時口頭補充的素材，也方便日後找回。

內容取自 `src/data/projects.js` 與 `src/i18n/projectCh.js`，未改動。

## English（src/data/projects.js）

```js
  // ─── Ecommerce Admin (latest) ─────────────────────────────────
  {
    id: "ecommerceAdmin",
    theme: "theme-ecommerceAdmin",
    // A walkthrough video replaces the image on Work and on the case study.
    video: {
      src: "/projects/ecommerceAdmin/walkthrough.mp4",
      label: {
        en: "Ecommerce Admin walkthrough video",
        zh: "Ecommerce Admin 操作導覽影片",
      },
    },
    work: { layout: "wide" },
    accent: "#2563eb",
    name: "Ecommerce Admin",
    tagline: "What happens behind the button.",
    tags: ["Next.js", "PostgreSQL", "Full-stack"],
    meta: {
      Role: "Design + Full-stack Development",
      Stack: "Next.js · TypeScript · Supabase PostgreSQL",
      Year: "2026",
      Status: "Live",
    },
    desc: "An admin dashboard for a small online shop team to manage products, orders and customers. I built it with Next.js and PostgreSQL to understand how the admin side of an e-commerce store works.",
    focus: "Frontend architecture · Async state",
    demoUrl: "https://ecommerce-admin-next-phi.vercel.app/",

    decisions: {
      intro:
        "Three decisions shaped how I built this application, from handling everyday interactions to managing data across the system.",
      items: [
        {
          question: "When should the interface update?",
          title: "Optimistic vs. Pessimistic Updates",
          blocks: [
            {
              type: "p",
              text: "While building the product list, I had to decide whether the interface should update immediately or wait for the server to respond.",
            },
            { type: "p", text: "I based my decision on one question." },
            {
              type: "quote",
              text: "How safely can I undo a change if the request fails?",
            },
            { type: "h", text: "Featured toggle" },
            {
              type: "p",
              text: "Changing a product's featured status is a simple boolean update. Users may toggle several products in a row, so waiting for every server response would slow them down.",
            },
            {
              type: "p",
              text: "I used optimistic updates to change the interface immediately. If the request fails, only the affected product returns to its previous state.",
            },
            { type: "h", text: "Product deletion" },
            {
              type: "p",
              text: "Deleting a product is harder to reverse. Removing it immediately and bringing it back after a failed request could cause visual disruption.",
            },
            {
              type: "p",
              text: "Restoring an older copy of the entire product list could also overwrite changes made to other products in the meantime.",
            },
            {
              type: "p",
              text: "I decided to wait for the server to confirm the deletion before removing the product from the interface.",
            },
            {
              type: "table",
              head: ["", "Featured toggle", "Product deletion"],
              rows: [
                ["Strategy", "Optimistic", "Pessimistic"],
                ["UI update", "Immediately", "After API success"],
                ["On failure", "Roll back one product", "Keep the product"],
                ["Priority", "Responsiveness", "Data consistency"],
              ],
            },
            {
              type: "p",
              text: "I also tracked pending actions using `pendingIds`, disabling the relevant buttons while keeping other products interactive.",
            },
          ],
          learned:
            "The right update strategy depends on the cost of failure. I learned to consider how an interaction should recover from errors when designing its behaviour.",
        },
        {
          question:
            "What belongs on the server and what belongs in the browser?",
          title: "Server and Client Components",
          blocks: [
            {
              type: "p",
              text: "As the dashboard grew, I needed a clear way to separate data fetching from user interactions.",
            },
            {
              type: "p",
              text: "I used Server Components for pages that read data directly through store functions. This keeps database credentials on the server and reduces the amount of JavaScript sent to the browser.",
            },
            {
              type: "p",
              text: 'Only components that require user interaction, such as the featured toggle and order status buttons, use `"use client"`.',
            },
            { type: "h", text: "How data flows" },
            {
              type: "diagram",
              name: "dataFlow",
              labels: { read: "Read data", update: "Update data" },
            },
            {
              type: "table",
              head: ["Responsibility", "Implementation"],
              rows: [
                ["Read data", "Server Components"],
                ["Handle interactions", "Client Components"],
                ["Process data changes", "Route Handlers"],
                ["Execute database queries", "Store Functions"],
              ],
            },
          ],
          tradeoff:
            "This approach introduced additional API routes for data mutations and required me to plan component boundaries more carefully.",
          learned:
            "Separating components by responsibility helped me understand where data should live, where interactions should happen, and how the two should communicate.",
        },
        {
          question: "Why did my data disappear after deployment?",
          title: "Migrating from in-memory storage to PostgreSQL",
          blocks: [
            {
              type: "p",
              text: "During development, I stored products, orders, and customers in arrays in server memory.",
            },
            {
              type: "p",
              text: "Everything worked locally. After deploying to Vercel, however, newly created and updated data disappeared whenever the server restarted.",
            },
            {
              type: "p",
              text: "I needed persistent storage, so I migrated the application to Supabase PostgreSQL.",
            },
            { type: "h", text: "An earlier decision made the migration easier" },
            {
              type: "p",
              text: "Before the migration, I had already introduced a product store that handled all product-related data operations.",
            },
            {
              type: "p",
              text: "Pages and Route Handlers accessed products through functions such as `listProducts()` and `findProduct()`, without knowing where the data was stored.",
            },
            { type: "p", text: "This separation made the migration much simpler." },
            {
              type: "diagram",
              name: "storeMigration",
              labels: {
                callers: "Pages and Route Handlers",
                store: "Product Store",
                before: "Before",
                after: "After",
                memory: "In-memory Arrays",
                db: "PostgreSQL",
              },
            },
            {
              type: "p",
              text: "For products, I only needed to replace the implementation inside the store functions and add `await` to their callers.",
            },
            { type: "h", text: "Where the migration took more work" },
            {
              type: "p",
              text: "Orders and customers were built differently. Their pages still called mock APIs directly, so I had to introduce `orderStore` and `customerStore` before updating the pages.",
            },
            {
              type: "table",
              head: ["", "Products", "Orders & Customers"],
              rows: [
                ["Existing store layer", "Yes", "No"],
                [
                  "Required changes",
                  "Update store implementation",
                  "Create stores and update pages",
                ],
                ["Migration effort", "Lower", "Higher"],
              ],
            },
          ],
          tradeoff:
            "Moving to PostgreSQL introduced asynchronous operations, environment configuration, and a separate test database to maintain.",
          learned:
            "Seeing the difference in migration effort across these modules helped me understand the value of abstraction. A decision I made earlier for code organisation ended up reducing the amount of work required when the underlying storage changed.",
        },
      ],
    },

    reflection: {
      heading: "How this project changed the way I build interfaces",
      paragraphs: [
        "When I worked as a UI/UX designer, I spent a lot of time thinking about what should happen after a user clicks a button.",
        "Building this project made me think about everything that happens behind that button.",
        "What if the request fails? What if two actions happen at the same time? What if the way we store data changes in the future?",
        "I started paying more attention to how interfaces recover from errors, how data moves through an application, and how today's technical decisions affect future development.",
        "This is what I enjoy most about working between design and engineering. I can design an interaction, build it, test its behaviour, and understand the decisions that make it work.",
      ],
    },

    screenCount: 0,
  },
```

## 中文（src/i18n/projectCh.js）

```js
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
```
