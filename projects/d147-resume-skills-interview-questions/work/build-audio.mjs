import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = []; let q = 0, w = 0;
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title hit");
  else if (o.type === "chapter_open") add(o.start - 1.4, "riser", `into chapter: ${o.text}`);
  else if (o.type === "keyword_chip") { if (q++ % 2 === 0) add(o.start + 0.1, "pop", "chip pops"); }
  else if (["quote_pull", "big_statement"].includes(o.type)) add(o.start + 0.1, "sub_drop", `${o.type} lands`);
  else if (["timeline", "comparison", "checklist", "flow_diagram", "number_roll"].includes(o.type)) add(o.start - 0.4, (w++ % 2 ? "whoosh" : "sub_drop"), `${o.type} swooshes in`);
}
for (const s of P.scenes) if (s.kind === "broll" && s.start > 3) { if (w++ % 3 === 0) add(s.start, "whoosh", "b-roll cut"); }
E.sort((a, b) => a.time - b.time);
const out = [];
for (const e of E) {
  if (e.sfx === "riser" && e.time < 0) continue;
  const same = [...out].reverse().find(x => x.sfx === e.sfx);
  if (out.length && e.time - out.at(-1).time < 1.0) continue;
  if (same && e.sfx !== "riser" && e.time - same.time < 4) continue;
  // no SFX inside a chapter_open window except its riser
  if (e.sfx !== "riser" && P.overlays.some(o => o.type === "chapter_open" && e.time > o.start && e.time < o.start + o.duration)) continue;
  out.push(e);
}
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
const c = {}; out.forEach(e => c[e.sfx] = (c[e.sfx] || 0) + 1); console.log(out.length, "sfx", c);
