import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = []; let rv = 0;
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title hit");
  else if (o.type === "chapter_open" && o.start > 25) add(o.start, "sub_drop", `chapter: ${o.text}`);
  else if (["flow_diagram", "checklist", "stat_trio", "number_roll", "timeline", "comparison", "bullet_list", "poll_prompt"].includes(o.type)) { if (rv++ % 3 !== 2) add(o.start + 0.05, "reveal", `${o.type} plots in`); else add(o.start + 0.05, "click", `${o.type} tick`); }
  else if (o.type === "big_statement") add(o.start + 0.1, "impact", "statement lands");
  else if (o.type === "keyword_chip" && o.start > 100 && Math.round(o.start) % 2 === 0) add(o.start + 0.05, "click", "chip tick");
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 1.5) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", out.map(e=>e.sfx).join(","));
