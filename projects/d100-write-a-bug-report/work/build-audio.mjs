import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// liquid look: airy whooshes + pops. sub_drop into clusters, riser into chapters, pops on chips, ding on checklists.
const chaps = P.overlays.filter((o) => o.type === "chapter_open");
const inChap = (t) => chaps.some((o) => t >= o.start - 0.05 && t <= o.start + o.duration + 0.1);
const E = []; const add = (t, sfx, reason) => { t = +Math.max(0, t).toFixed(2); if (!inChap(t)) E.push({ time: t, sfx, gain: 1, reason }); };
for (const c of chaps) E.push({ time: +(c.start - 1.5).toFixed(2), sfx: "riser", gain: 1, reason: "riser into chapter " + c.text });
const clustered = ["flow_diagram", "checklist", "comparison", "number_roll", "matrix_grid"];
let chips = 0, cl = 0, lastWhoosh = -99;
for (const o of P.overlays) {
  const why = `${o.type}: ${o.text || ""}`;
  if (o.type === "title_slide") add(o.start + 0.05, "impact", why);
  else if (clustered.includes(o.type)) { if (cl++ % 2 === 0) add(o.start - 0.45, "sub_drop", why + " dock-in"); if (o.type === "checklist") add(o.start + 1.6, "ding", why + " first tick"); }
  else if (o.type === "big_statement") add(o.start + 0.05, "impact", why);
  else if (o.type === "keyword_chip" || o.type === "side_note") { const k = chips++ % 3; if (k === 0) add(o.start + 0.08, "pop", why); else if (k === 2 && o.start - lastWhoosh > 6) { add(o.start + 0.05, "whoosh", why); lastWhoosh = o.start; } }
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { if (out.length && e.time - out[out.length - 1].time < 0.5) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", JSON.stringify(out.reduce((a, e) => (a[e.sfx] = (a[e.sfx] || 0) + 1, a), {})));
