import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync(new URL("./visual-plan.json", import.meta.url), "utf8"));
// story look: low sub-band cues on structure only (title, chapters, docks/corners, takeovers); no clicks/pops/ticks
const E = [];
const add = (t, sfx, reason) => E.push({ time: +Math.max(0, t).toFixed(2), sfx, gain: 1, reason });
const structure = { title_slide: "impact", chapter_open: "riser", timeline: "sub_drop", checklist: "sub_drop", comparison: "sub_drop", bullet_list: "sub_drop", number_roll: "sub_drop", quote_pull: "sub_drop", big_statement: "impact" };
let q = 0;
for (const o of P.overlays) {
  const s = structure[o.type]; if (!s) continue;
  if (o.type === "quote_pull" && q++ % 2) continue;
  add(o.start - (o.type === "title_slide" ? 0 : o.type === "chapter_open" ? 1.2 : 0.1), s, `${o.type}: ${o.text || ""}`);
}
E.sort((a, b) => a.time - b.time);
const out = []; for (const e of E) { if (out.length && e.time - out[out.length - 1].time < 1.5) continue; out.push(e); }
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: out }, null, 1));
console.log(out.length, "sfx");
