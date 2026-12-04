import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = [];
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
const map = { checklist: "typing", flow_diagram: "reveal", comparison: "click", data_table: "typing", bullet_list: "reveal", quote_pull: "reveal", poll_prompt: "click" };
let chip = 0;
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title hit");
  else if (o.type === "chapter_open") add(o.start - 1.2, "riser", `into chapter: ${o.text}`);
  else if (o.type === "big_statement") add(o.start + 0.1, "click", "statement tick");
  else if (map[o.type]) add(o.start + 0.1, map[o.type], `${o.type} arrives`);
  else if (o.type === "keyword_chip" && chip++ % 2 === 0) add(o.start + 0.1, "click", "soft click");
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 1.4) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", JSON.stringify(out.reduce((a, e) => (a[e.sfx] = (a[e.sfx] || 0) + 1, a), {})));
