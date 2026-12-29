import { useEffect, useLayoutEffect, useRef } from "react";
import ProjectVideo from "../components/ProjectVideo.jsx";
import { tx, useLanguage } from "../i18n/LanguageContext.jsx";
import "../styles/about.css";

// ─── Content ──────────────────────────────────────────────────

const HERO = {
  intro: {
    en: "I’m a front-end developer based in Taiwan. I started in UI/UX design and now build storefronts and membership experiences.",
    zh: "我是在台灣的前端工程師，從 UI/UX 設計起步，現在負責打造電商店面與會員體驗。",
  },
  // A 2.8 s loop: the poster is its first frame, the still is the frame that
  // faces the camera, for when the loop can't play.
  photo: {
    src: "/portrait.mp4",
    poster: "/portrait-poster.webp",
    still: "/portrait-still.webp",
    label: { en: "YiHsuan Fan", zh: "范翊萱" },
  },
};

// Strengths: one word each, plus a line or two of proof.
const TRAITS = {
  title: { en: "What I'm like", zh: "我是怎樣的人" },
  items: [
    {
      word: { en: "Organized", zh: "有條理" },
      line: {
        en: "I plan the big things early, then stay flexible on the rest.",
        zh: "重要的事先規劃好",
      },
    },
    {
      word: { en: "Honest", zh: "坦誠" },
      line: {
        en: "If I don't know something, I say so.",
        zh: "不知道就說不知道",
      },
    },
    {
      word: { en: "Adventurous", zh: "范大膽" },
      line: {
        en: "Just do it",
        zh: "先走再說",
      },
    },
  ],
};

// Matches the résumés in public/resume/ (EN and ZH PDFs); update both together.
// The UK volunteer work is the One Sky Collective role.
const EXPERIENCE = [
  {
    period: { en: "Jul 2026 – Present", zh: "2026.07 – 至今" },
    company: "BlueBell Co., Ltd.",
    role: { en: "Front-End Developer", zh: "前端工程師" },
    details: [
      {
        en: "Designed and built an 8-step browser tool that turned a Singapore Shopify store into a Traditional Chinese store. Marketing used it to translate 1,367 rows of content and complete all 93 product listings, with zero marker errors on merge.",
        zh: "設計並開發 8 個步驟的瀏覽器工具，把新加坡 Shopify 商店轉成繁體中文商店。行銷團隊用它翻譯 1,367 列內容、補齊全部 93 項商品，合併時沒有任何標記錯誤。",
      },
      {
        en: "Led the rebrand of a luxury brand's Singapore Shopify store from requirements to launch as the only front-end developer.",
        zh: "以唯一前端工程師的身分，主導奢侈品牌新加坡 Shopify 商店的品牌改版，從需求一路做到上線。",
      },
      {
        en: "Built a delivery flow from scratch by integrating Detrack with Shopify, including a delivery-date picker in the cart. It handled 238 orders in 3 months.",
        zh: "從零建立配送流程，串接 Detrack 與 Shopify，並在購物車加入到貨日期選擇，3 個月內處理 238 筆訂單。",
      },
      {
        en: "Built a pizza brand's member campaign in 20 days with a backend developer, adding safeguards against duplicate entries and late submissions. In its first two weeks, it brought in 81 new members, and orders were 40% above the average for the year before the campaign.",
        zh: "和後端工程師在 20 天內完成披薩品牌的會員活動，處理重複報名與活動結束後的送出。活動開始後兩週內新增 81 位會員，訂單比活動前一年的平均高 40%。",
      },
      {
        en: "Built a gift-with-purchase campaign on native Shopify features with custom cart JavaScript. In 15 days, gift-set sales reached 3.7x the average for the year before the campaign.",
        zh: "用 Shopify 原生功能加上自訂購物車 JavaScript 完成滿額贈活動，15 天內禮盒銷量達到活動前一年平均的 3.7 倍。",
      },
      {
        en: "Built a member registration form with marketing consent tracking, synced to BON CRM. Traced a consent-status tagging error to a third-party app and worked with its developers on the fix.",
        zh: "建立含行銷同意追蹤的會員註冊表單，同步到 BON CRM；查出同意狀態標記錯誤來自第三方 App，並和對方開發者合作修正。",
      },
      {
        en: "Worked in English with teams in Japan, Hong Kong, Korea, Singapore and Malaysia to turn business rules into specs for each market.",
        zh: "用英文和日本、香港、韓國、新加坡、馬來西亞的團隊合作，把各市場的商業規則整理成規格。",
      },
    ],
    tags: ["Shopify", "JavaScript", "Detrack", "BON CRM"],
  },
  {
    period: { en: "Nov 2025 – Jan 2026", zh: "2025.11 – 2026.01" },
    company: {
      en: "One Sky Collective (Social Enterprise)",
      zh: "One Sky Collective（社會企業）",
    },
    role: { en: "Volunteer UI Designer", zh: "志工 UI 設計師" },
    details: [
      {
        en: "Designed user flows, data visualizations and reward features for a sustainability app, working remotely with international PMs and a React Native team.",
        zh: "為永續 App 設計使用者流程、數據視覺化與獎勵功能，與遠端的國際 PM 及 React Native 團隊合作。",
      },
    ],
    tags: ["Figma", "UX", { en: "Remote Collaboration", zh: "遠端協作" }],
  },
  {
    period: { en: "Feb 2022 – Feb 2025", zh: "2022.02 – 2025.02" },
    company: "Neutec Co., Ltd.",
    role: {
      en: "UI/UX Designer & Front-End Developer",
      zh: "UI/UX 設計師兼前端工程師",
    },
    details: [
      {
        en: "Built reusable design system components to keep the gaming platform UI consistent.",
        zh: "建立可重複使用的設計系統元件，讓遊戲平台介面保持一致。",
      },
      {
        en: "Designed and built gaming platform UI with PMs and engineers.",
        zh: "和 PM、工程師一起設計並開發遊戲平台介面。",
      },
      {
        en: "Worked with engineers to remove duplicate UI components, making the game lobby load faster.",
        zh: "和工程師一起移除重複的 UI 元件，加快遊戲大廳的載入速度。",
      },
      {
        en: "Simplified game lobby flows and information architecture, removing unnecessary steps.",
        zh: "簡化遊戲大廳流程與資訊架構，移除不必要的步驟。",
      },
      {
        en: "Found UX problems through user research, usability testing and behavior data.",
        zh: "從使用者研究、易用性測試與行為數據找出 UX 問題。",
      },
    ],
    tags: [
      { en: "Front-End", zh: "前端" },
      "Figma",
      { en: "Design Systems", zh: "設計系統" },
      { en: "User Research", zh: "使用者研究" },
    ],
  },
  {
    period: { en: "Apr 2021 – Feb 2022", zh: "2021.04 – 2022.02" },
    company: "Gotrust Co., Ltd.",
    role: { en: "UI Designer", zh: "UI 設計師" },
    details: [
      {
        en: "Redesigned the mobile purchase flow for security products. Created wireframes, prototypes and UI specs in Figma, and worked with developers on responsive builds.",
        zh: "重新設計資安產品的行動版購買流程，以 Figma 製作 wireframe、prototype 與 UI 規格，並與工程師合作完成響應式開發。",
      },
    ],
    tags: ["UI", "Figma", { en: "Product UX", zh: "產品 UX" }],
  },
];

// Every skill listed in either résumé, so the page covers both.
const SKILLS = [
  {
    label: { en: "Front-End Development", zh: "前端開發" },
    items: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Vue.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Vite",
    ],
  },
  {
    label: { en: "Integration & Data", zh: "系統串接與資料" },
    items: [
      "RESTful APIs",
      "Route Handlers",
      "Supabase PostgreSQL",
      {
        en: "Third-party integrations (Detrack, BON CRM)",
        zh: "第三方串接（Detrack、BON CRM）",
      },
      "Shopify Liquid",
    ],
  },
  {
    label: { en: "UI/UX Design", zh: "UI/UX 設計" },
    items: [
      "Figma",
      { en: "Design Systems", zh: "設計系統" },
      { en: "Prototyping", zh: "原型設計" },
      { en: "User Research", zh: "使用者研究" },
      { en: "Usability Testing", zh: "易用性測試" },
      { en: "Information Architecture", zh: "資訊架構" },
      { en: "Interaction Design", zh: "互動設計" },
    ],
  },
  {
    label: { en: "Tools", zh: "工具" },
    items: ["Git", "GitHub", "Vercel", "Supabase", "Playwright"],
  },
];

// Both résumés are offered in either site language; `download` names the saved file.
const FOOTER_LINKS = [
  {
    label: { en: "Résumé (English)", zh: "英文履歷" },
    href: "/resume/FanYiHsuan_Design%20Engineer.pdf",
    download: "FanYiHsuan_Design Engineer.pdf",
    lang: "en",
  },
  {
    label: { en: "Résumé (Chinese)", zh: "中文履歷" },
    href: "/resume/范翊萱_Design%20Engineer.pdf",
    download: "范翊萱_Design Engineer.pdf",
    lang: "zh-Hant",
  },
  {
    label: { en: "Get in touch", zh: "聯絡我" },
    href: "mailto:fys840802@gmail.com",
  },
  {
    label: { en: "LinkedIn", zh: "LinkedIn" },
    href: "https://www.linkedin.com/in/fanyihsuan/",
    newTab: true,
  },
];

const COPY = {
  experience: { en: "Experience", zh: "經歷" },
  skills: { en: "Skills", zh: "技能" },
  contact: { en: "Résumé and contact", zh: "履歷與聯絡方式" },
  tagsLabel: { en: "Skills used", zh: "使用技能" },
  newTab: { en: "(opens in a new tab)", zh: "（在新分頁開啟）" },
  pdf: { en: "(PDF download)", zh: "（下載 PDF）" },
};

// ─── Page ─────────────────────────────────────────────────────

export default function About() {
  const { language, t } = useLanguage();
  const pageRef = useRef(null);
  const nameRef = useRef(null);
  const traitsRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Entrance motion: the name on load, the traits the first time they
  // enters the viewport (scrolling back doesn't replay it). Under reduced
  // motion nothing is set, so the text is simply shown.
  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    page.dataset.motion = "on";
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        nameRef.current.dataset.entered = "";
      });
    });

    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        traitsRef.current.dataset.entered = "";
        io.disconnect();
      }
    });
    io.observe(traitsRef.current);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, []);

  return (
    <main id="main" tabIndex={-1} ref={pageRef} className="about">
      {/* ── Name and photo ── */}
      <section className="about-hero" aria-labelledby="about-name">
        <h1
          id="about-name"
          ref={nameRef}
          className="about-hero__name"
          data-enter=""
        >
          YiHsuan <span className="about-hero__last">Fan.</span>
        </h1>
        <ProjectVideo
          video={HERO.photo}
          variant="figure"
          eager
          className="about-hero__photo"
        />
        <p className="about-hero__intro">{t(HERO.intro)}</p>
        <ul className="about-footer__links">
          {FOOTER_LINKS.map((link) => (
            <li key={tx(link.label, "en")}>
              <a
                href={tx(link.href, language)}
                className="about-footer__link"
                download={link.download}
                hrefLang={link.lang}
                type={link.download ? "application/pdf" : undefined}
                target={link.newTab ? "_blank" : undefined}
                rel={link.newTab ? "noreferrer" : undefined}
              >
                {t(link.label)}
                {link.download && (
                  <span className="sr-only"> {t(COPY.pdf)}</span>
                )}
                {link.newTab && (
                  <span className="sr-only"> {t(COPY.newTab)}</span>
                )}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {link.download ? (
                    <path d="M7 2v8M3.5 6.5L7 10l3.5-3.5M2.5 12.5h9" />
                  ) : (
                    <path d="M3 11L11 3M5 3h6v6" />
                  )}
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Strengths ── */}
      <section className="about-traits" aria-labelledby="about-traits">
        <h2 id="about-traits" className="sr-only">
          {t(TRAITS.title)}
        </h2>
        <ul ref={traitsRef} className="about-traits__list" data-enter="">
          {TRAITS.items.map(({ word, line }) => (
            <li key={tx(word, "en")} className="about-traits__item">
              <h3 className="about-traits__word">{t(word)}</h3>
              <p className="about-traits__line">{t(line)}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Experience ── */}
      <section className="about-exp" aria-labelledby="about-exp-title">
        <h2 id="about-exp-title" className="about-section-title">
          {t(COPY.experience)}
        </h2>
        <ol className="about-timeline">
          {EXPERIENCE.map((job) => (
            <li
              key={`${tx(job.company, "en")}-${tx(job.period, "en")}`}
              className="about-job"
            >
              <p className="about-job__date">{t(job.period)}</p>
              <div className="about-job__body">
                <h3 className="about-job__role">{t(job.role)}</h3>
                <p className="about-job__company">{t(job.company)}</p>
                <ul className="about-job__details">
                  {job.details.map((detail) => (
                    <li key={tx(detail, "en")}>{t(detail)}</li>
                  ))}
                </ul>
                <ul className="about-job__tags" aria-label={t(COPY.tagsLabel)}>
                  {job.tags.map((tag) => (
                    <li key={tx(tag, "en")}>{t(tag)}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Skills ── */}
      <section className="about-skills" aria-labelledby="about-skills-title">
        <h2 id="about-skills-title" className="about-section-title">
          {t(COPY.skills)}
        </h2>
        <dl className="about-skills__list">
          {SKILLS.map(({ label, items }) => (
            <div key={tx(label, "en")} className="about-skills__group">
              <dt>{t(label)}</dt>
              {items.map((item) => (
                <dd key={tx(item, "en")}>{t(item)}</dd>
              ))}
            </div>
          ))}
        </dl>
      </section>

      {/* ── Résumé and contact ── */}
      {/* <footer className="about-footer" aria-labelledby="about-contact-title">
        <h2 id="about-contact-title" className="sr-only">
          {t(COPY.contact)}
        </h2>
        <ul className="about-footer__links">
          {FOOTER_LINKS.map((link) => (
            <li key={tx(link.label, "en")}>
              <a
                href={tx(link.href, language)}
                className="about-footer__link"
                target={link.newTab ? "_blank" : undefined}
                rel={link.newTab ? "noreferrer" : undefined}
              >
                {t(link.label)}
                {link.newTab && <span className="sr-only"> {t(COPY.newTab)}</span>}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 11L11 3M5 3h6v6" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </footer> */}
    </main>
  );
}
