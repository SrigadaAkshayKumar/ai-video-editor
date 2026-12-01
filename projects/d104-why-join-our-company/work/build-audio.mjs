import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// newsroom: wipe whooshes + hits on section changes, sub_drop on big graphics, reveal on checklists
const E = [];
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
let q = 0;
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title hit");
  else if (o.type === "chapter_open") { add(o.start - 0.35, "whoosh", `wipe: ${o.text}`); add(o.start + 0.1, "impact", `hit: ${o.text}`); }
  else if (["flow_diagram", "number_roll", "step_progress"].includes(o.type)) add(o.start, "sub_drop", o.type);
  else if (o.type === "checklist") add(o.start, "reveal", "checklist");
  else if (o.type === "big_statement") add(o.start, "impact", "statement");
  else if (o.type === "quote_pull" && q++ % 2 === 0) add(o.start, "sub_drop", "quote");
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 0.25 && p.sfx === e.sfx) continue; if (p && e.time - p.time < 0.9 && !(p.sfx === "whoosh" && e.sfx === "impact")) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx");
