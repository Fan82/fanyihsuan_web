# Shuppatsu! 改版前原文（階段 5 前）

來源：commit 8d4c73c。Inspiration、Process 四個小節與 Product Lens 的完整文字都在這裡，可當口說素材。

## English (src/data/projects.js)

```js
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
```

## 中文 (src/i18n/projectCh.js)

```js
  shuppatsu: {
    tags: ["iOS", "生產力工具", "多感官設計"],
    tagline: "還可以化妝化多久？！",
    desc: "一款以小工具為主的 iOS App，透過一眼就能看懂的倒數、有趣的插圖，以及越來越急促的聲音與震動回饋，幫助使用者掌握出門時間。",
    focus: "一眼可讀的 UX · 多感官互動",
    meta: {
      Role: "產品 UX + 開發",
    },
    overview: {
      problemSummary: "知道現在幾點，和知道還剩多少時間，是兩回事。",
      problem:
        "準備出門時，常常要反覆看時鐘，在腦中計算還剩多少時間。傳統鬧鐘只在時間到了才提醒，很難讓人感受到出門前這段時間的流逝。挑戰在於：如何傳達剩餘時間，又不需要使用者一直盯著螢幕。",
      solutionSummary:
        "Shuppatsu 以小工具為主，讓出門時間看得到、聽得到，也感覺得到。",
      solution:
        "使用者可以排定出門時間，或用可自訂的預設時長直接開始倒數。主畫面小工具提供一眼可讀的時間感，表情豐富的企鵝插圖傳達倒數狀態；隨著出門時間接近，漸進的聲音、震動回饋與本機通知會傳達越來越強的急迫感。",
    },
    inspiration: "「現在到底幾點！！！！！」",
    process: [
      {
        title: "以小工具為主的體驗",
        desc: "把主畫面小工具設計成主要的資訊介面，讓使用者不必反覆打開 App 就能查看剩餘時間。小型與中型小工具共用同一個出門時間與倒數狀態。",
      },
      {
        title: "由狀態驅動的互動",
        desc: "定義三種狀態：待機、倒數中與已超時。每種狀態都搭配清楚的時間資訊與表情豐富的企鵝插圖。倒數到零之後不會停下，而是繼續顯示已經超過多少時間。",
      },
      {
        title: "個人化的出門流程",
        desc: "設計排程出門與可自訂的「快速開始」預設，配合不同的日常習慣。使用者可以立即開始倒數，或調整偏好的時長，不必進入複雜的設定。",
      },
      {
        title: "急迫感的節奏",
        desc: "設計三種受木魚啟發的聲音模式，節奏越來越快、音調越來越高，並同步震動回饋。本機通知則把出門提醒延伸到背景執行與鎖定畫面。",
      },
    ],
    productLens: [
      "需要管理每天出門流程、想在準備時掌握剩餘時間，又不想一直看手機的人。",
      "透過一眼可讀的資訊與依情境調整的感官回饋，降低出門前追蹤時間的認知負擔。",
      "以主畫面小工具作為主要資訊介面，搭配依狀態變化的插圖、漸進的聲音與震動回饋。",
      "手動查看時間的頻率、開始倒數所需的時間、感官提示的辨識度，以及使用者是否覺得回饋有幫助而不是干擾。",
    ],
  },
```
