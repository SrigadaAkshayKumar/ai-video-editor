import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = [];
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
let chips = 0;
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title hit");
  else if (o.type === "chapter_open") { if (o.start > 30) add(o.start - 1.5, "riser", `riser into: ${o.text}`); }
  else if (["flow_diagram", "timeline", "comparison", "checklist", "number_roll"].includes(o.type)) add(o.start - 0.3, "sub_drop", `dock-in ${o.type}`);
  else if (o.type === "quote_pull" && o.start > 130) add(o.start, "pop", "quote");
  else if (o.type === "keyword_chip" && (chips++ % 3 === 0)) add(o.start, "pop", `chip: ${o.text}`);
}
// airy swooshes on a few b-roll entries, spaced > 6s
let last = -99;
for (const s of P.scenes) if (s.kind === "broll" && s.start > 5 && s.start - last > 30) { add(s.start - 0.15, "whoosh", "b-roll entry"); last = s.start; }
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 0.9) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx", JSON.stringify(out.reduce((a, e) => (a[e.sfx] = (a[e.sfx] || 0) + 1, a), {})));
