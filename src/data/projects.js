import { CHECK_MARKERS_CODE, DEFLATE_CODE } from "./shopifyTranslationCode";

export const projects = [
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

  // ─── Shopify Translation Workflow Tool ────────────────────────
  {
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
          "I joined an e-commerce company in Hong Kong in July 2026, with no Shopify experience. My first rebuild: an overseas luxury brand client's English Singapore store, as a separate Traditional Chinese store for Taiwan.",
          "Each step's output fed the next, so one wrong file broke everything after it. The export mixed real copy with handles, URLs, JSON and repeated sentences, all of which had to be sorted before marketing could translate. The rest lived in my memory: Excel turning IDs into 8.1E+12, translations dropping HTML tags, theme images matched only by exact file name.",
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
              type: "image",
              src: "/projects/shopifyTranslation/case/d1-step-lock.webp",
              alt: "Locked steps, with the next file already named",
            },
          ],
          tradeoff:
            "The tool is stricter than a checklist. I can't jump ahead, even when I know a step is fine.",
        },
        {
          kind: "Design decision",
          question: "How can translators move formatting without breaking HTML?",
          blocks: [
            {
              type: "p",
              text: "Translators work in Excel, and a broken tag would reach the live store. So the worksheet shows each sentence once, turns numbers into `{1}` and HTML into markers like `〔1〕text〔/1〕`. Translators can move a marker to fit the word order, but they never see the HTML itself.",
            },
            {
              type: "p",
              text: "The tool also skips handles, URLs, theme sample text and customer fields, and logs every skipped row with its reason. At merge, a translation that breaks a marker keeps the original text and is flagged in the report.",
            },
            {
              type: "image",
              src: "/projects/shopifyTranslation/case/d2-marker-before-after.webp",
              alt: "One row before and after: source HTML, then the translator's view",
            },
            { type: "code", lang: "js", code: CHECK_MARKERS_CODE },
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
            { type: "code", lang: "js", code: DEFLATE_CODE },
          ],
          tradeoff:
            "More code to maintain than a library would need. In return it runs anywhere with a double-click, and every file stays on my computer.",
        },
      ],
    },

    reflection: {
      paragraphs: [
        "Design can start from a daily work problem, not only a product idea. Being the requester, the designer and the user at once meant asking which problems were real and which were just my own habits.",
        "If the marketing team or colleagues running other markets start using the tool, I'll test the flow and guidance again with them.",
      ],
    },

    process: [
      {
        num: "01",
        title: "Source store data",
        desc: "Load the translation CSV and theme zip from the current store, and catch wrong or Excel-damaged files before any work starts.",
      },
      {
        num: "02",
        title: "Translation scope",
        desc: "Confirm what needs translating. Default rules leave out text that never appears on the site.",
      },
      {
        num: "03",
        title: "Translation worksheet",
        desc: "Create the Excel worksheet for translators: each sentence once, with HTML turned into markers they can move but not break.",
      },
      {
        num: "04",
        title: "Import translations",
        desc: "Upload the completed worksheet. The tool checks every marker and applies the translations to the source store data.",
      },
      {
        num: "05",
        title: "Theme & images",
        desc: "Prepare the translated theme zip and collect the images the theme uses from the source store.",
      },
      {
        num: "06",
        title: "Products",
        desc: "Fill the translations into the source store's product CSV, ready to import, with a partial re-import for products that fail.",
      },
      {
        num: "07",
        title: "Manual content",
        desc: "List the collections, pages, blogs, policies and menus that have to be created by hand, with their translations.",
      },
      {
        num: "08",
        title: "Check the result",
        desc: "Check the new store item by item: products, theme, collections, pages, menus, both screen sizes and the publishing settings.",
      },
    ],

    screenCount: 0,
  },

  // ─── 01 Role Fit Analyzer ─────────────────────────────────────
  {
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
  },

  {
    id: "shuppatsu",
    theme: "theme-shuppatsu",
    work: { layout: "wide" },
    accent: "#F5CF2E",
    name: "Shuppatsu!",
    tagline: "Know when to go.",
    tags: ["iOS", "Productivity", "Multisensory Design"],
    meta: {
      Role: "Product UX + Development",
      Stack: "React Native · Expo · TypeScript",
      Year: "2026",
    },
    desc: "A widget-first iOS app that helps people know when to leave through glanceable countdowns, playful illustrations, and progressively urgent sound and haptic feedback.",
    focus: "Glanceable UX · Multisensory interaction",
    demoUrl: "/projects/shuppatsu/demo.html",
    demoMode: "mobile",
    demoMobile: true,

    overview: {
      problemSummary:
        "Knowing the current time is different from knowing how much time you have left.",
      problem:
        "Getting ready to leave often involves repeatedly checking the clock and mentally calculating how much time remains. Traditional alarms signal when time is up, but offer limited awareness of the time leading up to departure. The challenge is to communicate remaining time without demanding constant visual attention.",
      solutionSummary:
        "Shuppatsu makes departure time visible, audible, and tangible through a widget-first experience.",
      solution:
        "Users can schedule a departure or start a countdown with customizable presets. Home Screen widgets provide glanceable time awareness, while expressive penguin illustrations communicate countdown states. Progressive sound, haptic feedback, and local notifications signal increasing urgency as departure approaches.",
    },

    inspiration:
      '"What if you could feel time passing without constantly looking at a screen?"',

    process: [
      {
        num: "01",
        title: "Widget-first experience",
        desc: "Designed the Home Screen widget as the primary information surface, allowing users to check remaining time without repeatedly opening the app. Small and Medium widgets share the same departure time and countdown state.",
      },
      {
        num: "02",
        title: "State-driven interaction",
        desc: "Defined three distinct states: idle, active, and overdue. Each state pairs clear time information with an expressive penguin illustration. Instead of stopping at zero, the countdown continues to show how much time has elapsed.",
      },
      {
        num: "03",
        title: "Personalized departure routines",
        desc: "Designed scheduled departures and customizable Quick Start presets to accommodate different daily routines. Users can start a countdown instantly or adjust their preferred durations without navigating a complex settings system.",
      },
      {
        num: "04",
        title: "A rhythm of urgency",
        desc: "Developed three woodblock-inspired sound patterns with progressively faster rhythms, higher pitches, and synchronized haptic feedback. Local notifications extend departure awareness to background and locked-screen contexts.",
      },
    ],

    productLens: [
      {
        label: "User",
        value:
          "People who manage daily departure routines and want to stay aware of remaining time while getting ready, without constantly checking their phones.",
      },
      {
        label: "Product Goal",
        value:
          "Reduce the cognitive effort of tracking time before departure through glanceable information and context-aware sensory feedback.",
      },
      {
        label: "Key Decision",
        value:
          "Treat the Home Screen widget as the primary information surface, supported by state-based illustrations, progressive sound, and haptic feedback.",
      },
      {
        label: "Measure",
        value:
          "Frequency of manual time checks, time required to start a countdown, recognition of sensory cues, and whether users perceive the feedback as helpful rather than disruptive.",
      },
    ],

    screenCount: 0,
  },
];

// Helper — get a single project by id
export const getProject = (id) => projects.find((p) => p.id === id) ?? null;
