import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
const E = []; let c = 0, q = 0;
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
for (const o of P.overlays) {
  if (o.type === "title_slide") add(o.start, "impact", "title hit");
  else if (o.type === "chapter_open") add(o.start, "whoosh", `airy swoosh into ${o.text}`);
  else if (o.type === "keyword_chip") { if (c++ % 3 === 0) add(o.start + 0.05, "pop", "chip pops in"); }
  else if (o.type === "big_statement") add(o.start + 0.1, "sub_drop", "statement lands");
  else if (o.type === "quote_pull") add(o.start + 0.1, (q++ % 2) ? "reveal" : "sub_drop", "quote lands");
  else if (["timeline", "stat_trio", "flow_diagram"].includes(o.type)) add(o.start - 0.5, "riser", `${o.type} builds`);
  else if (o.type === "side_note") add(o.start + 0.05, "reveal", "note appears");
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { const p = out.at(-1); if (p && e.time - p.time < 1.5) continue; out.push(e); }
const n = (k) => out.filter((e) => e.sfx === k).length; console.log(out.length, "sfx", ["whoosh","pop","impact","sub_drop","reveal","riser"].map((k) => k + n(k)).join(" "));
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
