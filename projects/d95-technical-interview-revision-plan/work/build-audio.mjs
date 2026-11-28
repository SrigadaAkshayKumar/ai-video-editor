import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// story look: low sub-band SFX on structure only (chapters, quote pulls, the plan timeline, the title).
const E = []; const add = (t, sfx, gain, reason) => E.push({ time: +t.toFixed(2), sfx, gain, reason });
let first = true;
for (const o of P.overlays) {
  const why = `${o.type}: ${o.text || ""}`;
  if (o.type === "chapter_open") { if (first) first = false; else add(o.start - 0.2, "sub_drop", 3, why); }
  else if (o.type === "title_slide") add(o.start, "impact", 3, why);
  else if (o.type === "quote_pull") add(o.start + 0.1, "impact", 3, why);
  else if (o.type === "timeline" && o.items.length > 5) add(o.start - 1.2, "riser", 3, why);
  else if (o.type === "comparison") add(o.start + 0.1, "sub_drop", 3, why);
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { if (out.length && e.time - out[out.length - 1].time < 0.5) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx");
