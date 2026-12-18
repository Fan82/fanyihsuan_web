// Pure logic for the Marker Merge demo on the Shopify Translation case study.
// No DOM, no React: parse a worksheet cell into tokens, then check it the way
// the real tool does before any HTML goes back into the store.

// Source row (a made-up product). 〔1〕 = <strong>, 〔2〕 = <a>, {1} = "12".
export const SOURCE = [
  { t: "text", v: "Hand-picked " },
  { t: "open", id: 1 },
  { t: "text", v: "high-mountain oolong" },
  { t: "close", id: 1 },
  { t: "text", v: ", scented with " },
  { t: "open", id: 2 },
  { t: "text", v: "osmanthus flowers" },
  { t: "close", id: 2 },
  { t: "text", v: ". Box of " },
  { t: "num", id: 1 },
  { t: "text", v: " tea bags." },
];

export const TAGS = {
  1: ["<strong>", "</strong>"],
  2: ['<a href="/collections/osmanthus">', "</a>"],
};
export const NUMS = { 1: "12" };

export const PRESETS = {
  valid: "以〔2〕桂花〔/2〕薰香的手採〔1〕高山烏龍〔/1〕，每盒 {1} 包。",
  drop: "以〔2〕桂花薰香的手採〔1〕高山烏龍〔/1〕，每盒 {1} 包。",
  num: "以〔2〕桂花〔/2〕薰香的手採〔1〕高山烏龍〔/1〕，每盒十二包。",
  cross: "以〔2〕桂花〔1〕薰香〔/2〕的高山烏龍〔/1〕，每盒 {1} 包。",
};

export function parse(cell) {
  return cell
    .split(/(〔\/?\d+〕|\{\d+\})/)
    .filter(Boolean)
    .map((v) => {
      let m = v.match(/^〔(\/?)(\d+)〕$/);
      if (m) return { t: m[1] ? "close" : "open", id: +m[2] };
      m = v.match(/^\{(\d+)\}$/);
      return m ? { t: "num", id: +m[1] } : { t: "text", v };
    });
}

// What the translator sees for a token, and what goes back into the store.
export const markerText = (tok) =>
  tok.t === "open"
    ? `〔${tok.id}〕`
    : tok.t === "close"
      ? `〔/${tok.id}〕`
      : `{${tok.id}}`;
export const rawText = (tok) =>
  tok.t === "open"
    ? TAGS[tok.id]?.[0]
    : tok.t === "close"
      ? TAGS[tok.id]?.[1]
      : NUMS[tok.id];

// Each check: { key, ok, code, detail, idx }. `code` names the failure so the
// page can localize it; `detail` is the English message; `idx` points at the
// tokens involved.
export function validate(toks, pairs = [1, 2], nums = [1]) {
  const idx = (p) => toks.map((t, i) => (p(t) ? i : -1)).filter((i) => i >= 0);
  const checks = [];
  let pairsOk = true;

  for (const id of pairs) {
    const o = idx((t) => t.t === "open" && t.id === id);
    const c = idx((t) => t.t === "close" && t.id === id);
    let code = "";
    let detail = "";
    if (!o.length) [code, detail] = ["missingOpen", `〔${id}〕 missing`];
    else if (!c.length) [code, detail] = ["missingClose", `〔/${id}〕 missing`];
    else if (o.length > 1 || c.length > 1)
      [code, detail] = ["twice", "used twice"];
    else if (o[0] > c[0]) [code, detail] = ["order", "closes before it opens"];
    if (code) pairsOk = false;
    checks.push({
      key: `pair-${id}`,
      id,
      ok: !code,
      code,
      detail,
      idx: [...o, ...c],
    });
  }

  const stack = [];
  const cross = [];
  toks.forEach((t, i) => {
    if (t.t === "open") stack.push({ id: t.id, i });
    if (t.t === "close") {
      const k = stack.map((s) => s.id).lastIndexOf(t.id);
      if (k < 0) return;
      if (k !== stack.length - 1) cross.push(i, stack[stack.length - 1].i);
      stack.splice(k, 1);
    }
  });
  // A broken pair is already reported above; don't flag it twice.
  const nestOk = !pairsOk || !cross.length;
  checks.push({
    key: "nest",
    ok: nestOk,
    code: nestOk ? "" : "overlap",
    detail: nestOk ? "" : "tags would overlap",
    idx: nestOk ? [] : cross,
  });

  for (const id of nums) {
    const n = idx((t) => t.t === "num" && t.id === id);
    const ok = n.length === 1;
    checks.push({
      key: `num-${id}`,
      id,
      ok,
      code: ok ? "" : n.length ? "twice" : "typedOut",
      detail: ok ? "" : n.length ? "used twice" : "slot typed out",
      idx: n,
    });
  }

  const unk = idx(
    (t) =>
      t.t !== "text" &&
      !(t.t === "num" ? nums.includes(t.id) : pairs.includes(t.id)),
  );
  checks.push({
    key: "unknown",
    ok: !unk.length,
    code: unk.length ? "unknown" : "",
    detail: unk.length ? "not in source" : "",
    idx: unk,
  });

  const bad = new Set(checks.filter((c) => !c.ok).flatMap((c) => c.idx));
  return { checks, bad, ok: checks.every((c) => c.ok) };
}
