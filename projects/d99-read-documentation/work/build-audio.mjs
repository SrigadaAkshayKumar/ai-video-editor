import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// terminal look: crisp digital ticks (click) on chips, sub_drop into clusters, ding on checklist ticks, soft typing on number rolls.
const chaps = P.overlays.filter((o) => o.type === "chapter_open").map((o) => [o.start - 0.1, o.start + o.duration + 0.1]);
const inChap = (t) => chaps.some(([a, b]) => t >= a && t <= b);
const E = []; const add = (t, sfx, reason) => { t = +Math.max(0, t).toFixed(2); if (!inChap(t)) E.push({ time: t, sfx, gain: 1, reason }); };
const clustered = ["flow_diagram", "checklist", "comparison", "data_table", "step_progress", "number_roll"];
let chips = 0, cl = 0, prev = "";
for (const o of P.overlays) {
  const why = `${o.type}: ${o.text || ""}`;
  if (o.type === "title_slide") add(o.start + 0.05, "impact", why);
  else if (clustered.includes(o.type)) { if (cl++ % 2 === 0) add(o.start - 0.45, "sub_drop", why + " dock-in"); if (o.type === "checklist") add(o.start + 1.4, "ding", why + " first tick"); }
  else if (o.type === "big_statement") add(o.start + 0.05, "impact", why);
  else if (o.type === "keyword_chip") { { const k = chips++ % 3; if (k === 0) add(o.start + 0.1, "click", why); else if (k === 2) add(o.start + 0.1, "pop", why); }; }
  prev = o.type;
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { if (out.length && e.time - out[out.length - 1].time < 0.5) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", JSON.stringify(out.reduce((a, e) => (a[e.sfx] = (a[e.sfx] || 0) + 1, a), {})));
