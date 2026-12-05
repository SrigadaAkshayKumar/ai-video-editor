import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = []; let rv = 0;
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title hit");
  else if (o.type === "chapter_open") { add(o.start - 0.1, "whoosh", `wipe: ${o.text}`); add(o.start + 0.25, "impact", `hit: ${o.text}`); }
  else if (["flow_diagram", "checklist", "number_roll", "timeline", "comparison", "quote_pull", "poll_prompt"].includes(o.type)) add(o.start + 0.05, rv++ % 3 === 2 ? "click" : "reveal", `${o.type} in`);
  else if (o.type === "big_statement") add(o.start + 0.1, "impact", "statement lands");
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 0.4) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx");
