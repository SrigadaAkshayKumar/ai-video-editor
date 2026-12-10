import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// liquid look: airy swooshes + pops. Sub-band on structure, rationed vocal-band accents.
const E = []; const add = (t, sfx, reason) => { t = +Math.max(0, t).toFixed(2); E.push({ time: t, sfx, gain: 1, reason }); };
let lastWhoosh = -99, nCh = 0;
for (const o of P.overlays) {
  const why = `${o.type}: ${o.text || ""}`;
  if (o.type === "title_slide") add(o.start + 0.05, "impact", why);
  else if (o.type === "chapter_open") add(o.start - 0.05, "sub_drop", why);
  else if (o.type === "keyword_chip") add(o.start + 0.05, "pop", why);
  else if (o.type === "quote_pull" || o.type === "big_statement") add(o.start + 0.05, "sub_drop", why);
  else if (["flow_diagram", "timeline", "comparison", "fact_band"].includes(o.type)) { if (o.start - lastWhoosh > 6) { add(o.start - 0.05, "whoosh", why); lastWhoosh = o.start; } else add(o.start + 0.05, "reveal", why); }
  else if (o.type === "checklist") add(o.start + 0.05, "ding", why);
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const prev = out[out.length - 1]; if (prev && e.time - prev.time < 0.5) continue; if (out.some((x) => x.sfx === e.sfx && e.time - x.time < 4)) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", JSON.stringify(out.reduce((a, e) => (a[e.sfx] = (a[e.sfx] || 0) + 1, a), {})));
