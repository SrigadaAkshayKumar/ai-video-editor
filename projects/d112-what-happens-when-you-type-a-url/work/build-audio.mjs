import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = [];
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
let chips = 0;
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "reveal", "title");
  else if (o.type === "chapter_open") add(o.start, "whoosh", `section: ${o.text}`);
  else if (o.type === "big_statement") add(o.start, "sub_drop", o.type);
  else if (["flow_diagram", "comparison", "data_table", "checklist", "stat_trio", "number_roll", "term_card", "matrix_grid"].includes(o.type)) add(o.start, E.length % 6 === 5 ? "sub_drop" : "reveal", o.type);
  else if (["keyword_chip", "side_note", "quote_pull"].includes(o.type) && chips++ % 6 === 0) add(o.start, "click", o.type);
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 7) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", JSON.stringify(out.reduce((a, e) => (a[e.sfx] = (a[e.sfx] || 0) + 1, a), {})));
