// Code excerpts shown on the Shopify Translation case study.
// Taken from the demo's index.html, with the bilingual messages
// reduced to English. Shared by the English and Chinese copy.

export const CHECK_MARKERS_CODE = `const MARK_RE = /〔(\\/?)(\\d+)〕/g;

// Returns an error message, or null when the translation is safe to merge.
function checkMarkers(src, tr) {
  const marks = (s) => [...s.matchAll(MARK_RE)].map((m) => m[0]);
  if (!sameList(marks(src).sort(), marks(tr).sort()))
    return "Format markers do not match";

  const pos = new Map();
  for (const m of tr.matchAll(MARK_RE)) pos.set(m[0], m.index);
  for (const [k, v] of pos)
    if (k.startsWith("〔/") && pos.get("〔" + k.slice(2)) > v)
      return \`Format marker order is wrong (\${k} comes before its opening marker)\`;

  const nums = (s) => (s.match(/\\{\\d+\\}/g) || []).sort();
  if (!sameList(nums(src), nums(tr))) return "Number codes do not match";
  return null;
}`;

export const DEFLATE_CODE = `// ZIP entries use raw deflate, so the browser's own streams can read and write them.
async function pipeBytes(bytes, stream) {
  const s = new Blob([bytes]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(s).arrayBuffer());
}
const inflateRaw = (b) => pipeBytes(b, new DecompressionStream("deflate-raw"));
const deflateRaw = (b) => pipeBytes(b, new CompressionStream("deflate-raw"));`;
