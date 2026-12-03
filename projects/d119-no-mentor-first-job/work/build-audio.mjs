import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = [];
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start + 0.05, "impact", "title hit");
  else if (o.type === "chapter_open" && o.start > 30) add(o.start - 1.5, "riser", `into chapter: ${o.text}`);
  else if (["flow_diagram", "number_roll", "timeline", "checklist", "comparison", "step_progress"].includes(o.type)) add(o.start - 0.4, "sub_drop", `${o.type} reframes`);
  else if (o.type === "quote_pull") add(o.start + 0.1, "sub_drop", "quote arrives");
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 1.2) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", JSON.stringify(out.reduce((a, e) => (a[e.sfx] = (a[e.sfx] || 0) + 1, a), {})));
