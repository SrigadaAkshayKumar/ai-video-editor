import { readFileSync, writeFileSync } from "node:fs";
const PL = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = [];
const add = (t, sfx, reason, gain = 1) => E.push({ time: +t.toFixed(2), sfx, gain, reason });
for (const o of PL.overlays) {
  if (o.type === "title_slide") add(o.start, "reveal", "title");
  else if (o.type === "chapter_open") add(o.start, "sub_drop", `chapter: ${o.text}`);
  else if (o.type === "quote_pull") add(o.start + 0.1, "impact", "quote lands");
  else if (["timeline", "flow_diagram", "number_roll"].includes(o.type)) add(o.start - 0.4, "riser", `${o.type} structure`, 0.9);
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 2.5) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx");
