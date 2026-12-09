import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// terminal look: crisp digital ticks and soft clicks; sub-band cues only on structure (title, chapters).
const E = []; const add = (t, sfx, reason) => { t = +Math.max(0, t).toFixed(2); E.push({ time: t, sfx, gain: 1, reason }); };
const clustered = ["flow_diagram", "checklist", "timeline", "step_progress", "number_roll", "bullet_list", "comparison"];
let chips = 0, cl = 0;
for (const o of P.overlays) {
  const why = `${o.type}: ${o.text || ""}`;
  if (o.type === "title_slide") add(o.start + 0.05, "impact", why);
  else if (o.type === "chapter_open") { add(o.start - 0.05, "sub_drop", why); if (o.section % 2 === 0) add(o.start + 0.45, "click", why + " tick"); }
  else if (o.type === "data_table") { add(o.start + 0.1, "reveal", why); add(o.start + 0.6, "typing", why + " rows print"); }
  else if (clustered.includes(o.type)) { add(o.start + 0.05, cl++ % 2 === 0 ? "reveal" : "pop", why); if (o.type === "checklist" && cl % 2) add(o.start + 1.6, "ding", why + " first tick"); }
  else if (o.type === "big_statement") add(o.start + 0.05, "reveal", why);
  else if (o.type === "quote_pull") add(o.start + 0.05, "reveal", why);
  else if (o.type === "keyword_chip" || o.type === "side_note") { { const k = chips++ % 3; if (k === 0) add(o.start + 0.08, "click", why); else if (k === 1) add(o.start + 0.08, "pop", why); } }
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { if (out.length && e.time - out[out.length - 1].time < 0.5) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", JSON.stringify(out.reduce((a, e) => (a[e.sfx] = (a[e.sfx] || 0) + 1, a), {})));
