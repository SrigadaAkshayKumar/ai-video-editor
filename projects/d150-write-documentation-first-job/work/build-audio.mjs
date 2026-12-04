import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = []; let q = 0, c = 0;
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
// liquid look: airy swooshes on arrivals, pops on chips/notes, sub-band hits on structure
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title hit");
  else if (o.type === "chapter_open") add(o.start - 0.3, "whoosh", `into ${o.text}`);
  else if (o.type === "keyword_chip" || o.type === "side_note") { if (c++ % 2 === 0) add(o.start + 0.05, "pop", `${o.type} pops`); }
  else if (o.type === "quote_pull" || o.type === "big_statement") add(o.start + 0.1, (q++ % 2) ? "sub_drop" : "whoosh", `${o.type} lands`);
  else add(o.start + 0.2, "reveal", `${o.type} builds`);
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 1.6) continue; out.push(e); }
const cnt = {}; out.forEach((e) => cnt[e.sfx] = (cnt[e.sfx] || 0) + 1); console.log(cnt);
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx");
