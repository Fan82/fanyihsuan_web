import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import {
  SOURCE,
  PRESETS,
  parse,
  validate,
  markerText,
  rawText,
} from "../lib/markerMerge";
import "../styles/markerMerge.css";

// Interactive demo for Decision 02 of the Shopify Translation case study:
// HTML turns into markers, a translator edits the cell, and the merge checks
// every marker before HTML goes back in. Every animation starts from a click.

const EASE = "cubic-bezier(.2,.8,.2,1)";
const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = (ms) => new Promise((r) => setTimeout(r, reduced() ? 0 : ms));

// Fade a chip out, swap its text, animate its width, fade it back in.
// Runs on the DOM node directly; the row is re-keyed afterwards so React
// renders the same result from state.
async function morph(el, text, cls) {
  if (!el) return;
  const reduce = reduced();
  const w0 = el.offsetWidth;
  const out = reduce
    ? null
    : el.animate(
        [{ opacity: 1 }, { opacity: 0, transform: "translateY(-6px)" }],
        { duration: 130, fill: "forwards" },
      );
  await out?.finished;
  el.textContent = text;
  el.className = cls;
  const w1 = el.offsetWidth;
  out?.cancel();
  if (reduce) return;
  el.animate([{ width: `${w0}px` }, { width: `${w1}px` }], {
    duration: 300,
    easing: EASE,
  });
  await el.animate(
    [
      { opacity: 0, transform: "translateY(6px) scale(.9)" },
      { opacity: 1, transform: "none" },
    ],
    { duration: 240, easing: EASE },
  ).finished;
}

const COPY = {
  stage: {
    idle: ["Source HTML", "原始 HTML"],
    converted: ["Worksheet cell", "工作表儲存格"],
    editing: ["Translator’s cell", "譯者的儲存格"],
    checking: ["Checking…", "檢查中…"],
    merged: ["Merged", "已合併"],
    flagged: ["Flagged", "已標出"],
  },
  line: {
    idle: ["Shopify export · body_html", "Shopify 匯出 · body_html"],
    converted: ["What the translator sees · EN", "譯者看到的內容 · EN"],
    editing: [
      "zh-TW · read by the tool as you type",
      "zh-TW · 邊打邊由工具解析",
    ],
    checking: [
      "Every marker before HTML goes back in",
      "HTML 放回之前，逐一檢查標記",
    ],
    merged: ["HTML restored from markers · zh-TW", "已從標記還原 HTML · zh-TW"],
    flagged: ["English kept for this row", "這一列保留英文"],
  },
  restart: ["Restart demo", "重新開始"],
  rowLabel: ["Cell content", "儲存格內容"],
  keyHtml: ["raw HTML", "原始 HTML"],
  keyMarker: ["marker, safe to move", "標記，可以移動"],
  keySlot: ["number slot", "數字槽位"],
  convert: ["Convert to worksheet", "轉成工作表"],
  convertHint: [
    "Translators never see the HTML itself.",
    "譯者完全看不到 HTML。",
  ],
  cellTitle: ["Translator’s cell", "譯者的儲存格"],
  cellHint: ["Move markers. Try breaking one.", "移動標記，也試著弄壞一個。"],
  cellLabel: ["Translation cell", "翻譯儲存格"],
  waiting: ["Waiting for a translation…", "等待譯文…"],
  try: ["Try", "試試"],
  presets: {
    valid: ["Reordered, valid", "調換語序，正確"],
    drop: ["Delete 〔/2〕", "刪掉〔/2〕"],
    num: ["Type 12 as 十二", "把 12 打成十二"],
    cross: ["Cross markers", "標記交叉"],
  },
  merge: ["Merge into store", "合併進商店"],
  checkTitle: ["Merge check", "合併檢查"],
  checkWait: ["Merge to check every marker.", "按合併後逐一檢查標記。"],
  storefront: ["Storefront · zh-TW", "店面 · zh-TW"],
  live: ["Live", "已上線"],
  kept: ["Original kept", "保留原文"],
};

function checkLabel(c, zh) {
  switch (c.key.split("-")[0]) {
    case "pair":
      return {
        marker: `〔${c.id}〕…〔/${c.id}〕`,
        text: zh ? " 成對" : " paired",
      };
    case "nest":
      return { text: zh ? "巢狀，沒有交叉" : "Nested, not crossed" };
    case "num":
      return {
        marker: `{${c.id}}`,
        text: zh ? " 保留給「12」" : " kept for “12”",
      };
    default:
      return { text: zh ? "沒有未知標記" : "No unknown markers" };
  }
}

function checkDetail(c, zh) {
  if (!zh) return c.detail;
  return (
    {
      missingOpen: `缺少〔${c.id}〕`,
      missingClose: `缺少〔/${c.id}〕`,
      twice: "重複使用",
      order: "關閉在開啟之前",
      overlap: "標籤會重疊",
      typedOut: "數字被打成文字",
      unknown: "來源沒有這個標記",
    }[c.code] ?? c.detail
  );
}

// Valid tokens → nested React elements for the storefront preview.
function Storefront({ toks }) {
  const root = [];
  const stack = [{ id: 0, children: root }];
  toks.forEach((t, i) => {
    const top = stack[stack.length - 1];
    if (t.t === "text") top.children.push(t.v);
    else if (t.t === "num") top.children.push(rawText(t));
    else if (t.t === "open") stack.push({ id: t.id, children: [] });
    else if (stack.length > 1) {
      const node = stack.pop();
      const el =
        node.id === 1 ? (
          <strong key={i}>{node.children}</strong>
        ) : (
          <a key={i} href="#" onClick={(e) => e.preventDefault()}>
            {node.children}
          </a>
        );
      stack[stack.length - 1].children.push(el);
    }
  });
  return <>{root}</>;
}

const chipClass = (t, mode) =>
  t.t === "num"
    ? mode === "marker"
      ? "mmd-chip mmd-chip--slot"
      : "mmd-chip mmd-chip--raw"
    : mode === "marker"
      ? "mmd-chip mmd-chip--marker"
      : "mmd-chip mmd-chip--html";

export default function MarkerMergeDemo() {
  const { language } = useLanguage();
  const zh = language === "zh";
  const tx = (pair) => pair[zh ? 1 : 0];

  const [stage, setStage] = useState("idle");
  const [cell, setCell] = useState("");
  const [busy, setBusy] = useState(false);
  const [preset, setPreset] = useState(null);
  const [checks, setChecks] = useState([]); // { ...check, status }
  const [result, setResult] = useState(null); // { ok, toks, failed }
  const [scan, setScan] = useState([]);
  const [shake, setShake] = useState([]);
  const [rowKey, setRowKey] = useState(0);
  const [gridIn, setGridIn] = useState(false);

  const rowRef = useRef(null);
  const chipRefs = useRef([]);
  const run = useRef(0); // bumped on restart so old sequences stop
  const typedOnce = useRef(false);
  const prevKeys = useRef(new Set());

  const showGrid = ["editing", "checking", "merged", "flagged"].includes(stage);
  const checking = stage === "checking";
  const toks = showGrid ? parse(cell) : SOURCE;
  const live = validate(toks);

  // ── Token row ─────────────────────────────────────────────
  const rowMode =
    stage === "idle" ? "raw" : stage === "merged" ? "raw" : "marker";
  const keyCount = {};
  const rowKeys = new Set();
  chipRefs.current = [];

  const row = toks.map((t, i) => {
    if (t.t === "text") return <span key={`t${i}`}>{t.v}</span>;
    const base = t.t + t.id;
    keyCount[base] = (keyCount[base] || 0) + 1;
    const k = `${base}#${keyCount[base]}`;
    rowKeys.add(k);
    let cls = chipClass(t, rowMode);
    if (showGrid && stage !== "merged") {
      if (live.bad.has(i)) cls += " mmd-chip--bad";
      if (!prevKeys.current.has(k)) cls += " mmd-chip--pop";
      if (scan.includes(i)) cls += " mmd-chip--scan";
      if (shake.includes(i)) cls += " mmd-chip--shake";
    }
    return (
      <span key={k} className={cls} ref={(el) => (chipRefs.current[i] = el)}>
        {rowMode === "marker" ? markerText(t) : rawText(t)}
      </span>
    );
  });

  useEffect(() => {
    prevKeys.current = showGrid ? rowKeys : new Set();
  });

  // ── Actions ───────────────────────────────────────────────
  const fadeRow = async (fn) => {
    const el = rowRef.current;
    if (el && !reduced())
      await el.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 150,
        fill: "forwards",
      }).finished;
    fn();
    el?.getAnimations().forEach((a) => a.cancel());
    if (el && !reduced())
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150 });
  };

  const typeIn = async (text, token) => {
    if (reduced() || typedOnce.current) {
      setCell(text);
      return;
    }
    typedOnce.current = true;
    let out = "";
    for (const ch of text) {
      if (run.current !== token) return;
      out += ch;
      setCell(out);
      await sleep(24);
    }
  };

  const convert = async () => {
    if (busy || stage !== "idle") return;
    const token = ++run.current;
    setBusy(true);
    const chips = SOURCE.map((t, i) => [t, chipRefs.current[i]]).filter(
      ([t]) => t.t !== "text",
    );
    await Promise.all(
      chips.map(([t, el], i) =>
        sleep(i * 100).then(() =>
          morph(el, markerText(t), chipClass(t, "marker")),
        ),
      ),
    );
    if (run.current !== token) return;
    setStage("converted");
    setRowKey((k) => k + 1);
    await sleep(700);
    if (run.current !== token) return;
    await fadeRow(() => {
      setCell("");
      setStage("editing");
      setGridIn(true);
    });
    await typeIn(PRESETS.valid, token);
    if (run.current !== token) return;
    setPreset("valid");
    setBusy(false);
  };

  const clearMerge = () => {
    setChecks([]);
    setResult(null);
    setShake([]);
    setScan([]);
    setStage("editing");
  };

  const editCell = (value) => {
    setPreset(null);
    if (stage === "merged" || stage === "flagged") clearMerge();
    setCell(value);
  };

  const choosePreset = async (key) => {
    if (busy) return;
    if (stage === "merged" || stage === "flagged") clearMerge();
    const token = run.current;
    setBusy(true);
    await typeIn(PRESETS[key], token);
    if (run.current !== token) return;
    setPreset(key);
    setBusy(false);
  };

  const merge = async () => {
    if (busy || !cell.trim()) return;
    const token = ++run.current;
    setBusy(true);
    setResult(null);
    setShake([]);
    setStage("checking");
    const parsed = parse(cell);
    const v = validate(parsed);
    const done = [];
    setChecks([]);

    for (const c of v.checks) {
      done.push({ ...c, status: "spin" });
      setChecks([...done]);
      setScan(c.idx);
      await sleep(300);
      if (run.current !== token) return;
      setScan([]);
      done[done.length - 1] = { ...c, status: c.ok ? "ok" : "no" };
      setChecks([...done]);
      if (!c.ok) setShake((s) => [...s, ...c.idx]);
    }
    await sleep(200);
    if (run.current !== token) return;

    if (v.ok) {
      const chips = parsed
        .map((t, i) => [t, chipRefs.current[i]])
        .filter(([t]) => t.t !== "text");
      await Promise.all(
        chips.map(([t, el], i) =>
          sleep(i * 90).then(() => morph(el, rawText(t), chipClass(t, "raw"))),
        ),
      );
      if (run.current !== token) return;
      setRowKey((k) => k + 1);
      setStage("merged");
      setResult({ ok: true, toks: parsed });
    } else {
      setStage("flagged");
      setResult({ ok: false, failed: v.checks.find((c) => !c.ok) });
    }
    setBusy(false);
  };

  const restart = () => {
    if (checking) return;
    run.current += 1;
    typedOnce.current = false;
    prevKeys.current = new Set();
    setBusy(false);
    setCell("");
    setPreset(null);
    setChecks([]);
    setResult(null);
    setScan([]);
    setShake([]);
    setGridIn(false);
    setStage("idle");
    setRowKey((k) => k + 1);
  };

  // ── Render ────────────────────────────────────────────────
  const pillTone =
    stage === "idle"
      ? ""
      : stage === "merged"
        ? " mmd-pill--ok"
        : stage === "flagged"
          ? " mmd-pill--warn"
          : " mmd-pill--marker";
  const failed = result && !result.ok ? result.failed : null;

  return (
    <div className="mmd-card">
      <div className="mmd-head">
        <span className={`mmd-pill${pillTone}`}>{tx(COPY.stage[stage])}</span>
        <span className="mmd-src">{tx(COPY.line[stage])}</span>
        <button
          type="button"
          className="mmd-icon"
          onClick={restart}
          disabled={checking}
          aria-label={tx(COPY.restart)}
          title={tx(COPY.restart)}
        >
          ↺
        </button>
      </div>

      <div
        key={rowKey}
        ref={rowRef}
        className="mmd-row"
        aria-label={tx(COPY.rowLabel)}
      >
        {showGrid && !cell.trim() ? (
          <span className="mmd-hint">{tx(COPY.waiting)}</span>
        ) : (
          row
        )}
      </div>

      {stage === "idle" && (
        <>
          <div className="mmd-keys">
            <span>
              <i className="mmd-key--html">&lt;tag&gt;</i> {tx(COPY.keyHtml)}
            </span>
            <span>
              <i className="mmd-key--marker">〔1〕</i> {tx(COPY.keyMarker)}
            </span>
            <span>
              <i className="mmd-key--slot">{"{1}"}</i> {tx(COPY.keySlot)}
            </span>
          </div>
          <div className="mmd-start">
            <button
              type="button"
              className="mmd-btn"
              onClick={convert}
              disabled={busy}
            >
              {tx(COPY.convert)}
            </button>
            <span className="mmd-hint">{tx(COPY.convertHint)}</span>
          </div>
        </>
      )}

      {showGrid && (
        <div className={`mmd-grid${gridIn ? " mmd-grid--in" : ""}`}>
          <div className="mmd-pane">
            <h3 className="mmd-pane__title">
              {tx(COPY.cellTitle)} <span>{tx(COPY.cellHint)}</span>
            </h3>
            <textarea
              className="mmd-textarea"
              value={cell}
              spellCheck={false}
              readOnly={checking}
              aria-label={tx(COPY.cellLabel)}
              onChange={(e) => editCell(e.target.value)}
            />
            <div className="mmd-presets">
              <span className="mmd-presets__k">{tx(COPY.try)}</span>
              {Object.keys(PRESETS).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`mmd-mini${preset === key ? " mmd-mini--on" : ""}`}
                  onClick={() => choosePreset(key)}
                  disabled={busy}
                  aria-pressed={preset === key}
                >
                  {tx(COPY.presets[key])}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="mmd-btn mmd-merge"
              onClick={merge}
              disabled={busy || !cell.trim()}
            >
              {tx(COPY.merge)}
            </button>
          </div>

          <div className="mmd-pane">
            <h3 className="mmd-pane__title">{tx(COPY.checkTitle)}</h3>
            <ul className="mmd-checks" aria-live="polite">
              {checks.length === 0 && (
                <li className="mmd-checks__wait">{tx(COPY.checkWait)}</li>
              )}
              {checks.map((c) => {
                const label = checkLabel(c, zh);
                return (
                  <li key={c.key}>
                    <span
                      className={`mmd-ic mmd-ic--${c.status}`}
                      aria-hidden="true"
                    >
                      {c.status === "ok" ? "✓" : c.status === "no" ? "✕" : ""}
                    </span>
                    <span>
                      {label.marker && (
                        <span className="mmd-mk">{label.marker}</span>
                      )}
                      {label.text}
                    </span>
                    {c.status === "no" && (
                      <span className="mmd-det">{checkDetail(c, zh)}</span>
                    )}
                  </li>
                );
              })}
            </ul>
            <div aria-live="polite">
              {result && (
                <div className="mmd-result">
                  <div className="mmd-result__bar">
                    <span>{tx(COPY.storefront)}</span>
                    <span
                      className={`mmd-badge ${result.ok ? "mmd-badge--ok" : "mmd-badge--warn"}`}
                    >
                      {tx(result.ok ? COPY.live : COPY.kept)}
                    </span>
                  </div>
                  <div className="mmd-store">
                    <Storefront toks={result.ok ? result.toks : SOURCE} />
                  </div>
                  {failed && (
                    <div className="mmd-report">
                      report.csv · row 214 ·{" "}
                      {checkLabel(failed, zh).marker ?? ""}
                      {checkLabel(failed, zh).text}: {checkDetail(failed, zh)}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
