import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = []; const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
let n = 0;
for (const o of P.overlays) {
  const why = `${o.type}: ${o.text || ""}`;
  if (o.type === "title_slide") add(o.start + 0.05, "impact", why);
  else if (o.type === "chapter_open") add(o.start - 0.05, "sub_drop", why);
  else if (o.type === "data_table") { add(o.start + 0.1, "reveal", why); for (const r of o.rows) add(o.start + r.at, "click", "row printed"); }
  else if (["checklist", "flow_diagram", "fact_band", "term_card", "bullet_list", "comparison"].includes(o.type)) add(o.start + 0.05, n++ % 2 ? "typing" : "reveal", why);
  else if (o.type === "quote_pull" || o.type === "big_statement") add(o.start + 0.05, "sub_drop", why);
  else if (o.type === "number_roll") add(o.start + 0.05, "click", why);
  else if (o.type === "keyword_chip") add(o.start + 0.05, "click", why);
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { if (out.length && e.time - out[out.length - 1].time < 0.5) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
const c = {}; out.forEach((e) => c[e.sfx] = (c[e.sfx] || 0) + 1); console.log(out.length, c);
