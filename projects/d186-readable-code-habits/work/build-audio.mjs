import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// terminal look: crisp digital ticks (click/typing/clock_tick) and soft clicks; sub_drop only on chapter structure.
const E = []; const add = (t, sfx, reason) => { t = +Math.max(0, t).toFixed(2); E.push({ time: t, sfx, gain: 1, reason }); };
let chips = 0, cl = 0;
for (const o of P.overlays) {
  const why = `${o.type}: ${o.text || ""}`;
  if (o.type === "title_slide") add(o.start + 0.05, "impact", why);
  else if (o.type === "chapter_open") { add(o.start - 0.05, "sub_drop", why); add(o.start + 0.5, "clock_tick", why + " tick"); }
  else if (o.type === "data_table") { (o.rows || []).forEach((r, i) => { if (i % 2 === 0) add(o.start + r.at, "typing", why + " row"); }); }
  else if (["flow_diagram", "step_progress", "timeline"].includes(o.type)) add(o.start + 0.1, "reveal", why);
  else if (o.type === "checklist") { add(o.start + 0.1, "click", why); add(o.start + 1.6, "ding", why + " ticks"); }
  else if (["number_roll", "comparison", "big_statement", "quote_pull"].includes(o.type)) { if (cl++ % 2 === 0) add(o.start + 0.05, "clock_tick", why); }
  else if (o.type === "keyword_chip" || o.type === "side_note") { if (chips++ % 3 === 0) add(o.start + 0.08, "click", why); }
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { if (out.length && e.time - out[out.length - 1].time < 0.5) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", JSON.stringify(out.reduce((a, e) => (a[e.sfx] = (a[e.sfx] || 0) + 1, a), {})));
