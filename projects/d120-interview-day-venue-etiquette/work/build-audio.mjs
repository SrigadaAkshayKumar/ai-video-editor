import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = [];
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
const map = { checklist: "typing", timeline: "reveal", flow_diagram: "click", comparison: "click", number_roll: "clock_tick", quote_pull: "reveal", bullet_list: "click", step_progress: "click" };
let chip = 0;
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title hit");
  else if (o.type === "chapter_open") { add(o.start, "whoosh", `chapter: ${o.text}`); add(o.start + 0.35, "impact", "section hit"); }
  else if (map[o.type]) add(o.start + 0.1, map[o.type], `${o.type} arrives`);
  else if (o.type === "keyword_chip" && chip++ % 7 === 0) add(o.start + 0.1, "click", "soft chip tick");
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 0.3) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", JSON.stringify(out.reduce((a, e) => (a[e.sfx] = (a[e.sfx] || 0) + 1, a), {})));
