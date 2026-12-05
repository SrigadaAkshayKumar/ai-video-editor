import { writeFileSync } from "node:fs";
const ev = [
 [0.05,"impact","title"],[18.0,"sub_drop","chapter 1"],[26.3,"reveal","checklist"],[34.1,"reveal","comparison pass/fail"],
 [41.9,"riser","into step one"],[71.1,"reveal","Ravi vs prepared"],[79.0,"riser","into step two"],
 [85.0,"sub_drop","quote lands"],[117.0,"riser","into the trap"],[126.1,"reveal","order of questions"],
 [132.6,"sub_drop","quote lands"],[151.1,"riser","into step three"],[167.1,"reveal","timeline"],
 [180.4,"sub_drop","recap"],[191.4,"sub_drop","question to viewers"]
].map(([time,sfx,reason])=>({time,sfx,gain:1,reason}));
writeFileSync(new URL("./audio-plan.json", import.meta.url), JSON.stringify({ music_cues: [], sfx_policy: { rmsBelowDb: 3 }, sfx_events: ev }, null, 1));
