import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// liquid look: airy swooshes (whoosh) on takeovers, pops on every other chip, soft reveals on docks/corners, sub_drop on chapters.
const E = []; const add = (t, sfx, gain, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain, reason });
let chips = 0;
for (const o of P.overlays) {
  const why = `${o.type}: ${o.text || ""}`;
  if (o.type === "title_slide") add(o.start, "impact", 3, why);
  else if (o.type === "chapter_open") add(o.start, "sub_drop", 3, why);
  else if (["big_statement", "quote_pull"].includes(o.type)) { if (o.start < 230) add(o.start + 0.05, "whoosh", 3, why); }
  else if (o.type === "keyword_chip") { if (chips++ % 3 === 0) add(o.start + 0.1, "pop", 3, why); }
  else if (o.type === "side_note") add(o.start + 0.1, "whoosh", 3, why);
  else add(o.start + 0.1, "reveal", 3, why);
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { if (out.length && e.time - out[out.length - 1].time < 0.5) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", JSON.stringify(out.reduce((a, e) => (a[e.sfx] = (a[e.sfx] || 0) + 1, a), {})));
