export const projects = [
  // ─── Ecommerce Admin (latest) ─────────────────────────────────
  {
    id: "ecommerceAdmin",
    theme: "theme-ecommerceAdmin",
    // A walkthrough video replaces the image on Work and on the case study.
    video: {
      src: "/projects/ecommerceAdmin/walkthrough.mp4",
      // The Products screen at 0:09: shown before playback, and in place of
      // the video under reduced motion or iOS Low Power Mode.
      poster: "/projects/ecommerceAdmin/walkthrough-poster.webp",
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
          "Moving from UX/UI design into Design Engineer roles, I found every job description asked for something slightly different. I often spent 20 to 30 minutes on an application before realising the match was low.",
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
    desc: "A widget-first iOS app that helps people know when to leave, with glanceable countdowns and increasingly urgent sound and haptics.",
    focus: "Glanceable UX · Multisensory interaction",
    demoUrl: "/projects/shuppatsu/demo.html",
    demoMode: "mobile",
    demoMobile: true,
    // Key visual for the case page hero and the home cover (Work.jsx).
    heroImage: {
      src: "/projects/shuppatsu/hero-states.webp",
      srcSet:
        "/projects/shuppatsu/hero-states-1040.webp 1040w, /projects/shuppatsu/hero-states.webp 2080w",
      alt: "Three Shuppatsu! screens: no departure set, counting down, and overdue",
    },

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

    story: [
      {
        label: "Context & Problem",
        paragraphs: [
          "Getting ready to leave means checking the clock again and again and working out how much time is left. An alarm only tells you when time is up, so the challenge was to show the time remaining without demanding constant attention.",
        ],
      },
    ],

    decisions: {
      items: [
        {
          kind: "Design decision",
          question: "Where should the countdown live?",
          blocks: [
            {
              type: "p",
              text: "On the Home Screen. The widget is the main surface, so checking the time doesn't mean opening the app, and the Small and Medium widgets share one departure time and countdown.",
            },
            {
              type: "figure",
              media: "image",
              src: "/projects/shuppatsu/case/d1-widgets.webp",
              alt: "Small and Medium Shuppatsu! widgets on an iPhone Home Screen",
              caption: "Small and Medium widgets share one countdown.",
            },
          ],
        },
        {
          kind: "Design decision",
          question: "What happens when the countdown reaches zero?",
          blocks: [
            {
              type: "p",
              text: "The app has three states, idle, active and overdue, and each pairs the time with a penguin pose. At zero the countdown keeps going and shows how late you are, instead of stopping.",
            },
            {
              type: "figure",
              media: "image",
              src: "/projects/shuppatsu/case/d2-zero.webp",
              srcMobile: "/projects/shuppatsu/case/d2-zero-mobile.webp",
              alt: "Five seconds before departure the penguin waits with its bag; twelve seconds after, a red label says the departure time has passed and the timer keeps counting",
              caption: "5 seconds before and 12 seconds after: the label turns red and the timer keeps running.",
            },
          ],
        },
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
        {
          kind: "Multisensory design",
          question: "How can urgency be felt without looking?",
          blocks: [
            {
              type: "p",
              text: "Three woodblock-style cues get faster and higher as departure nears, and the phone vibrates with every tap. Local notifications extend the reminders to the background and the Lock Screen.",
            },
            {
              type: "figure",
              media: "diagram",
              name: "rhythm",
              labels: {
                cues: ["First cue", "Second cue", "Time to go"],
                axisStart: "0 ms",
                axisEnd: "800 ms",
              },
              caption: "Taps per cue go from 2 to 3 to 8, closer together and higher each time.",
            },
          ],
        },
      ],
    },

    screenCount: 0,
  },
];

// Helper — get a single project by id
export const getProject = (id) => projects.find((p) => p.id === id) ?? null;
