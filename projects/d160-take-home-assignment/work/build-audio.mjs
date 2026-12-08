import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// terminal look: crisp digital ticks (click/reveal) and soft clicks; sub-band only on structure (title, chapters).
const E = []; const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
let chips = 0, big = 0, cl = 0;
for (const o of P.overlays) {
  const why = `${o.type}: ${o.text || o.to || ""}`;
  if (o.type === "title_slide") add(o.start + 0.05, "impact", why);
  else if (o.type === "chapter_open") add(o.start + 0.05, "sub_drop", why);
  else if (o.type === "big_statement") { if (big++ % 2 === 0) add(o.start + 0.05, "reveal", why); else add(o.start + 0.05, "click", why); }
  else if (o.type === "word_swap") add(o.start + 2.4, "reveal", why);
  else if (["checklist", "stat_trio", "flow_diagram", "step_progress"].includes(o.type)) { if (cl++ % 2 === 0) add(o.start + 0.05, "typing", why); else add(o.start + 0.05, "reveal", why); }
  else if (o.type === "keyword_chip" || o.type === "side_note") { if (chips++ % 2 === 0) add(o.start + 0.1, "click", why); }
  else if (o.type === "quote_pull" || o.type === "sample_answer") add(o.start + 0.05, "reveal", why);
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { if (out.length && e.time - out[out.length - 1].time < 0.5) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", JSON.stringify(out.reduce((a, e) => (a[e.sfx] = (a[e.sfx] || 0) + 1, a), {})));
