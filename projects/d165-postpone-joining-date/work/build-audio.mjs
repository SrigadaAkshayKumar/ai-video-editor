import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// story look: low sub-band cues on structure only — title, chapter openings, big docked graphics, big statements.
const E = []; const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
const docks = ["flow_diagram", "checklist", "comparison", "timeline", "step_progress", "bullet_list"];
let d = 0;
for (const o of P.overlays) {
  const why = `${o.type}: ${o.text || ""}`;
  if (o.type === "title_slide") add(o.start + 0.05, "impact", why);
  else if (o.type === "chapter_open") add(o.start + 0.05, "sub_drop", why);
  else if (o.type === "big_statement") add(o.start + 0.05, "impact", why);
  else if (o.type === "timeline") add(o.start - 0.4, "riser", why + " build");
  else if (docks.includes(o.type)) { if (d++ % 2 === 0) add(o.start - 0.3, "sub_drop", why + " dock-in"); }
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { if (out.length && e.time - out[out.length - 1].time < 1.0) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", JSON.stringify(out.reduce((a, e) => (a[e.sfx] = (a[e.sfx] || 0) + 1, a), {})));
