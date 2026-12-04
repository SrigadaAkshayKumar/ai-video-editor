import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = []; let c = 0;
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title hit");
  else if (o.type === "chapter_open" && o.start > 25) add(o.start - (c++ % 2 ? 0 : 1.4), c % 2 ? "riser" : "impact", `into chapter: ${o.text}`);
  else if (o.type === "quote_pull") add(o.start + 0.1, "sub_drop", "quote lands");
  else if (o.type === "number_roll") add(o.start, "reveal", "number lands");
  else if (o.type === "data_table") add(o.start + 1.0, "typing", "notes typed");
  else if (o.type === "comparison") add(o.start + 0.2, "reveal", "comparison");
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 1.8) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx");
