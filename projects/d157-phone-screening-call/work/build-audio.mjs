import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = []; let q = 0;
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title hit");
  else if (o.type === "chapter_open" && o.start > 25) add(o.start - 1.4, "riser", `into chapter: ${o.text}`);
  else if (o.type === "quote_pull" || o.type === "big_statement") add(o.start + 0.1, (q++ % 2 === 0 && o.type === "quote_pull") ? "sub_drop" : "impact", `${o.type} lands`);
  else if (o.type === "timeline") add(o.start - 0.8, "riser", "timeline builds");
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 1.5) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx");
