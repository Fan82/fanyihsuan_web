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
              text: "It depends on how safely I can undo the change if the request fails. The featured toggle is easy to roll back, so it updates at once. A deletion waits for the server.",
            },
            {
              type: "figure",
              media: "video",
              src: "/projects/ecommerceAdmin/case/d1-updates.mp4",
              poster: "/projects/ecommerceAdmin/case/d1-updates.webp",
              alt: "On a slow connection, the featured toggle flips at once while a deleted product stays in the list as pending",
              caption: "On Slow 3G: the toggle flips at once, the deletion waits.",
            },
          ],
        },
        {
          question:
            "What belongs on the server and what belongs in the browser?",
          title: "Server and Client Components",
          blocks: [
            {
              type: "p",
              text: "Pages that only read data stay on the server, and so do the database credentials. Only the interactive parts, like the featured toggle, run in the browser. The cost is more API routes, and component boundaries to plan up front.",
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
        },
        {
          question: "Why did my data disappear after deployment?",
          title: "In-memory storage to PostgreSQL",
          blocks: [
            {
              type: "p",
              text: "It lived in server memory and vanished whenever Vercel restarted the server, so I moved it to Supabase PostgreSQL. A store layer I had added to keep the code tidy ended up deciding how much work that was.",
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
              },
              caption:
                "Products only swapped what sits behind the store. Orders and customers had no store, so I built those first.",
            },
          ],
        },
      ],
    },

    reflection: {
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
        text: "Rebuilding a luxury brand's English store in Traditional Chinese took eight order-dependent steps.",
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
          "One wrong file, like Excel turning IDs into 8.1E+12, broke every later step.",
        ],
        flow: {
          label: "Four stages, eight steps",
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
          question:
            "How do I keep eight fragile steps on track?",
          blocks: [
            {
              type: "p",
              text: "Errors came from the hand-offs, so each step unlocks only after the previous one passes its file checks. It is strict: even I want to skip steps I trust, so that's the first thing I'd test with other teams.",
            },
            {
              type: "figure",
              media: "image",
              src: "/projects/shopifyTranslation/case/d1-data-check.webp",
              srcMobile: "/projects/shopifyTranslation/case/d1-step-check-mobile.webp",
              alt: "The Data check panel: 96 items found, translation data and theme loaded, above a Confirm and continue button",
              caption: "Step 2 stays locked until both exports pass.",
            },
          ],
        },
        {
          question:
            "How can translators move formatting without breaking HTML?",
          blocks: [
            {
              type: "p",
              text: "Marketing translates in Excel, where one broken tag reaches the live store. So HTML becomes movable markers like `〔1〕text〔/1〕`, and a row with broken markers stays in English until it's fixed.",
            },
            { type: "demo", name: "markerMerge" },
          ],
        },
        {
          question:
            "How do I handle ZIP and Excel files without scripts?",
          blocks: [
            {
              type: "p",
              text: "My work computer can't run scripts and custom apps are banned, so the tool is one HTML file on native browser APIs. That took more code than a library would, but it opens with a double-click.",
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
        },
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
          question: "Should users tick skills, or let AI compare?",
          blocks: [
            {
              type: "p",
              text: "A checklist was easy to build but ignored context, like whether a gap can be learned. So you paste your resume and the full job description, and the AI compares the two.",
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
          "Getting ready to leave means checking the clock again and again. An alarm only tells you when time is up, so the challenge was to show the time left without demanding constant attention.",
        ],
      },
    ],

    decisions: {
      items: [
        {
          question: "Where should the countdown live?",
          blocks: [
            {
              type: "p",
              text: "On the Home Screen. The widget is the main surface, so you can check the time without opening the app.",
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
          question: "What happens when the countdown reaches zero?",
          blocks: [
            {
              type: "p",
              text: "It keeps going and shows how late you are. Each state has its own penguin pose: idle, active and overdue.",
            },
            {
              type: "figure",
              media: "image",
              src: "/projects/shuppatsu/case/d2-zero.webp",
              srcMobile: "/projects/shuppatsu/case/d2-zero-mobile.webp",
              alt: "Five seconds before departure the penguin waits with its bag; twelve seconds after, a red label says the departure time has passed and the timer keeps counting",
              caption: "5 seconds before departure, and 12 seconds after.",
            },
          ],
        },
        {
          question: "How can urgency be felt without looking?",
          blocks: [
            {
              type: "p",
              text: "Three woodblock-style cues sound more urgent as departure nears, and the phone vibrates with every tap. Notifications carry the reminders to the Lock Screen.",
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
              caption: "2, 3, then 8 taps: closer together and higher each time.",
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
