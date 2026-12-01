import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// liquid: airy swooshes into chapters, pops on chips, soft reveal on lists/stats
const E = [];
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
let c = 0;
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title");
  else if (o.type === "chapter_open") { add(o.start - 0.3, "whoosh", `swoosh: ${o.text}`); }
  else if (["flow_diagram", "number_roll", "stat_trio"].includes(o.type)) add(o.start, "sub_drop", o.type);
  else if (o.type === "checklist") add(o.start, "reveal", "checklist");
  else if (o.type === "keyword_chip" && c++ % 3 === 0) add(o.start, "pop", "chip pop");
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 0.9) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx");
