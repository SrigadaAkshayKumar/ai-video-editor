import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// liquid look: airy whoosh on chapters, pops on every other chip, reveal on panels, sub drops on quotes, impact on title.
const E = []; const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
let chips = 0;
for (const o of P.overlays) {
  const why = `${o.type}: ${o.text || ""}`;
  if (o.type === "title_slide") add(o.start + 0.05, "impact", why);
  else if (o.type === "chapter_open") add(o.start - 0.05, "whoosh", why);
  else if (["flow_diagram", "timeline", "comparison"].includes(o.type)) add(o.start + 0.05, "reveal", why);
  else if (o.type === "quote_pull" || o.type === "big_statement") add(o.start + 0.05, "sub_drop", why);
  else if (o.type === "keyword_chip" && chips++ % 2 === 0) add(o.start + 0.05, "pop", why);
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { if (out.length && e.time - out[out.length - 1].time < 0.5) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx");
