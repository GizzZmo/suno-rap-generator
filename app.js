const STYLE_TEMPLATES = {
  boom_bap: "90s boom bap hip-hop, raw and introspective, hard-hitting drum breaks, warm vinyl crackle, jazz piano or horn samples with sophisticated harmonic movement following the circle of fifths, deep upright or electric bass with descending fifths motion, confident male rap vocal with precise flow and grit, mid-tempo pocket, classic boom-bap mix with punchy low end -muddy -modern trap hi-hats -autotune",
  trap: "modern trap rap, dark and aggressive, heavy 808 bass with sliding notes, rapid hi-hat rolls, sparse dark synth stabs with tritone tension, hard-hitting male rap vocal with auto-tune optional but clear delivery, high energy, club-ready mix with wide stereo -organic samples -jazz -slow",
  g_funk: "90s West Coast G-Funk, laid-back yet menacing, funky synth basslines, whining high-pitched synth leads, smooth drum machine grooves, smooth male rap vocal with West Coast cadence, mid-tempo bounce, warm analog production with slight reverb -hard drums -trap -fast hi-hats",
  old_school: "80s old school hip-hop, energetic and party-oriented, drum machine beats, simple synth bass, turntable scratches, clear male rap vocal with rhythmic delivery, upbeat tempo, raw early hip-hop production -modern effects -heavy bass -autotune",
  jazz_rap: "jazz-influenced boom bap / conscious rap, sophisticated and thoughtful, live or sampled jazz instrumentation with rich circle-of-fifths progressions and descending fifths basslines, subtle tritone color for emotional depth, articulate male rap vocal with measured flow, mid-tempo, warm organic mix -trap -808 -autotune -overproduced",
  hardcore: "hardcore gangsta rap, intense and raw, heavy drum hits, dark piano or guitar riffs with ominous tritone intervals, aggressive male rap vocal with sharp delivery, driving mid-to-fast tempo, gritty mix -smooth -jazz -party",
  default: "classic hip-hop / rap, strong rhythmic flow, punchy drums, deep bass, sample-based or synth production, confident male rap vocal, mid-tempo pocket, clear and punchy mix -muddy -generic pop -over-autotuned"
};

function detectStyle(lyrics) {
  const text = lyrics.toLowerCase();
  const scores = {};
  const add = (key, n) => scores[key] = (scores[key] || 0) + n;

  if (["boom bap", "breakbeat", "scratch", "dj", "vinyl", "old school"].some(w => text.includes(w))) add("boom_bap", 3);
  if (["trap", "808", "drip", "racks", "slatt", "opps", "drill"].some(w => text.includes(w))) add("trap", 3);
  if (["g-funk", "west coast", "lowrider", "gang", "compton", "chronic"].some(w => text.includes(w))) add("g_funk", 3);
  if (["jazz", "conscious", "knowledge", "society", "struggle", "real talk"].some(w => text.includes(w))) add("jazz_rap", 3);
  if (["gun", "shoot", "kill", "blood", "gangsta", "street", "block", "hood"].some(w => text.includes(w))) add("hardcore", 2);
  if (["party", "dance", "old school", "hip hop", "fresh"].some(w => text.includes(w))) add("old_school", 2);

  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  return best ? best[0] : "default";
}

function structureLyrics(raw) {
  const rawLines = raw.trim().split(/\r?\n/).map(l => l.trimEnd());
  if (!rawLines.some(l => l.trim())) return "[Verse 1]\n(paste lyrics here)";

  if (rawLines.some(l => l.trim().startsWith("[") && l.includes("]"))) {
    return rawLines.filter(l => l.trim()).join("\n");
  }

  const sectionPattern = /^(verse\s*\d*|v\d+|pre[- ]?chorus|prechorus|hook|chorus|refrain|bridge|outro|intro)[:\s]?/i;

  const blocks = [];
  let current = [];
  for (const ln of rawLines) {
    if (!ln.trim()) {
      if (current.length) blocks.push(current);
      current = [];
    } else {
      current.push(ln.trim());
    }
  }
  if (current.length) blocks.push(current);

  const structured = ["[Intro: beat drop, sparse]", ""];
  let verseCount = 1;

  for (const block of blocks) {
    if (!block.length) continue;
    const first = block[0];
    const m = first.match(sectionPattern);
    if (m) {
      const label = m[1].toLowerCase().replace(/[\s-]/g, "");
      const content = block.slice(1);
      let tag;
      if (label.startsWith("verse") || label.startsWith("v")) {
        tag = `[Verse ${verseCount}]`;
        verseCount++;
      } else if (label.includes("prechorus") || label.startsWith("pre")) {
        tag = "[Pre-Chorus: building tension]";
      } else if (["hook", "chorus", "refrain"].includes(label)) {
        tag = "[Chorus: full energy, chanted]";
      } else if (label === "bridge") {
        tag = "[Bridge: contrast]";
      } else if (label === "outro") {
        tag = "[Outro: beat fade]";
      } else if (label === "intro") {
        tag = "[Intro: beat drop, sparse]";
      } else {
        tag = `[Verse ${verseCount}]`;
        verseCount++;
      }
      structured.push(tag);
      structured.push(...content);
    } else {
      structured.push(`[Verse ${verseCount}]`);
      verseCount++;
      structured.push(...block);
    }
    structured.push("");
  }

  if (!structured.some(s => s.startsWith("[Outro"))) {
    structured.push("[Outro: beat fade, final ad-lib]");
  }
  return structured.join("\n");
}

function generate(lyrics) {
  const key = detectStyle(lyrics);
  let style = STYLE_TEMPLATES[key] || STYLE_TEMPLATES.default;
  if (key === "boom_bap" || key === "jazz_rap") {
    style += ", rich harmonic landscape with circle-of-fifths root motion and strategic tritone tension for depth";
  }
  const structured = structureLyrics(lyrics);
  const exclude = "-muddy low end -generic pop drums -overly bright synths -female vocals (unless requested)";
  return { style, structured, exclude };
}

document.getElementById("generate").addEventListener("click", () => {
  const lyrics = document.getElementById("lyrics").value;
  if (!lyrics.trim()) return;
  const result = generate(lyrics);
  document.getElementById("style-text").textContent = result.style;
  document.getElementById("lyrics-text").textContent = result.structured;
  document.getElementById("exclude-text").textContent = result.exclude;
  document.getElementById("output").hidden = false;
});

document.getElementById("clear").addEventListener("click", () => {
  document.getElementById("lyrics").value = "";
  document.getElementById("output").hidden = true;
});

document.querySelectorAll(".copy").forEach(btn => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.target;
    const text = document.getElementById(id).textContent;
    navigator.clipboard.writeText(text).then(() => {
      const original = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => btn.textContent = original, 1200);
    });
  });
});
