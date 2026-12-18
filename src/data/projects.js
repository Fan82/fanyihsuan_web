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
    desc: "An admin dashboard for a small online shop team to manage products, orders and customers.",
    focus: "Frontend architecture · Async state",
    demoUrl: "https://ecommerce-admin-next-phi.vercel.app/",

    decisions: {
      items: [
        {
          question: "When should the interface update?",
          title: "Optimistic vs. Pessimistic Updates",
          blocks: [
            {
              type: "p",
              text: "I decided by one question: how safely can I undo the change if the request fails? The featured toggle updates at once and rolls back only that product on failure, while deletion waits for the server before the product leaves the list.",
            },
            {
              type: "figure",
              media: "video",
              src: "/projects/ecommerceAdmin/case/d1-updates.mp4",
              poster: "/projects/ecommerceAdmin/case/d1-updates.webp",
              alt: "On a slow connection, the featured toggle flips at once while a deleted product stays in the list as pending",
              caption:
                "Slow 3G: the toggle flips at once; the deleted product waits, marked pending, for the server.",
            },
          ],
          learned: "The right update strategy depends on the cost of failure.",
        },
        {
          question:
            "What belongs on the server and what belongs in the browser?",
          title: "Server and Client Components",
          blocks: [
            {
              type: "p",
              text: "Pages that only read data are Server Components that call store functions directly, so database credentials stay on the server. Only interactive parts, like the featured toggle, run in the browser, and their changes go through Route Handlers.",
            },
            {
              type: "figure",
              media: "diagram",
              name: "dataFlow",
              labels: { read: "Read", update: "Update" },
              caption:
                "Reads go straight to the store; changes pass through Route Handlers.",
            },
          ],
          tradeoff:
            "More API routes for changes, and component boundaries to plan up front.",
          learned:
            "Splitting components by job showed me where data should live and where interaction should happen.",
        },
        {
          question: "Why did my data disappear after deployment?",
          title: "Migrating from in-memory storage to PostgreSQL",
          blocks: [
            {
              type: "p",
              text: "Data kept in server memory vanished whenever Vercel restarted the server, so I moved to Supabase PostgreSQL. Products already went through a store layer, so only the store changed; orders and customers needed stores of their own first.",
            },
            {
              type: "figure",
              media: "diagram",
              name: "migrationPaths",
              labels: {
                productsLane: "Products",
                othersLane: "Orders & customers",
                productCallers: "Pages & Route Handlers",
                store: "Product store",
                before: "Before",
                after: "After",
                memory: "Memory",
                db: "PostgreSQL",
                otherPages: "Pages",
                mockApi: "Mock API",
                othersNote: "No store to swap, so I added one first.",
              },
              caption:
                "Products swapped storage behind one store. Orders and customers had nothing to swap yet.",
            },
          ],
          tradeoff:
            "Async queries, environment setup and a separate test database to maintain.",
          learned:
            "A layer I added to keep code tidy later decided how much the storage change would cost.",
        },
      ],
    },

    reflection: {
      heading: "How this project changed the way I build interfaces",
      paragraphs: [
        "As a UI/UX designer, I thought about what should happen after a user clicks a button. Building this made me think about what happens behind it: failed requests, two actions at once, and storage that changes later.",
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
      Role: "Frontend Engineer · solo designer and developer",
      Stack: "HTML · JavaScript · Browser APIs",
      Year: "2026",
      Status: "In use",
    },
    desc: "An eight-step browser tool for rebuilding a client's Shopify store in Traditional Chinese.",
    focus: "Workflow design · Problem solving",
    demoUrl: "https://fan82.github.io/shopify-translation-demo/",
    repoUrl: "https://github.com/Fan82/shopify-translation-demo",
    demoMode: "desktop",

    // Summary, shown right below the hero as three cards.
    summary: [
      {
        label: "Problem",
        text: "Rebuilding an English Shopify store in Traditional Chinese took eight order-dependent steps.",
      },
      {
        label: "What I built",
        text: "A single-file browser tool that unlocks steps in order and checks every merge.",
      },
      {
        label: "Result",
        text: "Taiwan store live in preview. 2,824 source rows cut to 1,367 for translation, all 93 products filled, 0 marker errors.",
      },
    ],

    story: [
      {
        label: "Context & Problem",
        paragraphs: [
          "I rebuilt a luxury brand's English Shopify store in Traditional Chinese for Taiwan. One wrong file, like Excel turning IDs into 8.1E+12, broke every later step.",
        ],
        flow: {
          label: "Four stages, eight steps",
          caption: "Each step's files feed the next.",
          stages: [
            { name: "Prepare data", steps: ["Source store data", "Translation scope"] },
            { name: "Translate", steps: ["Translation worksheet", "Import translations"] },
            { name: "Migrate content", steps: ["Theme & images", "Products", "Manual content"] },
            { name: "Check", steps: ["Check the result"] },
          ],
        },
      },
    ],

    decisions: {
      items: [
        {
          kind: "Design decision",
          question:
            "How do I keep eight fragile steps on track?",
          blocks: [
            {
              type: "p",
              text: "Errors came from hand-offs between steps, so I guided the whole flow: each step unlocks only after the previous one passes its file checks.",
            },
            {
              type: "figure",
              media: "image",
              src: "/projects/shopifyTranslation/case/d1-step-check.webp",
              srcMobile: "/projects/shopifyTranslation/case/d1-step-check-mobile.webp",
              alt: "Step 1 of 8: both exported files are checked, and a Data check panel confirms them before Confirm and continue",
              caption: "Step 2 stays locked until both exports pass.",
            },
          ],
          tradeoff:
            "Stricter than a checklist: I can't skip a step I trust.",
        },
        {
          kind: "Design decision",
          question:
            "How can translators move formatting without breaking HTML?",
          blocks: [
            {
              type: "p",
              text: "Marketing translates in Excel, where one broken tag reaches the live store. So HTML becomes movable markers like `〔1〕text〔/1〕`, and rows with broken markers keep the original.",
            },
            { type: "demo", name: "markerMerge" },
          ],
          tradeoff:
            "A flagged row stays in English until fixed: safer than broken HTML.",
        },
        {
          kind: "Engineering decision",
          question:
            "How do I handle ZIP and Excel files without scripts?",
          blocks: [
            {
              type: "p",
              text: "My work computer can't run scripts and custom apps are banned, so the tool is one HTML file on native browser APIs.",
            },
            {
              type: "figure",
              media: "diagram",
              name: "browserFiles",
              labels: {
                boundary: "Inside the browser · no server",
                input: "ZIP · XLSX · CSV",
                read: "Unzip & parse",
                check: "Check & merge",
                output: "Files for the next step",
              },
              caption: "Read, checked and written inside one page.",
            },
          ],
          tradeoff:
            "More code than a library, but it runs with a double-click.",
        },
      ],
    },

    reflection: {
      paragraphs: [
        "I built the step lock for safety, yet still wanted to skip steps I trusted. That tension is the first thing I'd test with other teams.",
      ],
    },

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
      Stack: "React · Vite · Claude API · Supabase · Vercel",
      Year: "2026",
      Status: "Public beta",
    },
    desc: "A tool that compares your resume with a job description and returns a match score, skill gaps and next steps.",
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

    story: [
      {
        label: "Context & Problem",
        paragraphs: [
          "Moving from UX/UI design into Design Engineer roles, I found every job description asked for something slightly different. I often spent 20–30 minutes on an application before realising the match was low.",
        ],
      },
    ],

    decisions: {
      items: [
        {
          kind: "Product decision",
          question: "Should users tick skills, or let AI compare?",
          blocks: [
            {
              type: "p",
              text: "A skill checklist was easy to build but ignored context, like whether a gap can be learned. So you paste your resume and the full job description, and the AI returns a match score, strengths, gaps and next steps.",
            },
            {
              type: "figure",
              media: "image",
              src: "/projects/roleFitAnalyzer/case/d1-result.webp",
              alt: "An analysis result: match score, skill breakdown against the role's requirements, and next steps",
              caption: "One analysis: score, skills against the role's requirements, next steps.",
            },
          ],
        },
        {
          kind: "Engineering decision",
          question: "How do I keep AI output reliable enough for the UI?",
          blocks: [
            {
              type: "p",
              text: "The score ring, skill bars and summary are drawn from structured JSON, so an inconsistent answer breaks the UI, as it did in early versions. When a job description lacks clear requirements, the tool shows unmatched skills instead of pretending the analysis is reliable.",
            },
            {
              type: "figure",
              media: "diagram",
              name: "aiFlow",
              labels: {
                input: "Resume + job description",
                inputWarn: "Vague requirements",
                server: "Server · /api/analyze",
                prompt: "Prompt → Claude API",
                json: "Structured JSON",
                jsonWarn: "Inconsistent format",
                ui: "Score · skills · next steps",
              },
              caption: "The two places it goes wrong: a vague job description, and JSON the UI can't read.",
            },
          ],
          learned:
            "The prompt is the core, which also makes it the easiest place for things to go wrong.",
        },
      ],
    },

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
