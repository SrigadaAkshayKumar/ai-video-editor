import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// terminal look: crisp digital ticks / soft clicks on data graphics; sub cue on chapters/title only.
const E = []; const add = (t, sfx, reason) => { t = +Math.max(0, t).toFixed(2); E.push({ time: t, sfx, gain: 1, reason }); };
for (const o of P.overlays) {
  const why = `${o.type}: ${o.text || ""}`;
  if (o.type === "title_slide") add(o.start + 0.05, "impact", why);
  else if (o.type === "chapter_open") add(o.start - 0.05, "sub_drop", why);
  else if (["data_table"].includes(o.type)) add(o.start + 0.05, "typing", why);
  else if (["flow_diagram", "fact_band"].includes(o.type)) add(o.start + 0.05, "reveal", why);
  else if (["number_roll", "matrix_grid"].includes(o.type)) add(o.start + 0.05, "typing", why);
  else if (o.type === "checklist") add(o.start + 0.05, "click", why);
  else if (["comparison", "quote_pull"].includes(o.type)) add(o.start + 0.05, "click", why);
  else if (o.type === "big_statement") add(o.start + 0.05, "sub_drop", why);
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { if (out.length && e.time - out[out.length - 1].time < 0.5) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx");
