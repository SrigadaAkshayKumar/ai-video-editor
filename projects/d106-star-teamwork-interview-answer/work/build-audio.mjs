import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = [];
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title");
  else if (o.type === "chapter_open") (o.section === 3 ? add(o.start - 1.4, "riser", "build into the mistake") : add(o.start, o.section % 2 ? "impact" : "sub_drop", `structure: ${o.text}`));
  else if (["flow_diagram", "stat_trio", "bar_chart"].includes(o.type)) add(o.start, "sub_drop", o.type);
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 2) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx");
