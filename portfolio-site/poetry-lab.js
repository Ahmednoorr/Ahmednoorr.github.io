/* =====================================================================================
   poetry-lab.js  --  every evolutionary algorithm on my website
   Ahmednoor Hassan · DCS 340 Project III

   One GENETIC ALGORITHM ENGINE (Part 1) is shared by five "labs". Each lab only decides:
     - what a random poem looks like            (the starting population)
     - how to score a poem from 0 to 1          (the FITNESS function)
     - how to make a small random change        (MUTATION)
   The engine does the rest: tournament selection, crossover, elitism, repeat.

   PART 0  Small helpers (random numbers, rhyme checks)
   PART 1  The shared genetic algorithm engine
   PART 2  Word tables (from words.js) and the grammar checks
   PART 3  Haiku lab        5-7-5, four seasons
   PART 4  Sonnet lab       14 lines, ABAB CDCD EFEF GG, four themes
   PART 5  Limerick lab     AABBA, four themes, "makes sense" scoring
   PART 6  Random poem lab  3-6 lines evolved from phrases in MY poems
   PART 7  Poem scorecard   the same measurements run on my own poems
   PART 8  Drawing the labs on the page
   ===================================================================================== */


/* ===================================== PART 0: helpers ===================================== */

const rand = n => Math.floor(Math.random() * n);            // whole number from 0 to n-1
const pick = arr => arr[rand(arr.length)];                  // random item from a list
const clamp01 = x => Math.max(0, Math.min(1, x));
const last = arr => arr[arr.length - 1];

// Two rhyme sounds "rhyme" if they are the same from the last stressed vowel to the end
// (night = "AY1 T", delight = "AY1 T"). The sounds come from the CMU Pronouncing Dictionary.
function perfectRhyme(soundA, soundB) { return !!soundA && soundA === soundB && !soundA.startsWith("~"); }
// A near ("slant") rhyme: the same once a final s / z / d / t is ignored (power ~ flowers, region ~ legions).
function slantRhyme(soundA, soundB) {
  const trim = s => (s || "").replace(/( (S|Z|D|T))+$/, "");
  return !!soundA && !!soundB && trim(soundA) === trim(soundB);
}
// How many vowel sounds a rhyme has: "AY1 T" = 1 (night), "AY1 AH0 N S" = 2 (defiance). 2+ is a richer rhyme.
const rhymeVowels = sound => (sound.match(/[0-2]/g) || []).length;


/* =============================== PART 1: the genetic algorithm =============================== */
/* A poem is always a LIST OF LINES, and each line is a LIST OF PIECES (words, or phrases).
   That is the "genome" that gets selected, crossed over and mutated. */

const GA = {
  // TOURNAMENT SELECTION: pick 3 poems at random; the one with the best score becomes a parent.
  // Better poems win more often, but weaker ones sometimes get through, which keeps variety.
  tournament(pop, fits, k = 3) {
    let best = rand(pop.length);
    for (let i = 1; i < k; i++) { const c = rand(pop.length); if (fits[c] > fits[best]) best = c; }
    return pop[best];
  },

  // CROSSOVER: the child takes each line from one parent or the other, like a coin flip.
  crossover(a, b) { return a.map((line, i) => [...(Math.random() < 0.5 ? line : b[i])]); },

  // ONE GENERATION: score everyone, keep the best 2 unchanged (ELITISM), then fill the
  // rest of the new population with mutated children of tournament winners.
  step(pop, score, mutate, elite = 2) {
    const fits = pop.map(p => score(p).fit);
    const order = [...pop.keys()].sort((i, j) => fits[j] - fits[i]);
    const next = order.slice(0, elite).map(i => pop[i]);
    while (next.length < pop.length) {
      const child = GA.crossover(GA.tournament(pop, fits), GA.tournament(pop, fits));
      next.push(mutate(child));
    }
    return next;
  },

  best(pop, score) {
    let b = pop[0], bf = score(b).fit;
    for (const p of pop) { const f = score(p).fit; if (f > bf) { b = p; bf = f; } }
    return b;
  },
};


/* ===================== PART 2: word tables (from words.js) and grammar ===================== */

// For one poem type and one theme, build the word table: word -> {syl, pos, theme, rhyme}.
// Only general words + the chosen theme's words are allowed, so every word fits the poem.
function wordTable(type, theme) {
  const table = {}, byPos = {}, byRhyme = {};
  for (const [w, [syl, pos, th, rhyme]] of Object.entries(WORD_DATA[type].words)) {
    if (th !== "g" && th !== theme) continue;
    table[w] = { syl, pos, theme: th, rhyme };
    (byPos[pos] ||= []).push(w);
    (byRhyme[pos + " " + rhyme] ||= []).push(w);             // e.g. "NOUN AY1 T" -> night, light, delight
  }
  return { table, byPos, byRhyme, all: Object.keys(table) };
}

// GRAMMAR BY WORD PAIRS (haiku): which part of speech can come right after which.
// "cold snow" = ADJ -> NOUN (good), "the falls" = DET -> VERB (bad).
const GOOD_PAIRS = new Set(["DET>ADJ", "DET>NOUN", "ADJ>NOUN", "ADJ>ADJ", "NOUN>VERB", "NOUN>PREP", "VERB>PREP",
  "VERB>ADV", "ADV>VERB", "ADV>PREP", "PREP>DET", "PREP>ADJ", "PREP>NOUN"]);
const GOOD_STARTS = new Set(["DET", "ADJ", "NOUN", "PREP", "ADV"]);
const GOOD_ENDS = new Set(["NOUN", "VERB", "ADV"]);

function pairGrammar(lines, T) {
  let pass = 0, total = 0;
  for (const l of lines) {
    pass += GOOD_STARTS.has(T[l[0]].pos) + GOOD_ENDS.has(T[last(l)].pos); total += 2;
    for (let i = 0; i < l.length - 1; i++) { pass += GOOD_PAIRS.has(T[l[i]].pos + ">" + T[l[i + 1]].pos); total++; }
  }
  return total ? pass / total : 0;
}

// GRAMMAR BY SENTENCES (sonnet and limerick): a line "makes sense" if it reads like a little sentence:
//     WHO  +  DID  +  (WHAT or WHERE)        "the hungry cat" + "sat" + "on the mat"
// The line earns credit for each part, read left to right, so it can improve ONE STEP AT A TIME.
// (Without partial credit a line has to jump from nonsense straight to a full sentence, which almost never happens.)
function sentenceSense(l, T) {
  const t = l.map(w => T[w].pos);
  let i = 0, score = 0;
  const nounPhrase = (subject = false) => {                    // "the (big) (silly) cat", or "she" (only as the WHO)
    if (t[i] === "PRON") { if (subject) { i++; return true; } return false; }
    if (t[i] !== "DET") return false;
    if (l[i] === "a" && l[i + 1] && /^[aeiou]/.test(l[i + 1])) return false;   // "a old" is wrong
    let j = i + 1;
    while (t[j] === "ADJ" && j - i <= 2) j++;
    if (t[j] !== "NOUN") return false;
    i = j + 1; return true;
  };
  if (t[i] === "CONJ" || t[i] === "ADV") i++;                  // "and ...", "then ..."
  if (!nounPhrase(true)) return 0.1 * (i > 0);                 // no WHO
  score += 0.35;
  if (t[i] === "ADV") i++;                                     // "the cat once sat"
  if (t[i] !== "VERB") return score;                           // no DID
  i++; score += 0.3;
  const restStart = i, restLen = l.length - i;
  if (restLen === 0) return 1;                                 // "the cat sat" is complete
  if (t[i] === "DET") nounPhrase();                            // WHAT: "ate the bread"
  if (t[i] === "PREP") { i++; nounPhrase(); }                  // WHERE: "on the mat"
  else if (t[i] === "ADV") i++;                                // HOW: "softly"
  return i === l.length ? 1 : score + 0.175 * (i - restStart) / restLen;
}

// THEME: words from the chosen theme = 1 point, general words = 0.5. Little words (the, in) don't count.
function themeScore(lines, T, theme) {
  const content = lines.flat().filter(w => ["ADJ", "NOUN", "VERB"].includes(T[w].pos));
  if (!content.length) return 0;
  return content.reduce((p, w) => p + (T[w].theme === theme ? 1 : 0.5), 0) / content.length;
}

// VARIETY: the fraction of describing / naming / action words that are not repeats.
function varietyScore(lines, T) {
  const w = lines.flat().filter(x => ["ADJ", "NOUN", "VERB", "ADV"].includes(T[x].pos));
  return w.length ? new Set(w).size / w.length : 0;
}

const syllables = (line, T) => line.reduce((s, w) => s + T[w].syl, 0);

// SEEDING (sonnet and limerick): instead of pure word soup, each starting line is a random SENTENCE SHAPE
// filled with random words, e.g.  DET ADJ NOUN VERB PREP DET NOUN  ->  "the salty gull sleeps beneath a moon".
// The shape gives evolution a head start on "makes sense"; it still has to discover the right syllables,
// rhymes and theme, and mutation can still break or repair the grammar.
function sentenceLine(W) {
  const has = pos => W.byPos[pos] && W.byPos[pos].length;
  const w = pos => pick(W.byPos[pos]);
  const nounPhrase = () => [w("DET"), ...(Math.random() < 0.6 ? [w("ADJ")] : []), w("NOUN")];
  const line = [];
  if (has("CONJ") && Math.random() < 0.25) line.push(w("CONJ"));
  line.push(...(has("PRON") && Math.random() < 0.3 ? [w("PRON")] : nounPhrase()));
  line.push(w("VERB"));
  const x = Math.random();
  if (x < 0.5) line.push(w("PREP"), ...nounPhrase());
  else if (x < 0.75) line.push(w("ADV"));
  else if (x < 0.9) line.push(...nounPhrase());
  return line;
}

// Rhyme scheme check: for every pair of lines that share a letter (A with A, B with B),
// do their last words rhyme (and are they different words)?
function rhymePairs(scheme) {
  const pairs = [];
  for (let i = 0; i < scheme.length; i++)
    for (let j = i + 1; j < scheme.length; j++)
      if (scheme[i] === scheme[j] && scheme[i] !== "x") pairs.push([i, j]);
  return pairs;
}

// MUTATION for word-based poems: each line has a `rate` chance of one small change.
//   * swap a word for another word of the SAME TYPE (noun for noun) -> keeps grammar while exploring
//   * swap a word for ANY word
//   * insert a word, or delete a word -> lets the syllable count move up or down
//   * (rhyming poems) RHYME-SEEKING: swap a line's last word for a word of the same type that rhymes
//     with its partner line, e.g. partner ends in "night" -> this line's last noun becomes "delight"
function wordMutation(W, rate, maxLen, samePosShare, newSentenceRate = 0, scheme = null) {
  const pairs = scheme ? rhymePairs(scheme) : [];
  return poem => {
    if (Math.random() < newSentenceRate) poem[rand(poem.length)] = sentenceLine(W);   // rarely: a whole new sentence-shaped line
    if (pairs.length && Math.random() < 0.3) {
      const [a, b] = pick(pairs), [mine, partner] = Math.random() < 0.5 ? [a, b] : [b, a];
      const end = last(poem[mine]), pos = W.table[end].pos;
      const options = (W.byRhyme[pos + " " + W.table[last(poem[partner])].rhyme] || []).filter(x => x !== last(poem[partner]));
      if (options.length) poem[mine][poem[mine].length - 1] = pick(options);
    }
    for (const l of poem) {
      if (Math.random() >= rate) continue;
      const x = Math.random(), i = rand(l.length);
      if (x < samePosShare) l[i] = pick(W.byPos[W.table[l[i]].pos]);
      else if (x < samePosShare + 0.2) l[i] = pick(W.all);
      else if (x < samePosShare + 0.6 && l.length < maxLen) l.splice(rand(l.length + 1), 0, pick(W.all));
      else if (l.length > 2) l.splice(i, 1);
    }
    return poem;
  };
}


/* ===================================== PART 3: HAIKU ===================================== */
// 3 lines, 5-7-5 syllables. Same fitness as my Python project (haiku_ga.py).
const HAIKU = {
  name: "haiku", targets: [5, 7, 5], scheme: null, popSize: 60, gensPerFrame: 1, maxGens: 400,
  setup(theme) { this.W = wordTable("haiku", theme); this.theme = theme; },
  random() { return this.targets.map(() => Array.from({ length: 2 + rand(4) }, () => pick(this.W.all))); },
  score(p) {
    const T = this.W.table;
    const err = p.reduce((e, l, i) => e + Math.abs(syllables(l, T) - this.targets[i]), 0);
    const s = clamp01(1 - err / 10);                       // lose 0.1 per syllable off
    const g = pairGrammar(p, T), t = themeScore(p, T, this.theme), v = varietyScore(p, T);
    return { syllables: s, grammar: g, theme: t, variety: v, fit: 0.4 * s + 0.3 * g + 0.15 * t + 0.15 * v };
  },
  mutate(p) { return (this._m ||= wordMutation(this.W, 0.3, 7, 0.3))(p); },
  meters: [["syllables", "5-7-5 syllables"], ["grammar", "grammar"], ["theme", "season"], ["variety", "variety"]],
};


/* ===================================== PART 4: SONNET ===================================== */
// 14 lines of 10 syllables, rhyming ABAB CDCD EFEF GG (Shakespeare's pattern).
const SONNET = {
  name: "sonnet", targets: Array(14).fill(10), scheme: "ababcdcdefefgg", popSize: 80, gensPerFrame: 3, maxGens: 1500,
  setup(theme) { this.W = wordTable("sonnet", theme); this.theme = theme; this._m = null; },
  random() { return this.targets.map(() => sentenceLine(this.W)); },                 // seeded with sentence shapes
  score(p) {
    const T = this.W.table;
    const err = p.reduce((e, l, i) => e + Math.abs(syllables(l, T) - this.targets[i]), 0);
    const s = clamp01(1 - err / 40);
    const pairs = rhymePairs(this.scheme);
    const r = pairs.filter(([i, j]) => last(p[i]) !== last(p[j]) && perfectRhyme(T[last(p[i])].rhyme, T[last(p[j])].rhyme)).length / pairs.length;
    const sense = p.reduce((a, l) => a + sentenceSense(l, T), 0) / p.length;
    const t = themeScore(p, T, this.theme), v = varietyScore(p, T);
    return { syllables: s, rhyme: r, sense, theme: t, variety: v, fit: 0.25 * s + 0.25 * r + 0.3 * sense + 0.1 * t + 0.1 * v };
  },
  mutate(p) { return (this._m ||= wordMutation(this.W, 0.15, 10, 0.6, 0.1, this.scheme))(p); },
  meters: [["syllables", "10 syllables"], ["rhyme", "rhyme scheme"], ["sense", "makes sense"], ["theme", "theme"], ["variety", "variety"]],
};


/* ==================================== PART 5: LIMERICK ==================================== */
// 5 lines: long, long, short, short, long (8-8-5-5-8 syllables), rhyming AABBA.
const LIMERICK = {
  name: "limerick", targets: [8, 8, 5, 5, 8], scheme: "aabba", popSize: 80, gensPerFrame: 2, maxGens: 1200,
  setup(theme) { this.W = wordTable("limerick", theme); this.theme = theme; this._m = null; },
  random() { return this.targets.map(() => sentenceLine(this.W)); },                 // seeded with sentence shapes
  score(p) {
    const T = this.W.table;
    const err = p.reduce((e, l, i) => e + Math.abs(syllables(l, T) - this.targets[i]), 0);
    const s = clamp01(1 - err / 20);
    const pairs = rhymePairs(this.scheme);
    let hits = pairs.filter(([i, j]) => last(p[i]) !== last(p[j]) && perfectRhyme(T[last(p[i])].rhyme, T[last(p[j])].rhyme)).length;
    if (perfectRhyme(T[last(p[2])].rhyme, T[last(p[0])].rhyme)) hits = Math.max(0, hits - 1);   // B must sound different from A
    const r = hits / pairs.length;
    const sense = p.reduce((a, l) => a + sentenceSense(l, T), 0) / p.length;
    const t = themeScore(p, T, this.theme), v = varietyScore(p, T);
    return { syllables: s, rhyme: r, sense, theme: t, variety: v, fit: 0.25 * s + 0.25 * r + 0.3 * sense + 0.1 * t + 0.1 * v };
  },
  mutate(p) { return (this._m ||= wordMutation(this.W, 0.35, 9, 0.6, 0.1, this.scheme))(p); },
  meters: [["syllables", "line lengths"], ["rhyme", "rhyme (AABBA)"], ["sense", "makes sense"], ["theme", "theme"], ["variety", "variety"]],
};


/* =============================== PART 6: RANDOM POEM FROM MY POEMS =============================== */
/* Instead of single words, the building blocks here are PHRASES of 2-4 words cut from my own poems
   ("the gavel falls", "sold me lies", "in constant fear"). A line is 1-3 phrases joined together.
   Each run picks a random length (3-6 lines) and a rhyme pattern ("x" = a line that doesn't need to rhyme).

   FITNESS
     rhyme   40%  do the lines that should rhyme actually rhyme?  Perfect rhyme = 1, near rhyme = 0.7.
                  Rhymes between two EVERYDAY words (me / see, day / way) only get 40% credit;
                  rhymes with 2+ vowel sounds (compliance / defiance) get a bonus. -> fresh, unusual rhymes
     flow    35%  does each join between phrases happen somewhere in my poems? ("lies" -> "for" appears in
                  "sold lies for cheap", so that join is natural.) Lines should also start and end where
                  my own lines start and end.
     length  10%  each line 5-11 syllables
     new     15%  no repeated words, and lines shouldn't be copied whole from my poems */

const RANDOM_POEM = (() => {
  const tok = line => line.toLowerCase().replace(/’/g, "'").match(/[a-z0-9]+(?:'[a-z]+)?/g) || [];
  const phrases = [], startPhrases = [], endPhrases = [], bigrams = new Set(), originalLines = new Set(), byFirst = {};
  for (const poem of MY_POEMS) {
    for (const line of poem.lines) {
      const w = tok(line);
      if (!w.length) continue;
      originalLines.add(w.join(" "));
      for (let i = 0; i < w.length - 1; i++) bigrams.add(w[i] + " " + w[i + 1]);
      for (let len = 2; len <= 4; len++) {
        for (let i = 0; i + len <= w.length; i++) {
          const ph = { words: w.slice(i, i + len), from: poem.title, start: i === 0, end: i + len === w.length };
          phrases.push(ph);
          if (ph.start) startPhrases.push(ph);
          if (ph.end) endPhrases.push(ph);
          (byFirst[ph.words[0]] ||= []).push(ph);
        }
      }
    }
  }
  // the end-phrases grouped by the rhyme sound of their last word, so mutation can look for a rhyme
  const endsByRhyme = {};
  for (const ph of phrases) {
    const info = WORD_INFO[last(ph.words)];
    if (info && !info[1].startsWith("~")) (endsByRhyme[info[1]] ||= []).push(ph);
  }

  const SCHEMES = { 3: ["axa", "aab", "aba"], 4: ["abab", "aabb", "xaxa", "abba"], 5: ["aabba", "ababx", "abaab"], 6: ["ababcc", "aabbcc", "xaxbxb"] };
  const lineWords = line => line.flatMap(ph => ph.words);
  const endWord = line => last(lineWords(line));
  const info = w => WORD_INFO[w] || [1, "~" + w, 3];

  function rhymeCredit(a, b) {
    if (a === b) return 0;
    const [, ra, za] = info(a), [, rb, zb] = info(b);
    let c = perfectRhyme(ra, rb) ? 1 : slantRhyme(ra, rb) && !ra.startsWith("~") ? 0.7 : 0;
    if (!c) return 0;
    const everyday = (za >= 5) + (zb >= 5);                     // Zipf 5+ = very common word
    c *= everyday === 2 ? 0.4 : everyday === 1 ? 0.8 : 1;       // basic rhymes get less credit
    if (rhymeVowels(ra) >= 2) c += 0.15;                         // rich, many-sound rhyme bonus
    return Math.min(1, c);
  }

  return {
    name: "random", popSize: 100, gensPerFrame: 1, maxGens: 500,
    setup() {
      const n = 3 + rand(4);                                    // 3, 4, 5 or 6 lines
      this.scheme = pick(SCHEMES[n]);
      this.targets = Array(n).fill(8);
    },
    random() { return this.scheme.split("").map(() => Array.from({ length: 1 + rand(3) }, () => pick(phrases))); },
    score(p) {
      const pairs = rhymePairs(this.scheme);
      const rhyme = pairs.length ? pairs.reduce((a, [i, j]) => a + rhymeCredit(endWord(p[i]), endWord(p[j])), 0) / pairs.length : 1;
      let good = 0, checks = 0;
      for (const line of p) {
        good += line[0].start + last(line).end; checks += 2;
        for (let k = 0; k < line.length - 1; k++) { good += bigrams.has(last(line[k].words) + " " + line[k + 1].words[0]); checks++; }
      }
      const flow = good / checks;
      const length = p.reduce((a, l) => { const s = lineWords(l).reduce((x, w) => x + info(w)[0], 0); return a + (s >= 5 && s <= 11 ? 1 : Math.max(0, 1 - Math.abs(s - 8) / 8)); }, 0) / p.length;
      const words = p.flatMap(lineWords).filter(w => w.length > 3);
      const unique = words.length ? new Set(words).size / words.length : 1;
      // lines with DIFFERENT letters (A vs B) shouldn't end on the same word or the same sound
      let clash = 0;
      for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++)
        if (this.scheme[i] !== this.scheme[j] && info(endWord(p[i]))[1] === info(endWord(p[j]))[1]) clash++;
      const rhymeFinal = Math.max(0, rhyme - 0.25 * clash);
      const fresh = p.filter(l => !originalLines.has(lineWords(l).join(" "))).length / p.length;
      const novelty = 0.5 * unique + 0.5 * fresh;
      return { rhyme: rhymeFinal, flow, length, novelty, fit: 0.4 * rhymeFinal + 0.35 * flow + 0.1 * length + 0.15 * novelty };
    },
    mutate(p) {
      const pairs = rhymePairs(this.scheme);
      p.forEach((line, i) => {
        if (Math.random() >= 0.3) return;
        const x = Math.random();
        if (x < 0.25) line[rand(line.length)] = pick(phrases);                          // any phrase
        else if (x < 0.45 && line.length > 1) {                                           // a phrase that naturally follows the one before
          const k = 1 + rand(line.length - 1), nexts = byFirst[last(line[k - 1].words)] ? phrases.filter(ph => bigrams.has(last(line[k - 1].words) + " " + ph.words[0])) : null;
          if (nexts && nexts.length) line[k] = pick(nexts);
        }
        else if (x < 0.6) line[0] = pick(startPhrases);                                  // start like one of my lines
        else if (x < 0.8) {                                                               // RHYME-SEEKING: end on a word that rhymes with this line's partner
          const partner = pairs.find(([a, b]) => a === i || b === i);
          const other = partner ? p[partner[0] === i ? partner[1] : partner[0]] : null;
          const sound = other && info(endWord(other))[1];
          const options = sound && endsByRhyme[sound];
          line[line.length - 1] = options && options.length ? pick(options) : pick(endPhrases);
        }
        else if (x < 0.9 && line.length < 3) line.push(pick(phrases));                   // longer line
        else if (line.length > 1) line.splice(rand(line.length), 1);                      // shorter line
      });
      return p;
    },
    // how the line is shown on screen: the words, plus which of my poems each phrase came from
    render(line) { return lineWords(line).join(" "); },
    sources(p) { return [...new Set(p.flat().map(ph => ph.from))]; },
    endWord,
    meters: [["rhyme", "fresh rhymes"], ["flow", "flows like my lines"], ["length", "line length"], ["novelty", "new, not copied"]],
  };
})();


/* ============================== PART 7: SCORECARD FOR MY POEMS ============================== */
/* The program runs measurements on my own poems, the same kinds of checks the labs use:
   syllables per line, rhyme, how fresh the rhymes and words are, repetition, variety. */

function scorePoem(poem) {
  const tok = line => line.toLowerCase().replace(/’/g, "'").match(/[a-z0-9]+(?:'[a-z]+)?/g) || [];
  const lines = poem.lines.map(tok).filter(l => l.length);
  const info = w => WORD_INFO[w] || [1, "~" + w, 3];
  const ends = lines.map(l => last(l));
  const syl = lines.map(l => l.reduce((s, w) => s + info(w)[0], 0));
  const avg = syl.reduce((a, b) => a + b, 0) / syl.length;
  const sd = Math.sqrt(syl.reduce((a, b) => a + (b - avg) ** 2, 0) / syl.length);

  // RHYME: does a line's last word rhyme with one of the next 3 lines' last words? (the same word repeated doesn't count)
  let rhyming = 0, freshPairs = 0, pairs = 0;
  ends.forEach((w, i) => {
    for (let j = i + 1; j <= i + 3 && j < ends.length; j++) {
      const a = info(w), b = info(ends[j]);
      if (w !== ends[j] && (perfectRhyme(a[1], b[1]) || slantRhyme(a[1], b[1]))) {
        rhyming++; pairs++; if (a[2] < 5 || b[2] < 5) freshPairs++;
        break;
      }
    }
  });
  const lineCounts = {};
  poem.lines.forEach(l => { const k = tok(l).join(" "); lineCounts[k] = (lineCounts[k] || 0) + 1; });
  const repeatedLines = poem.lines.filter(l => lineCounts[tok(l).join(" ")] > 1).length;
  const endCounts = {}; ends.forEach(w => endCounts[w] = (endCounts[w] || 0) + 1);
  const [topEnd, topEndCount] = Object.entries(endCounts).sort((a, b) => b[1] - a[1])[0];
  const soundCounts = {}; ends.forEach(w => { const s = info(w)[1].replace(/( (S|Z|D|T))+$/, ""); soundCounts[s] = (soundCounts[s] || 0) + 1; });
  const topSound = Math.max(...Object.values(soundCounts));
  const words = lines.flat();
  const content = words.filter(w => w.length > 3);

  const scores = {
    rhyme: rhyming / Math.max(1, ends.length - 1),
    freshRhyme: pairs ? freshPairs / pairs : 0,
    repetition: repeatedLines / lines.length,
    variety: new Set(words).size / words.length,
    freshWords: content.filter(w => info(w)[2] < 4).length / Math.max(1, content.length),
    steady: clamp01(1 - sd / avg),
  };

  // FORM DETECTIVE: rules that recognize the forms from their patterns
  let form = "free verse";
  const pantoumHits = lines.length >= 8 ? [...Array(Math.floor(lines.length / 4) - 1).keys()].filter(b =>
    lines[b * 4 + 1].join(" ") === lines[b * 4 + 4].join(" ") && lines[b * 4 + 3].join(" ") === lines[b * 4 + 6].join(" ")).length : 0;
  const evenEnds = ends.filter((w, i) => i % 2 === 1);
  if (pantoumHits >= 2) form = "pantoum";
  else if (topEndCount >= 4 && evenEnds.filter(w => w === topEnd).length >= evenEnds.length * 0.6) form = "ghazal";
  else if (Object.values(lineCounts).some(c => c >= 4)) form = "spoken word with a refrain";
  else if (topSound >= lines.length * 0.4) form = "monorhyme";
  else if (scores.rhyme > 0.3) form = "spoken word";

  return { lines: lines.length, avgSyllables: avg, scores, form, radif: topEndCount >= 4 ? topEnd : null, topEndCount };
}


/* ================================ PART 8: drawing the labs ================================ */

function makeLab(id, model, themeSelect) {
  const $ = s => document.getElementById(id + "-" + s);
  let pop, gen = 0, timer = null, bestSoFar = 0, log = [];

  function reset() {
    stop();
    model.setup(themeSelect ? themeSelect.value : null);
    model._m = null;
    pop = Array.from({ length: model.popSize }, () => model.random());
    gen = 0; bestSoFar = 0; log = [];
    $("log").innerHTML = "<b>improvement log</b><div>press Evolve to start</div>";
    draw();
  }

  function draw() {
    const score = p => model.score(p);
    const best = GA.best(pop, score), sc = score(best);
    const scheme = model.scheme;
    // which lines currently rhyme correctly (their letter lights up)
    const ok = new Set();
    if (scheme) {
      const end = model.endWord ? model.endWord : l => last(l);
      for (const [i, j] of rhymePairs(scheme)) {
        const a = end(best[i]), b = end(best[j]);
        const ra = model.W ? model.W.table[a].rhyme : (WORD_INFO[a] || [])[1];
        const rb = model.W ? model.W.table[b].rhyme : (WORD_INFO[b] || [])[1];
        if (a !== b && (perfectRhyme(ra, rb) || (!model.W && slantRhyme(ra, rb)))) { ok.add(i); ok.add(j); }
      }
    }
    let html = "";
    best.forEach((line, i) => {
      if (model.name === "sonnet" && i % 4 === 0) html += i ? '</div><div class="quatrain">' : '<div class="quatrain">';
      const words = model.render ? model.render(line) : line.join(" ");
      const letter = scheme ? `<span class="rl ${ok.has(i) ? "ok" : ""}">${scheme[i] === "x" ? "·" : scheme[i].toUpperCase()}</span>` : "";
      let count = "";
      if (model.W) {
        const n = syllables(line, model.W.table), t = model.targets[i];
        count = `<span class="syl ${n === t ? "ok" : ""}">${n}/${t}</span>`;
      }
      const indent = model.name === "limerick" && (i === 2 || i === 3) ? " b" : "";
      html += `<div class="line${indent}"><span>${letter}${words}</span>${count}</div>`;
    });
    if (model.name === "sonnet") html += "</div>";
    $("poem").innerHTML = html;
    if (model.sources) $("sources").textContent = "phrases from: " + model.sources(best).join(" · ");
    $("gen").textContent = gen;
    for (const [key] of model.meters) {
      $("m-" + key).style.width = (sc[key] * 100) + "%";
      $("v-" + key).textContent = sc[key].toFixed(2);
    }
    $("m-fit").style.width = (sc.fit * 100) + "%";
    $("v-fit").textContent = sc.fit.toFixed(2);
    if (sc.fit > bestSoFar + 0.004) {                         // write down every real improvement
      bestSoFar = sc.fit;
      const parts = model.meters.slice(0, 3).map(([k, label]) => `${label} ${sc[k].toFixed(2)}`).join(" · ");
      log.unshift(`gen ${gen}: <span class="up">fitness ${sc.fit.toFixed(2)}</span> · ${parts}`);
      log = log.slice(0, 6);
      $("log").innerHTML = "<b>improvement log</b>" + log.map(x => `<div>${x}</div>`).join("");
    }
    return sc.fit;
  }

  function stop() { clearInterval(timer); timer = null; $("go").textContent = "▶ Evolve"; }
  function run() {
    if (timer) return stop();
    $("go").textContent = "❚❚ Pause";
    const score = p => model.score(p), mutate = p => model.mutate(p);
    timer = setInterval(() => {
      for (let k = 0; k < model.gensPerFrame; k++) { pop = GA.step(pop, score, mutate); gen++; }
      if (draw() >= 0.995 || gen >= model.maxGens) stop();
    }, 50);
  }

  $("go").onclick = run;
  $("reset").onclick = reset;
  if (themeSelect) themeSelect.onchange = reset;
  reset();
}

function drawScorecard() {
  const box = document.getElementById("scorecard-results");
  const labels = [["rhyme", "rhyme"], ["freshRhyme", "fresh rhymes"], ["repetition", "repetition"], ["variety", "word variety"], ["freshWords", "uncommon words"], ["steady", "steady line length"]];
  box.innerHTML = MY_POEMS.map(poem => {
    const r = scorePoem(poem);
    const match = poem.form.startsWith(r.form) || poem.form === r.form;
    return `<article class="score-card">
      <div class="score-top"><h3>${poem.title}</h3><span class="pill">${r.lines} lines · ${r.avgSyllables.toFixed(1)} syllables/line</span></div>
      <p class="detect">The program’s guess: <b>${r.form}</b> ${match ? '<span class="match">✓ matches what I call it</span>' : `<span class="nomatch">I call it ${poem.form}</span>`}
      ${r.radif ? `<br><span class="note">ends on “${r.radif}” ${r.topEndCount} times</span>` : ""}</p>
      ${labels.map(([k, label]) => `<div class="meter"><div class="top"><span>${label}</span><span>${r.scores[k].toFixed(2)}</span></div><div class="track"><div class="fill" style="width:${r.scores[k] * 100}%"></div></div></div>`).join("")}
    </article>`;
  }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  makeLab("h", HAIKU, document.getElementById("h-theme"));
  makeLab("s", SONNET, document.getElementById("s-theme"));
  makeLab("l", LIMERICK, document.getElementById("l-theme"));
  makeLab("r", RANDOM_POEM, null);
  document.getElementById("run-tests").onclick = drawScorecard;
});
