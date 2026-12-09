import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// newsroom look: whoosh + impact hit on every section change, reveal on key cards, pop on every 3rd chip.
const E = []; const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
let chips = 0, cl = 0;
for (const o of P.overlays) {
  const why = `${o.type}: ${o.text || ""}`;
  if (o.type === "title_slide") add(o.start + 0.05, "impact", why);
  else if (o.type === "chapter_open") { add(o.start - 0.25, "whoosh", why); add(o.start + 0.1, "impact", why); }
  else if (o.type === "big_statement") add(o.start + 0.05, "riser", why);
  else if (["checklist", "stat_trio", "step_progress", "comparison", "flow_diagram", "timeline", "quote_pull"].includes(o.type)) { { const k = cl++; if (k % 2 === 0) add(o.start + 0.05, k % 4 === 0 ? "reveal" : "click", why); } }
  else if (o.type === "keyword_chip") { if (chips++ % 3 === 0) add(o.start + 0.1, "pop", why); }
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const l = out[out.length - 1]; if (l && e.time - l.time < 0.1) { out.push(e); continue; } if (l && e.time - l.time < 1.5 && e.sfx !== "impact") continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", JSON.stringify(out.reduce((a, e) => (a[e.sfx] = (a[e.sfx] || 0) + 1, a), {})));
