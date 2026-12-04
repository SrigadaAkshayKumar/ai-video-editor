import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = [];
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title hit");
  else if (o.type === "chapter_open") add(o.start - 1.2, "riser", `into ${o.text}`);
  else if (o.type === "quote_pull" || o.type === "big_statement") add(o.start + 0.1, "sub_drop", `${o.type} lands`);
  else if (o.type === "data_table") { o.rows.forEach((r) => add(o.start + r.at, "typing", "row prints")); }
  else if (o.type === "checklist" || o.type === "flow_diagram" || o.type === "matrix_grid") add(o.start + 0.2, "reveal", `${o.type} builds`);
  else if (o.type === "keyword_chip") add(o.start + 0.1, "click", "chip tick");
  else if (o.type === "comparison" || o.type === "timeline" || o.type === "bullet_list") add(o.start + 0.2, "ding", "dock arrives");
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 1.5) continue; out.push(e); }
const cnt = {}; out.forEach((e) => cnt[e.sfx] = (cnt[e.sfx] || 0) + 1); console.log(cnt);
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx");
