import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProject, projects } from "../data/projects";
import { getOutcome, getOutcomeStats } from "../data/outcomes";
import { useScrollLock } from "../hooks/useScrollLock";
import { UI_COPY, useLanguage } from "../i18n/LanguageContext";
import { localizeProject } from "../i18n/projectCh";
import ProjectVideo from "../components/ProjectVideo";
import MarkerMergeDemo from "../components/MarkerMergeDemo";
import "../styles/case.css";

// ─── Phone Demo Modal ─────────────────────────────────────────

function PhoneModal({ url, onClose }) {
  const { t } = useLanguage();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="mb-4 text-white/60 hover:text-white text-sm transition-colors"
        >
          ✕ {t(UI_COPY.project.closeDemo)}
        </button>
        <div
          className="relative bg-zinc-900 rounded-[40px]
          w-[310px] h-[620px]
          sm:w-[320px] sm:h-[640px]
          md:w-[390px] md:h-[760px]
          border-[8px] border-zinc-800
          shadow-[0_0_0_2px_#3f3f46,0_40px_80px_rgba(0,0,0,0.6)]"
        >
          <div
            className="absolute top-3 left-1/2 -translate-x-1/2 bg-zinc-800 rounded-full z-10"
            style={{ width: "120px", height: "34px" }}
          />
          <iframe
            src={url}
            title="demo"
            className="w-full h-full rounded-[32px]"
            style={{ border: "none" }}
          />
        </div>
      </div>
    </div>
  );
}

function DesktopModal({ url, onClose }) {
  const { t } = useLanguage();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm px-4 py-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1440px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white text-sm transition-colors"
          >
            ✕ {t(UI_COPY.project.closeDemo)}
          </button>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="text-white/70 hover:text-white text-sm transition-colors"
          >
            {t(UI_COPY.project.openInNewTab)}
          </a>
        </div>
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 shadow-[0_40px_100px_rgba(0,0,0,0.55)]">
          <iframe
            src={url}
            title="demo"
            className="h-[78vh] min-h-[620px] w-full"
            style={{ border: "none" }}
          />
        </div>
      </div>
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────

function HeroSection({ project }) {
  const { t } = useLanguage();
  const [showDemo, setShowDemo] = useState(false);
  useScrollLock(showDemo);
  const isDesktopDemo = project.demoMode === "desktop";

  return (
    <>
      {showDemo && isDesktopDemo && (
        <DesktopModal
          url={project.demoUrl}
          onClose={() => setShowDemo(false)}
        />
      )}
      {showDemo && !isDesktopDemo && (
        <PhoneModal url={project.demoUrl} onClose={() => setShowDemo(false)} />
      )}

      {/* Text on top, key visual below at full content width */}
      <div className="px-6 pt-24 pb-8 mx-auto max-w-[1200px] grid gap-12 relative lg:px-12">
        <div className="pt-5 min-w-0 max-w-[52rem]">
          <BackToWork id={project.id} className="mb-8" />
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <span key={tag} className="accent-pill">
                {tag}
              </span>
            ))}
          </div>

          <h1
            className="mb-3"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              lineHeight: 1.1,
              overflowWrap: "anywhere",
              color: "var(--accent-text)",
            }}
          >
            {project.name}
          </h1>

          <p
            className="mb-4"
            style={{
              fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
              color: "var(--accent)",
              fontWeight: 300,
            }}
          >
            {project.tagline}
          </p>

          <p className="text-muted leading-relaxed mb-12">{project.desc}</p>

          {project.demoUrl &&
            (isDesktopDemo || project.demoMobile ? (
              <button onClick={() => setShowDemo(true)} className="btn-accent">
                {t(UI_COPY.project.tryDemo)}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </button>
            ) : (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-accent"
              >
                {t(UI_COPY.project.tryDemo)}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
            ))}

          <div className="flex flex-wrap gap-x-8 gap-y-4 mt-12">
            {Object.entries(project.meta).map(([key, val]) => (
              <div key={key}>
                <small className="block key-title mb-1">
                  {t(UI_COPY.project.meta[key] ?? { en: key, zh: key })}
                </small>
                <span className="font-light">{val}</span>
              </div>
            ))}
            {project.repoUrl && (
              <div>
                <small className="block key-title mb-1">
                  {t(UI_COPY.project.meta.Repo)}
                </small>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-light underline underline-offset-4"
                >
                  {t(UI_COPY.project.viewCode)}
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="case-hero-visual">
          {project.video?.src ? (
            <ProjectVideo
              video={project.video}
              variant="hero"
              className="w-full aspect-video object-contain rounded-2xl shadow-2xl bg-black"
            />
          ) : (
            // Capped in height, so a square mockup doesn't fill the screen
            // before the page gets a wider key visual.
            <img
              src={
                project.heroImage?.src ??
                `/projects/${project.id}/hero-mockup.png`
              }
              srcSet={project.heroImage?.srcSet}
              sizes={
                project.heroImage?.srcSet
                  ? "(min-width: 1136px) 1040px, calc(100vw - 48px)"
                  : undefined
              }
              alt={
                project.heroImage?.alt ??
                `${project.name} ${t(UI_COPY.home.keyVisual)}`
              }
              // Only an optimised key visual is worth the bandwidth up
              // front: it is the LCP. A large legacy mockup sits below the
              // title on phones and would only compete with it.
              fetchpriority={project.heroImage ? "high" : undefined}
              className={`case-hero-visual__img${
                project.heroImage ? " case-hero-visual__img--opaque" : ""
              }`}
            />
          )}
        </div>
      </div>
    </>
  );
}

// ─── Summary (TL;DR, right below the hero) ─────────────────────

function SummarySection({ project }) {
  const { t } = useLanguage();
  const summary = project.summary;
  if (!summary?.length) return null;

  return (
    <section className="px-6 lg:px-12 mx-auto max-w-[1200px] pt-8 pb-4">
      <h2 className="key-title">{t(UI_COPY.project.summary)}</h2>
      {typeof summary === "string" ? (
        <p className="case-summary__text">{summary}</p>
      ) : (
        <div className="case-summary-grid">
          {summary.map((item) => (
            <div key={item.label} className="case-summary-card">
              <p className="case-summary-card__label">{item.label}</p>
              <p className="case-summary-card__text">{item.text}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

// ─── Story (new: for projects with a `story` array) ───────────

// A beat has a label, then either `heading` + `body` (one paragraph), or
// `paragraphs` / `list` without a heading. `image` is optional.
function StorySection({ project }) {
  if (!project.story?.length) return null;

  return (
    <section className="px-6 lg:px-12 mx-auto max-w-[1200px] pt-16 pb-4">
      {project.story.map((beat, i) => (
        <div
          key={beat.label}
          className="grid grid-cols-1 case:grid-cols-[200px_1fr] gap-4 case:gap-x-16 case:gap-y-0 py-12"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {/* Left: label + number */}
          <div className="flex case:flex-col items-baseline case:items-start gap-3 case:gap-2 pt-1">
            <span
              className="tabular-nums"
              style={{
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.1em",
                color: "var(--accent)",
                textTransform: "uppercase",
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--accent-text)",
                opacity: 0.35,
              }}
            >
              {beat.label}
            </span>
          </div>

          {/* Right: heading + body */}
          <div className="min-w-0">
            {beat.heading && (
              <h3
                className="font-medium mb-4 leading-snug"
                style={{
                  fontSize: "clamp(1.1rem, 2vw, 1.375rem)",
                  color: "var(--accent-text)",
                }}
              >
                {beat.heading}
              </h3>
            )}
            {beat.body && (
              <p
                className="leading-relaxed"
                style={{
                  fontSize: "0.9375rem",
                  color: "var(--accent-text)",
                  opacity: 0.6,
                }}
              >
                {beat.body}
              </p>
            )}
            {(beat.paragraphs?.length > 0 || beat.list?.length > 0) && (
              <div className="case-body">
                {beat.paragraphs?.map((text) => (
                  <p key={text} className="case-p">
                    <Inline text={text} />
                  </p>
                ))}
                {beat.list?.length > 0 && (
                  <ul className="case-list">
                    {beat.list.map((item) => (
                      <li key={item.term}>
                        <strong>{item.term}</strong> <Inline text={item.text} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
            {beat.image && (
              <CaseImage src={beat.image.src} alt={beat.image.alt} />
            )}
          </div>
          {beat.flow && (
            <div className="case-wide case:col-span-full">
              <figure className="case-figure case-figure--flow" data-figure="">
                <StageFlow label={beat.flow.label} stages={beat.flow.stages} />
                {beat.flow.caption && (
                  <figcaption className="case-figure__caption">
                    {beat.flow.caption}
                  </figcaption>
                )}
              </figure>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

// Hides itself if the file is missing, so an unfinished asset never
// shows as a broken image.
function CaseImage({ src, alt }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <figure className="case-figure">
      <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
    </figure>
  );
}

// ─── Engineering decisions (for projects with `decisions`) ────

// `code` spans in copy: split on backticks, odd parts are code.
function Inline({ text }) {
  return text.split("`").map((part, i) =>
    i % 2 ? (
      <code key={i} className="case-code">
        {part}
      </code>
    ) : (
      part
    ),
  );
}

// Blocks that break out of the text column into the Wide container.
const WIDE_BLOCKS = new Set(["flow", "demo"]);

function WideBlock({ block }) {
  if (block.type === "flow")
    return <StageFlow label={block.label} stages={block.stages} />;
  if (block.type === "demo" && block.name === "markerMerge")
    return (
      <div data-figure="">
        <MarkerMergeDemo />
      </div>
    );
  return null;
}

// Stages in order, each with its numbered steps. Numbers run across stages.
// The numbers are CSS counters: decoration, kept out of the page text.
function StageFlow({ label, stages }) {
  return (
    <ol className="stage-flow" aria-label={label}>
      {stages.map((stage) => (
        <li key={stage.name} className="stage-flow__stage">
          <p className="stage-flow__name">
            <span className="stage-flow__num tabular-nums" aria-hidden="true" />
            {stage.name}
          </p>
          <ol className="stage-flow__steps">
            {stage.steps.map((step) => (
              <li key={step} className="stage-flow__step">
                <span
                  className="stage-flow__step-num tabular-nums"
                  aria-hidden="true"
                />
                {step}
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}

function DecisionBlock({ block }) {
  switch (block.type) {
    case "h":
      return <h4 className="case-subhead">{block.text}</h4>;
    case "quote":
      return (
        <p className="case-quote">
          <Inline text={block.text} />
        </p>
      );
    case "table":
      return <CaseTable head={block.head} rows={block.rows} />;
    case "image":
      return <CaseImage src={block.src} alt={block.alt} />;
    case "diagram":
      return <Diagram name={block.name} labels={block.labels} />;
    case "figure":
      return <CaseFigure block={block} />;
    default:
      return (
        <p className="case-p">
          <Inline text={block.text} />
        </p>
      );
  }
}

function CaseTable({ head, rows }) {
  return (
    <div className="case-table-wrap">
      <table className="case-table">
        <thead>
          <tr>
            {head.map((cell, i) => (
              <th key={i} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={i}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Diagram({ name, labels }) {
  if (name === "dataFlow") return <DataFlowDiagram labels={labels} />;
  if (name === "storeMigration")
    return <StoreMigrationDiagram labels={labels} />;
  if (name === "migrationPaths")
    return <MigrationPathsDiagram labels={labels} />;
  if (name === "browserFiles") return <BrowserFilesDiagram labels={labels} />;
  if (name === "aiFlow") return <AiFlowDiagram labels={labels} />;
  if (name === "rhythm") return <RhythmDiagram labels={labels} />;
  return null;
}

// One visual per case section: a short clip, a screenshot or a diagram,
// with a one-line caption. A clip or image whose file is missing hides
// the whole figure, caption included.
function CaseFigure({ block }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  const fail = () => setFailed(true);

  let media = null;
  if (block.media === "video") {
    media = (
      <ProjectVideo
        video={{ src: block.src, poster: block.poster, label: block.alt }}
        variant="figure"
        className="case-figure__media"
        onError={fail}
      />
    );
  } else if (block.media === "image") {
    const img = (
      <img
        src={block.src}
        alt={block.alt}
        loading="lazy"
        className="case-figure__media"
        onError={fail}
      />
    );
    // Optional tighter crop for phones, where a full screen is too small to read.
    media = block.srcMobile ? (
      <picture>
        <source media="(max-width: 640px)" srcSet={block.srcMobile} />
        {img}
      </picture>
    ) : (
      img
    );
  } else if (block.media === "diagram") {
    media = <Diagram name={block.name} labels={block.labels} />;
  }

  return (
    <figure className="case-figure" data-figure="">
      {media}
      {block.caption && (
        <figcaption className="case-figure__caption">
          {block.caption}
        </figcaption>
      )}
    </figure>
  );
}

function FlowArrow({ label, muted = false, style }) {
  return (
    <div
      className={`flow-arrow${muted ? " flow-arrow--muted" : ""}`}
      style={style}
      aria-hidden={label ? undefined : "true"}
    >
      {label && <span className="flow-arrow__label">{label}</span>}
    </div>
  );
}

// Server Components → read → Store Functions; Client Components → update →
// Route Handlers → Store Functions; Store Functions → PostgreSQL.
function DataFlowDiagram({ labels }) {
  return (
    <div className="flow">
      <div className="flow-node" style={{ gridArea: "1 / 1" }}>
        Server Components
      </div>
      <div className="flow-node" style={{ gridArea: "1 / 2" }}>
        Client Components
      </div>
      <FlowArrow label={labels.read} style={{ gridArea: "2 / 1 / 5 / 2" }} />
      <FlowArrow label={labels.update} style={{ gridArea: "2 / 2" }} />
      <div className="flow-node" style={{ gridArea: "3 / 2" }}>
        Route Handlers
      </div>
      <FlowArrow style={{ gridArea: "4 / 2" }} />
      <div
        className="flow-node flow-node--wide"
        style={{ gridArea: "5 / 1 / 6 / 3" }}
      >
        Store Functions
      </div>
      <FlowArrow style={{ gridArea: "6 / 1 / 7 / 3" }} />
      <div
        className="flow-node flow-node--db"
        style={{ gridArea: "7 / 1 / 8 / 3" }}
      >
        Supabase PostgreSQL
      </div>
    </div>
  );
}

// Pages and Route Handlers → Product Store → before: arrays / after: PostgreSQL
function StoreMigrationDiagram({ labels }) {
  return (
    <div className="flow">
      <div className="flow-node" style={{ gridArea: "1 / 1 / 2 / 3" }}>
        {labels.callers}
      </div>
      <FlowArrow style={{ gridArea: "2 / 1 / 3 / 3" }} />
      <div
        className="flow-node flow-node--wide"
        style={{ gridArea: "3 / 1 / 4 / 3" }}
      >
        {labels.store}
      </div>
      <FlowArrow label={labels.before} muted style={{ gridArea: "4 / 1" }} />
      <FlowArrow label={labels.after} style={{ gridArea: "4 / 2" }} />
      <div className="flow-node flow-node--muted" style={{ gridArea: "5 / 1" }}>
        {labels.memory}
      </div>
      <div className="flow-node flow-node--db" style={{ gridArea: "5 / 2" }}>
        {labels.db}
      </div>
    </div>
  );
}

// Two paths to the database. Products: callers → product store → arrays,
// later PostgreSQL. Orders and customers: pages → mock API, no store yet.
function MigrationPathsDiagram({ labels }) {
  return (
    <div className="flow flow--lanes">
      <div className="flow-lane">
        <p className="flow-lane__title">{labels.productsLane}</p>
        <div className="flow-node flow-node--fill">{labels.productCallers}</div>
        <FlowArrow />
        <div className="flow-node flow-node--fill">{labels.store}</div>
        <div className="flow-split">
          <FlowArrow label={labels.before} muted />
          <FlowArrow label={labels.after} />
          <div className="flow-node flow-node--muted">{labels.memory}</div>
          <div className="flow-node flow-node--db">{labels.db}</div>
        </div>
      </div>
      <div className="flow-lane">
        <p className="flow-lane__title">{labels.othersLane}</p>
        <div className="flow-node flow-node--fill">{labels.otherPages}</div>
        <FlowArrow muted />
        <div className="flow-node flow-node--fill flow-node--muted">
          {labels.mockApi}
        </div>
        <p className="flow-note">{labels.othersNote}</p>
      </div>
    </div>
  );
}

// One HTML page: files in → unzip & parse → check & merge → files out,
// all inside a browser boundary. Native APIs label the two middle steps.
function BrowserFilesDiagram({ labels }) {
  return (
    <div className="flow flow--browser">
      <div className="flow-node">{labels.input}</div>
      <FlowArrow />
      <div className="flow-boundary">
        <p className="flow-boundary__title">{labels.boundary}</p>
        <div className="flow-node">
          {labels.read}
          <span className="flow-node__api">DecompressionStream · DOMParser</span>
        </div>
        <FlowArrow />
        <div className="flow-node">{labels.check}</div>
        <FlowArrow />
        <div className="flow-node">
          {labels.output}
          <span className="flow-node__api">CompressionStream · Blob</span>
        </div>
      </div>
    </div>
  );
}

// Resume + JD → server (prompt → Claude API) → JSON → UI, with the two
// places the analysis goes wrong flagged beside their nodes.
function AiFlowDiagram({ labels }) {
  const warn = (text) => (
    <span className="flow-warn">
      <span className="flow-warn__icon" aria-hidden="true">
        !
      </span>
      {text}
    </span>
  );
  return (
    <div className="flow flow--browser">
      <div className="flow-node">
        {labels.input}
        {warn(labels.inputWarn)}
      </div>
      <FlowArrow />
      <div className="flow-boundary">
        <p className="flow-boundary__title">{labels.server}</p>
        <div className="flow-node">{labels.prompt}</div>
      </div>
      <FlowArrow />
      <div className="flow-node">
        {labels.json}
        {warn(labels.jsonWarn)}
      </div>
      <FlowArrow />
      <div className="flow-node flow-node--db">{labels.ui}</div>
    </div>
  );
}

// Shuppatsu! sound cues, from the demo's sound definitions: tap times in
// ms and the pitch of each cue. The phone vibrates on every tap.
const CUE_RHYTHMS = [
  { hits: [0, 130], hz: 1800 },
  { hits: [0, 100, 200], hz: 2100 },
  { hits: [0, 80, 160, 240, 480, 560, 640, 720], hz: 2400 },
];
const RHYTHM_SPAN_MS = 800;

function RhythmDiagram({ labels }) {
  return (
    <div className="flow rhythm">
      {CUE_RHYTHMS.map((cue, i) => (
        <div key={cue.hz} className="rhythm-row">
          <p className="rhythm-row__label">{labels.cues[i]}</p>
          <div className="rhythm-track" aria-hidden="true">
            {cue.hits.map((ms) => (
              <span
                key={ms}
                className="rhythm-hit"
                style={{ left: `${(ms / RHYTHM_SPAN_MS) * 100}%` }}
              />
            ))}
          </div>
          <p className="rhythm-row__hz tabular-nums">
            {cue.hz.toLocaleString("en-US")} Hz
          </p>
        </div>
      ))}
      <div className="rhythm-axis tabular-nums">
        <span>{labels.axisStart}</span>
        <span>{labels.axisEnd}</span>
      </div>
    </div>
  );
}

function DecisionNote({ label, text }) {
  return (
    <div className="case-note">
      <p className="case-note__label">{label}</p>
      <p className="case-note__text">{text}</p>
    </div>
  );
}

function DecisionsSection({ project }) {
  const { t } = useLanguage();
  const decisions = project.decisions;
  if (!decisions?.items?.length) return null;
  // Items with a `kind` (design / engineering) mix types, so the section
  // gets a neutral heading and each item shows its kind on the left.
  const mixed = decisions.items.some((item) => item.kind);

  return (
    <section className="px-6 lg:px-12 mx-auto max-w-[1200px] pt-16 pb-4">
      <h2 className="key-title">
        {t(mixed ? UI_COPY.project.keyDecisions : UI_COPY.project.decisions)}
      </h2>
      {decisions.intro && <p className="case-lede">{decisions.intro}</p>}

      {decisions.items.map((item, i) => {
        // Text runs stay in the right-hand column; wide blocks span the row.
        const segments = [{ text: [] }];
        item.blocks.forEach((block) => {
          if (WIDE_BLOCKS.has(block.type))
            segments.push({ wide: block }, { text: [] });
          else segments[segments.length - 1].text.push(block);
        });
        const notes = (item.tradeoff || item.learned) && (
          <div className="case-notes">
            {item.tradeoff && (
              <DecisionNote
                label={t(UI_COPY.project.tradeoff)}
                text={item.tradeoff}
              />
            )}
            {item.learned && (
              <DecisionNote
                label={t(UI_COPY.project.learned)}
                text={item.learned}
              />
            )}
          </div>
        );
        const last = segments.length - 1;

        return (
          <article
            key={item.question}
            className="case-decision grid grid-cols-1 case:grid-cols-[200px_1fr] gap-4 case:gap-x-16 case:gap-y-0 py-12"
          >
            <div className="flex case:flex-col items-baseline case:items-start gap-3 case:gap-2 pt-1">
              <span className="case-decision__num tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="case-decision__label">
                {item.kind ?? item.title}
              </span>
            </div>

            {segments.map((seg, j) =>
              seg.wide ? (
                <div key={j} className="case-wide case:col-span-full">
                  <WideBlock block={seg.wide} />
                </div>
              ) : seg.text.length || j === 0 || j === last ? (
                <div key={j} className="min-w-0 case:col-start-2">
                  {j === 0 && (
                    <h3 className="case-decision__question">{item.question}</h3>
                  )}
                  {seg.text.length > 0 && (
                    <div className="case-body">
                      {seg.text.map((block, k) => (
                        <DecisionBlock key={k} block={block} />
                      ))}
                    </div>
                  )}
                  {j === last && notes}
                </div>
              ) : null,
            )}
          </article>
        );
      })}
    </section>
  );
}

function ReflectionSection({ project }) {
  const { t } = useLanguage();
  const reflection = project.reflection;
  if (!reflection?.paragraphs?.length) return null;

  return (
    <section className="case-reflection px-6 lg:px-12 mx-auto max-w-[1200px] pt-16 pb-12">
      <h2 className="key-title">{t(UI_COPY.project.reflection)}</h2>
      <div className="grid case:grid-cols-[200px_1fr] gap-4 case:gap-16">
        <div aria-hidden="true" />
        <div className="min-w-0">
          {reflection.heading && (
            <h3 className="case-reflection__heading">{reflection.heading}</h3>
          )}
          <div className="case-body">
            {reflection.paragraphs.map((text) => (
              <p key={text} className="case-p">
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Product lens ─────────────────────────────────────────────

function ProductLensSection({ project }) {
  const { t } = useLanguage();
  if (!project.productLens?.length) return null;

  return (
    <section className="px-6 lg:px-12 mx-auto max-w-[1200px] pt-12 pb-8">
      <p className="key-title">{t(UI_COPY.project.productLens)}</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {project.productLens.map((item) => (
          <div
            key={item.label}
            className="rounded-lg border p-5"
            style={{
              borderColor:
                "color-mix(in srgb, var(--accent-text) 10%, transparent)",
              background:
                "color-mix(in srgb, var(--accent-text) 4%, transparent)",
            }}
          >
            <p
              className="text-xs uppercase mb-3"
              style={{
                color: "var(--accent)",
                letterSpacing: "0.1em",
              }}
            >
              {item.label}
            </p>
            <p
              className="text-sm leading-relaxed"
              style={{
                color: "var(--accent-text)",
                opacity: 0.62,
              }}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Outcome (editable in src/data/outcomes.js) ───────────────

function OutcomeSection({ project }) {
  const { language, t } = useLanguage();
  const outcome = getOutcome(project.id, language);
  const stats = getOutcomeStats(project.id, language);
  if (!outcome && !stats.length) return null;

  return (
    <section className="px-6 lg:px-12 mx-auto max-w-[1200px] pt-12 pb-8">
      <h2 className="key-title">{t(UI_COPY.project.outcome)}</h2>
      {stats.length > 0 && (
        <dl className="case-stats">
          {stats.map((stat) => (
            <div key={stat.value} className="case-stat">
              <dt className="case-stat__label">{stat.label}</dt>
              <dd className="case-stat__value tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {outcome && (
        <p
          className="leading-relaxed"
          style={{
            fontSize: "clamp(1.125rem, 2vw, 1.5rem)",
            color: "var(--accent-text)",
            whiteSpace: "pre-line",
          }}
        >
          {outcome}
        </p>
      )}
    </section>
  );
}

// ─── Back to Work ─────────────────────────────────────────────

function BackToWork({ id, className = "" }) {
  const { t } = useLanguage();
  return (
    <Link
      to={{ pathname: "/", hash: `#${id}` }}
      className={`text-sm inline-flex items-center gap-2 min-h-[2.75rem] group ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="group-hover:-translate-x-1 transition-transform"
      >
        <path d="M6 8L2 12L6 16" />
        <path d="M2 12H22" />
      </svg>
      {t(UI_COPY.project.back)}
    </Link>
  );
}

// ─── Legacy sections (kept for older projects) ────────────────

function OverviewSection({ project }) {
  const { t } = useLanguage();
  if (project.story?.length) return null; // replaced by StorySection
  if (!project.overview?.problem || !project.overview?.solution) return null;
  return (
    <section className="px-6 pt-12 pb-8 max-w-[1200px] grid gap-10 case:grid-cols-2 case:gap-6 lg:px-12 mx-auto">
      <div className="min-w-0">
        <p className="key-title">{t(UI_COPY.project.problem)}</p>
        <h2
          className="text-xl font-medium leading-snug mb-5"
          style={{ color: "var(--accent-text)" }}
        >
          {project.overview.problemSummary ??
            project.overview.problem.split(/[.?!]/)[0] + "."}
        </h2>
        <p
          className="text-base font-light leading-relaxed opacity-60"
          style={{ color: "var(--accent-text)" }}
        >
          {project.overview.problem}
        </p>
      </div>
      <div className="min-w-0">
        <p className="key-title">{t(UI_COPY.project.solution)}</p>
        <h2
          className="text-xl font-medium leading-snug mb-5"
          style={{ color: "var(--accent-text)" }}
        >
          {project.overview.solutionSummary ??
            project.overview.solution.split(/[.?!]/)[0] + "."}
        </h2>
        <p
          className="text-base font-light leading-relaxed opacity-60"
          style={{ color: "var(--accent-text)" }}
        >
          {project.overview.solution}
        </p>
      </div>
    </section>
  );
}

function InspirationSection({ project }) {
  const { t } = useLanguage();
  if (project.story?.length || !project.inspiration) return null;
  return (
    <div className="px-6 pt-12 pb-8 max-w-[1200px] mx-auto lg:px-12">
      <p className="key-title">{t(UI_COPY.project.inspiration)}</p>
      <blockquote
        className="text-2xl leading-relaxed pl-6 lg:text-4xl lg:leading-relaxed"
        style={{
          borderLeft: "2px solid var(--accent)",
          color: "var(--accent-text)",
          fontWeight: 300,
        }}
      >
        {project.inspiration}
      </blockquote>
    </div>
  );
}

function ProcessSection({ project }) {
  const { t } = useLanguage();
  if (!project.process?.length) return null;
  return (
    <section className="px-6 pt-12 pb-8 max-w-[1200px] gap-6 lg:px-12 mx-auto">
      <p className="key-title">{t(UI_COPY.project.process)}</p>
      <div className="grid md:grid-cols-3 gap-10">
        {project.process.map((step) => (
          <div key={step.num}>
            <p
              className="text-xs font-medium tracking-widest mb-3"
              style={{ color: "var(--accent)" }}
            >
              {step.num}
            </p>
            <h3
              className="text-base font-medium mb-2"
              style={{ color: "var(--accent-text)" }}
            >
              {step.title}
            </h3>
            <p
              className="text-sm font-light leading-relaxed opacity-60"
              style={{ color: "var(--accent-text)" }}
            >
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function UserFlowSection({ project }) {
  const { t } = useLanguage();
  if (!project.screenCount) return null;
  return (
    <section className="px-6 lg:px-12 py-24 max-w-[1200px] mx-auto space-y-8">
      <p className="key-title">{t(UI_COPY.project.screens)}</p>
      <div className="flex gap-4 overflow-x-auto">
        {Array.from({ length: project.screenCount }, (_, i) => {
          const pageNum = String(i + 1).padStart(2, "0");
          return (
            <img
              key={pageNum}
              src={`/projects/${project.id}/screen/${pageNum}.png`}
              alt={`${project.name} ${t(UI_COPY.project.screen)} ${pageNum}`}
              className="w-full max-w-48 rounded-2xl mb-4"
            />
          );
        })}
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────

export default function ProjectDetail() {
  const { id } = useParams();
  const { language, t } = useLanguage();
  const baseProject = getProject(id);
  const project = baseProject ? localizeProject(baseProject, language) : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  if (!project) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-muted text-lg">{t(UI_COPY.project.notFound)}</p>
        <Link to="/" className="underline text-sm">
          ← {t(UI_COPY.project.backHome)}
        </Link>
      </main>
    );
  }

  const isCaseStudy = Boolean(
    project.story?.length || project.decisions?.items?.length,
  );

  return (
    <main
      id="main"
      tabIndex={-1}
      className={`${project.theme} focus:outline-none`}
      style={{
        background: "var(--project-bg)",
        color: "var(--accent-text)",
      }}
    >
      <HeroSection project={project} />
      <SummarySection project={project} />

      {/* Case study format: story → decisions → result → reflection */}
      <StorySection project={project} />
      <DecisionsSection project={project} />
      {isCaseStudy && <OutcomeSection project={project} />}
      <ReflectionSection project={project} />

      {/* Legacy format — shown only when project has no `story` */}
      <OverviewSection project={project} />
      <ProductLensSection project={project} />
      <InspirationSection project={project} />
      {/* Process: the step list; on a case study it closes the page as an appendix */}
      <ProcessSection project={project} />

      {!isCaseStudy && <OutcomeSection project={project} />}

      {/* Screens — shown for both formats if screenCount > 0 */}
      <UserFlowSection project={project} />

      <NextProject currentId={id} />
    </main>
  );
}

// ─── Next project nav ──────────────────────────────────────────

function NextProject({ currentId }) {
  const { t } = useLanguage();
  const idx = projects.findIndex((p) => p.id === currentId);
  const next = idx < projects.length - 1 ? projects[idx + 1] : null;

  return (
    <div
      className="border-t px-6 lg:px-12 py-2 flex justify-between items-center"
      style={{ borderColor: "rgba(250,250,250,0.07)" }}
    >
      <BackToWork id={currentId} />
      {next && (
        <Link
          to={`/projects/${next.id}`}
          className="text-sm flex items-center gap-2 group"
        >
          <span className="text-sm inline">
            {t(UI_COPY.project.nextProject)}
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="group-hover:translate-x-1 transition-transform"
          >
            <path d="M18 8L22 12L18 16" />
            <path d="M2 12H22" />
          </svg>
        </Link>
      )}
    </div>
  );
}
