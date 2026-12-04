import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = []; let q = 0, c = 0;
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title hit");
  else if (o.type === "chapter_open") add(o.start - 1.2, "riser", `into chapter: ${o.text}`);
  else if (o.type === "quote_pull" || o.type === "big_statement") add(o.start + 0.1, (q++ % 2 === 0) ? "sub_drop" : "impact", `${o.type} lands`);
  else if (["checklist", "flow_diagram", "timeline", "number_roll", "comparison"].includes(o.type)) add(o.start + 0.15, ["number_roll", "comparison"].includes(o.type) ? "click" : "reveal", `${o.type} arrives`);
  else if (o.type === "keyword_chip" || o.type === "side_note") { if (c++ % 5 === 0) add(o.start + 0.05, "click", "soft click on chip"); }
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 1.5) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
const cnt = {}; out.forEach(e => cnt[e.sfx] = (cnt[e.sfx] || 0) + 1); console.log(out.length, "sfx", cnt);
