import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = []; let q = 0;
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
// story look: low sub-band cues on structure only (title, chapters, quote pulls); no chips/clicks
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title hit");
  else if (o.type === "chapter_open") add(o.start - 1.0, "riser", `into ${o.text}`);
  else if (o.type === "quote_pull" || o.type === "big_statement") add(o.start + 0.1, (q++ % 2) ? "impact" : "sub_drop", `${o.type} lands`);
  else if (o.type === "timeline" || o.type === "flow_diagram" || o.type === "checklist") add(o.start + 0.2, "reveal", `${o.type} builds`);
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 2) continue; out.push(e); }
const cnt = {}; out.forEach((e) => cnt[e.sfx] = (cnt[e.sfx] || 0) + 1); console.log(cnt);
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx");
