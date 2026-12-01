import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// newsroom look: wipe whoosh into each section + hit on it; sub_drop under docked data, ticks on chips, impact on big statements.
const E = [];
const chaps = P.overlays.filter((o) => o.type === "chapter_open");
const inChap = (t) => chaps.some((o) => t >= o.start - 0.5 && t <= o.start + 0.25);
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
for (const c of chaps) { add(c.start - 0.35, "whoosh", "wipe into " + c.text); add(c.start + 0.05, "impact", "hit on " + c.text); }
const docked = ["flow_diagram", "checklist", "comparison", "bar_chart", "timeline", "matrix_grid"];
let chips = 0, d = 0;
for (const o of P.overlays) {
  const why = `${o.type}: ${o.text || ""}`;
  if (o.type === "title_slide") add(o.start + 0.05, "impact", why);
  else if (o.type === "big_statement") { if (!inChap(o.start)) add(o.start + 0.05, "impact", why); }
  else if (docked.includes(o.type)) { if (d++ % 2 === 0 && !inChap(o.start - 0.4)) add(o.start - 0.4, "sub_drop", why); if (o.type === "checklist") add(o.start + 1.6, "ding", why + " first tick"); }
  else if (o.type === "keyword_chip" || o.type === "side_note") { if (chips++ % 2 === 0 && !inChap(o.start)) add(o.start + 0.08, "pop", why); }
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { if (out.length && e.time - out[out.length - 1].time < 0.45 && !(e.sfx === "impact" && out[out.length-1].sfx === "whoosh")) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", JSON.stringify(out.reduce((a, e) => (a[e.sfx] = (a[e.sfx] || 0) + 1, a), {})));
