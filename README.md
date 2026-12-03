<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Ahmednoor Hassan · Poetry & Code</title>
<meta name="description" content="Ahmednoor Hassan: poet, Politics and Digital & Computational Studies at Bates College. Poems, code, and a genetic algorithm that writes haiku.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..600&family=Space+Mono:wght@400;700&family=Work+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<!--
  ================================================================
  ONLY ONE THING TO CHANGE:
    In the <script> near the bottom, set GITHUB_USER to your GitHub username.
    Every GitHub link and graph on the page updates automatically.
  ================================================================
-->
<style>
  :root {
    --bg: #EEF0E8;
    --card: #F8F9F4;
    --moss: #23332B;
    --moss-2: #3E5247;
    --text: #44504A;
    --muted: #6B776F;
    --amber: #9A6512;
    --amber-soft: #F1DDB3;
    --line: #D3D9CC;
    --display: 'Fraunces', Georgia, serif;
    --mono: 'Space Mono', 'Courier New', monospace;
    --sans: 'Work Sans', Arial, sans-serif;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; background: var(--bg); color: var(--text); font-family: var(--sans); font-size: 16px; line-height: 1.6; }
  a { color: inherit; }

  /* ================= LAYOUT: fixed side panel + scrolling main ================= */
  .side {
    position: fixed; top: 0; left: 0; bottom: 0; width: 320px; overflow-y: auto;
    background: var(--moss); color: #C8D3CB; padding: 44px 36px;
    display: flex; flex-direction: column;
  }
  main { margin-left: 320px; padding: 56px 64px 80px; max-width: 1120px; }

  .side .name { font-family: var(--display); font-size: 38px; line-height: 1.05; color: #F8F9F4; font-weight: 600; margin: 0 0 14px; }
  .side .role { font-family: var(--mono); font-size: 12px; letter-spacing: 0.04em; color: var(--amber-soft); margin: 0 0 22px; }
  .side p.bio { font-size: 15px; margin: 0 0 30px; }
  .toc { list-style: none; padding: 0; margin: 0; font-family: var(--mono); font-size: 13px; }
  .toc li { border-top: 1px solid rgba(255,255,255,0.1); }
  .toc li:last-child { border-bottom: 1px solid rgba(255,255,255,0.1); }
  .toc a { display: flex; justify-content: space-between; padding: 10px 0; text-decoration: none; color: #C8D3CB; }
  .toc a:hover, .toc a.active { color: var(--amber-soft); }
  .toc a span { opacity: 0.5; }
  .side .spacer { flex: 1; min-height: 24px; }
  .side .icons { display: flex; gap: 10px; flex-wrap: wrap; }
  .side .icons a { font-family: var(--mono); font-size: 12px; text-decoration: none; padding: 7px 12px; border: 1px solid rgba(255,255,255,0.25); border-radius: 99px; color: #F8F9F4; }
  .side .icons a:hover { background: var(--amber-soft); color: var(--moss); border-color: var(--amber-soft); }

  /* ================= shared ================= */
  .label { font-family: var(--mono); font-size: 12px; color: var(--amber); letter-spacing: 0.05em; margin: 0 0 10px; }
  h2 { font-family: var(--display); font-size: 40px; font-weight: 600; color: var(--moss); margin: 0 0 18px; line-height: 1.1; }
  h3 { font-family: var(--display); font-size: 23px; font-weight: 600; color: var(--moss); margin: 0 0 8px; line-height: 1.2; }
  h4 { font-family: var(--mono); font-size: 13px; font-weight: 700; color: var(--moss); margin: 0 0 6px; letter-spacing: 0.03em; }
  .lead { font-size: 18px; max-width: 760px; margin: 0 0 32px; }
  .block { margin-bottom: 104px; scroll-margin-top: 40px; }
  .card { background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 30px; }
  .pill { display: inline-block; font-family: var(--mono); font-size: 11px; padding: 3px 9px; border-radius: 99px; background: var(--bg); border: 1px solid var(--line); color: var(--moss-2); margin: 0 6px 6px 0; }
  .go { font-family: var(--mono); font-size: 13px; color: var(--amber); text-decoration: none; font-weight: 700; }
  .go:hover { text-decoration: underline; }
  .linkrow { display: flex; gap: 20px; flex-wrap: wrap; }

  /* ================= THE LAB (a live genetic algorithm) ================= */
  .lab { background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 40px; display: grid; grid-template-columns: 1fr 270px; gap: 40px; }
  .lab h1 { font-family: var(--display); font-weight: 500; font-size: 44px; line-height: 1.1; color: var(--moss); margin: 0 0 14px; }
  .lab h1 em { color: var(--amber); }
  .lab .intro { margin: 0 0 26px; max-width: 540px; }
  .stage { background: var(--moss); border-radius: 12px; padding: 30px 34px; min-height: 196px; }
  .stage .poem { font-family: var(--display); font-style: italic; font-size: 26px; line-height: 1.45; color: #F8F9F4; }
  .stage .poem .line { display: flex; justify-content: space-between; gap: 20px; }
  .stage .poem .syl { font-family: var(--mono); font-style: normal; font-size: 12px; color: #8FA197; padding-top: 10px; white-space: nowrap; }
  .stage .poem .syl.ok { color: var(--amber-soft); }
  .controls { display: flex; gap: 10px; margin-top: 18px; flex-wrap: wrap; }
  button { font-family: var(--mono); font-size: 13px; padding: 11px 18px; border-radius: 99px; border: 1.5px solid var(--moss); background: transparent; color: var(--moss); cursor: pointer; }
  button.primary { background: var(--amber); border-color: var(--amber); color: #FFF8EC; }
  button:hover { filter: brightness(0.92); }
  select { font-family: var(--mono); font-size: 13px; padding: 10px 14px; border-radius: 99px; border: 1.5px solid var(--line); background: var(--card); color: var(--moss); }
  .meters { display: flex; flex-direction: column; gap: 16px; font-family: var(--mono); font-size: 12px; }
  .meter .top { display: flex; justify-content: space-between; color: var(--moss-2); margin-bottom: 6px; }
  .meter .track { height: 8px; border-radius: 99px; background: var(--bg); overflow: hidden; }
  .meter .fill { height: 100%; width: 0; background: var(--moss-2); border-radius: 99px; transition: width 0.15s; }
  .meter.total .fill { background: var(--amber); }
  .big-gen { font-family: var(--display); font-size: 54px; color: var(--moss); line-height: 1; }
  .note { font-size: 13px; color: var(--muted); font-family: var(--sans); }

  /* ================= HAIKU PROJECT ================= */
  .explain { display: grid; grid-template-columns: 1fr 1.4fr; gap: 20px; margin-bottom: 20px; }
  .explain .card p { margin: 0 0 12px; }
  .example { font-family: var(--display); font-style: italic; font-size: 21px; line-height: 1.5; color: var(--moss); margin: 14px 0; padding-left: 16px; border-left: 3px solid var(--amber); }
  .example span { font-family: var(--mono); font-style: normal; font-size: 11px; color: var(--amber); margin-left: 10px; }
  .steps { list-style: none; padding: 0; margin: 0; counter-reset: s; }
  .steps li { counter-increment: s; display: grid; grid-template-columns: 38px 1fr; gap: 12px; padding: 10px 0; border-top: 1px solid var(--line); }
  .steps li:first-child { border-top: none; padding-top: 0; }
  .steps li::before { content: counter(s); font-family: var(--display); font-size: 26px; color: var(--amber); line-height: 1.1; }
  .steps b { color: var(--moss); }
  .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin: 4px 0 22px; }
  .stat { background: var(--bg); border-radius: 12px; padding: 16px 18px; }
  .stat b { display: block; font-family: var(--display); font-size: 30px; color: var(--moss); line-height: 1.1; }
  .stat span { font-size: 14px; }
  .graphs { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin: 6px 0 22px; }
  .graphs img { width: 100%; border-radius: 10px; border: 1px solid var(--line); background: #fff; display: block; }
  .graphs figure { margin: 0; }
  .graphs figcaption { font-size: 12px; color: var(--muted); padding-top: 6px; }

  /* ================= POETRY ================= */
  .forms { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 44px; }
  .form { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 20px 22px; }
  .form .origin { font-family: var(--mono); font-size: 11px; color: var(--muted); margin-bottom: 6px; }
  .form p { margin: 0; font-size: 15px; }
  .form .mine { margin-top: 12px; font-family: var(--mono); font-size: 11px; color: var(--amber); }
  .form.has-mine { border-color: var(--amber); }
  .poems { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .poem-card { background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 32px 34px; }
  .poem-card.dark { background: var(--moss); border-color: var(--moss); color: #C8D3CB; }
  .poem-card.dark h3 { color: #F8F9F4; }
  .poem-card.dark .tagline { color: var(--amber-soft); }
  .poem-card .tagline { font-family: var(--mono); font-size: 11px; color: var(--amber); margin-bottom: 12px; }
  .verse { font-family: var(--display); font-size: 18px; line-height: 1.65; color: var(--moss); white-space: pre-line; margin: 0; }
  .poem-card.dark .verse { color: #EEF0E8; }
  .verse .couplet { display: block; margin-bottom: 14px; }
  .radif { color: var(--amber); font-weight: 600; }
  .poem-card.dark .radif { color: var(--amber-soft); }
  .why { font-size: 14px; color: var(--muted); margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--line); }
  .poem-card.dark .why { color: #9FB0A5; border-color: rgba(255,255,255,0.12); }
  .wide { grid-column: span 2; }

  /* ================= CODE ================= */
  .code-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
  .code-grid .card { display: flex; flex-direction: column; padding: 26px; }
  .code-grid .num { font-family: var(--mono); font-size: 12px; color: var(--muted); margin-bottom: 10px; }
  .code-grid p { margin: 0 0 14px; font-size: 15px; }
  .found { background: var(--bg); border-radius: 10px; padding: 12px 14px; font-size: 14px; margin-bottom: 16px; }
  .found b { color: var(--moss); }
  .code-grid .go { margin-top: auto; }

  /* ================= AWARDS ================= */
  .awards { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  .award { background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 28px; display: grid; grid-template-columns: 64px 1fr; gap: 18px; }
  .award .medal { width: 56px; height: 56px; border-radius: 50%; background: var(--amber-soft); color: var(--amber); display: flex; align-items: center; justify-content: center; font-family: var(--display); font-size: 26px; font-weight: 600; }
  .award .when { font-family: var(--mono); font-size: 12px; color: var(--muted); margin-bottom: 2px; }
  .award p { margin: 0 0 10px; font-size: 15px; }
  .award.feature { grid-column: span 2; border-color: var(--amber); }

  /* ================= EXPERIENCE ================= */
  .exp-grid { display: grid; grid-template-columns: 1.6fr 1fr; gap: 40px; }
  .timeline { position: relative; padding-left: 34px; }
  .timeline::before { content: ""; position: absolute; left: 7px; top: 8px; bottom: 8px; width: 2px; background: var(--line); }
  .event { position: relative; margin-bottom: 28px; }
  .event::before { content: ""; position: absolute; left: -34px; top: 7px; width: 16px; height: 16px; border-radius: 50%; background: var(--bg); border: 3px solid var(--amber); }
  .event .when { font-family: var(--mono); font-size: 12px; color: var(--muted); }
  .event h3 { font-size: 20px; margin: 2px 0 4px; }
  .event p { margin: 0; font-size: 15px; }
  .side-facts .card { margin-bottom: 18px; }
  .side-facts p { margin: 0; font-size: 15px; }

  /* ================= CONTACT ================= */
  .contact { background: var(--amber-soft); border-radius: 18px; padding: 44px; display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; }
  .contact .mini { font-family: var(--display); font-style: italic; font-size: 24px; line-height: 1.5; color: var(--moss); }
  .contact a.mail { display: inline-block; margin-top: 18px; font-family: var(--mono); font-size: 14px; background: var(--moss); color: #F8F9F4; padding: 12px 20px; border-radius: 99px; text-decoration: none; }
  footer { font-family: var(--mono); font-size: 12px; color: var(--muted); margin-top: 60px; }

  @media (max-width: 1100px) {
    .forms, .code-grid { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 960px) {
    .side { position: static; width: auto; padding: 36px 28px; }
    .side .spacer { display: none; }
    .toc { margin-bottom: 24px; }
    main { margin-left: 0; padding: 40px 22px; }
    .lab, .contact, .graphs, .stats, .explain, .poems, .forms, .code-grid, .awards, .exp-grid { grid-template-columns: 1fr; }
    .wide, .award.feature { grid-column: auto; }
    .lab { padding: 26px; }
  }
</style>
</head>
<body>

<!-- ================= SIDE PANEL ================= -->
<aside class="side">
  <p class="name">Ahmednoor<br>Hassan</p>
  <p class="role">poet · politics &amp; DCS · Bates ’27</p>
  <p class="bio">I study Politics and Digital &amp; Computational Studies at Bates College. I write and perform spoken word poetry, and this semester I taught a computer to write haiku using evolution.</p>
  <ul class="toc">
    <li><a href="#lab">The lab <span>00</span></a></li>
    <li><a href="#haiku">Evolving haiku <span>01</span></a></li>
    <li><a href="#poetry">Poetry <span>02</span></a></li>
    <li><a href="#code">Code <span>03</span></a></li>
    <li><a href="#awards">Awards <span>04</span></a></li>
    <li><a href="#experience">Experience <span>05</span></a></li>
    <li><a href="#contact">Contact <span>06</span></a></li>
  </ul>
  <div class="spacer"></div>
  <div class="icons">
    <a class="gh" href="#" target="_blank" rel="noopener">GitHub ↗</a>
    <a href="mailto:ahassan@bates.edu">Email</a>
  </div>
</aside>

<main>

  <!-- ================= 00 THE LAB ================= -->
  <section class="block" id="lab">
    <div class="lab">
      <div>
        <p class="label">// 00 · the evolution lab</p>
        <h1>Watch a computer <em>evolve</em> a haiku.</h1>
        <p class="intro">Press <b>Evolve</b>. Your browser starts with 60 poems made of random words, then runs a real genetic algorithm: it scores every poem, keeps the best ones, mixes and changes them, and repeats. The small numbers show the syllables in each line. The goal is <b>5, 7, 5</b>.</p>
        <div class="stage"><div class="poem" id="poem"></div></div>
        <div class="controls">
          <button class="primary" id="go">▶ Evolve</button>
          <button id="reset">↺ New random poems</button>
          <select id="theme" aria-label="Season">
            <option value="winter">season: winter</option>
            <option value="spring">season: spring</option>
            <option value="summer">season: summer</option>
            <option value="autumn">season: autumn</option>
          </select>
        </div>
      </div>
      <div class="meters">
        <div><div class="big-gen" id="gen">0</div><div class="note">generation</div></div>
        <div class="meter"><div class="top"><span>syllables</span><span id="v-syl"></span></div><div class="track"><div class="fill" id="m-syl"></div></div></div>
        <div class="meter"><div class="top"><span>grammar</span><span id="v-gram"></span></div><div class="track"><div class="fill" id="m-gram"></div></div></div>
        <div class="meter"><div class="top"><span>season</span><span id="v-theme"></span></div><div class="track"><div class="fill" id="m-theme"></div></div></div>
        <div class="meter"><div class="top"><span>variety</span><span id="v-var"></span></div><div class="track"><div class="fill" id="m-var"></div></div></div>
        <div class="meter total"><div class="top"><span><b>fitness</b></span><span id="v-fit"></span></div><div class="track"><div class="fill" id="m-fit"></div></div></div>
        <p class="note">A small JavaScript version of my Python project. <a href="#haiku">How it works ↓</a></p>
      </div>
    </div>
  </section>

  <!-- ================= 01 EVOLVING HAIKU ================= -->
  <section class="block" id="haiku">
    <p class="label">// 01 · featured project · DCS 340 Project III</p>
    <h2>Evolving Haiku</h2>
    <p class="lead">Poetry has always been a big part of my life, so for my final project in Evolutionary Computing I combined the two: a Python program that <b>evolves</b> haiku the way nature evolves living things.</p>

    <div class="explain">
      <div class="card">
        <h3>What is a haiku?</h3>
        <p>A haiku is a short Japanese poem of <b>three lines</b>. In English we count syllables: <b>5</b> in the first line, <b>7</b> in the second, <b>5</b> in the third.</p>
        <p>Traditional haiku also include a <b>kigo</b>, a word that hints at the season. That’s why my program has four islands, one for each season.</p>
        <div class="example">a tender meadow <span>5</span><br>with blossom under petal <span>7</span><br>again beneath rain <span>5</span></div>
        <p class="note">Written by my program on the spring island.</p>
      </div>
      <div class="card">
        <h3>How the program works</h3>
        <ol class="steps">
          <li><div><b>Start with random poems.</b> 40–100 “poems” made of random words from a list of 111 words. Each word is tagged with its syllables, its part of speech (noun, verb…) and its season.</div></li>
          <li><div><b>Score every poem (fitness).</b> A score from 0 to 1: is it 5-7-5? (40%) Do neighboring words make grammatical sense, like “cold snow”? (30%) Does it use words from its season? (15%) Does it avoid repeating words? (15%)</div></li>
          <li><div><b>Pick parents (selection).</b> Choose 3 poems at random; the best of the three becomes a parent. Better poems get to “breed” more often.</div></li>
          <li><div><b>Mix two parents (crossover).</b> The child takes each line from one parent or the other, like a coin flip.</div></li>
          <li><div><b>Make a small change (mutation).</b> Sometimes one word is swapped, added or removed, so new ideas keep appearing.</div></li>
          <li><div><b>Repeat for 150+ generations.</b> The best 2 poems always survive unchanged. Slowly, random word piles turn into real haiku.</div></li>
        </ol>
      </div>
    </div>

    <div class="card">
      <h3>The parallel part: four seasons on four CPU cores</h3>
      <p>The poems live on four separate <b>islands</b> (winter, spring, summer, autumn). Each island evolves at the same time on its own CPU core. Every few generations the islands swap their best poems around the year: winter → spring → summer → autumn → winter. I asked two questions: <i>How much faster is it with more cores?</i> And <i>does swapping poems make them better, or make every season sound the same?</i></p>
      <div class="stats">
        <div class="stat"><b>1.70×</b><span>faster on 2 cores than on 1 (perfect would be 2×)</span></div>
        <div class="stat"><b>≈ 0.98</b><span>poem quality out of 1, with or without swapping</span></div>
        <div class="stat"><b>0.87 → 0.77</b><span>how “in season” islands stay when they swap a lot</span></div>
      </div>
      <p><b>What I found:</b> swapping poems didn’t make them better, but heavy swapping made the seasons blend. An autumn word even showed up in a spring poem: <i>“tender pumpkin waits with path.”</i> Islands also started copying each other’s sentence shapes, like three islands all opening with <i>“across…”</i>.</p>
      <div class="graphs">
        <figure><img data-src="figures/speedup.png" alt="Speedup chart: 1.70 times faster on 2 cores"><figcaption>Speedup as I add CPU cores</figcaption></figure>
        <figure><img data-src="figures/migration_size.png" alt="Swapping more poems keeps quality the same but lowers how in-season the islands stay"><figcaption>Swapping more poems blends the seasons</figcaption></figure>
      </div>
      <div class="linkrow">
        <a class="go" data-repo="haiku" data-path="" href="#" target="_blank" rel="noopener">code on GitHub →</a>
        <a class="go" data-repo="haiku" data-path="blob/main/README.md" href="#" target="_blank" rel="noopener">full write-up →</a>
        <a class="go" data-repo="haiku" data-path="blob/main/results/favorite_poems.txt" href="#" target="_blank" rel="noopener">every evolved poem →</a>
      </div>
    </div>
  </section>

  <!-- ================= 02 POETRY ================= -->
  <section class="block" id="poetry">
    <p class="label">// 02 · poetry</p>
    <h2>Poems I’ve written</h2>
    <p class="lead">I write about faith, family, migration and power, and I perform spoken word as an ambassador for The Telling Room in Portland, Maine. A poem’s <b>form</b> is its set of rules: how many lines, what repeats, what rhymes. Here are some forms I love.</p>

    <div class="forms">
      <div class="form has-mine">
        <div class="origin">Arabic &amp; Persian · 7th century onward</div>
        <h4>GHAZAL</h4>
        <p>A chain of couplets (two-line stanzas). Every couplet ends with the <b>same word or phrase</b>, called the <i>radif</i>. Each couplet can stand alone, like a bead on a string.</p>
        <div class="mine">in my work: “Eyes of Tomorrow”</div>
      </div>
      <div class="form">
        <div class="origin">Japan · 17th century</div>
        <h4>HAIKU</h4>
        <p>Three lines of 5, 7 and 5 syllables, usually one sharp image of nature, with a word that hints at the season.</p>
        <div class="mine">in my work: the haiku my program evolves</div>
      </div>
      <div class="form">
        <div class="origin">Italy · 13th century</div>
        <h4>SONNET</h4>
        <p>14 lines with a set rhyme scheme. Somewhere in it comes a <b>turn</b> (the <i>volta</i>), where the poem changes direction. Shakespeare ended his with a rhyming couplet.</p>
      </div>
      <div class="form">
        <div class="origin">France · 12th century</div>
        <h4>SESTINA</h4>
        <p>Six stanzas of six lines, then a three-line ending. There’s no rhyme. Instead, the <b>same six end-words</b> come back in every stanza in a rotating order, like a puzzle.</p>
      </div>
      <div class="form">
        <div class="origin">France · 16th century</div>
        <h4>VILLANELLE</h4>
        <p>19 lines with <b>two refrains</b> (lines that repeat) that keep returning and finally meet in the last stanza. Great for obsession and grief.</p>
      </div>
      <div class="form has-mine">
        <div class="origin">modern</div>
        <h4>FREE VERSE &amp; SPOKEN WORD</h4>
        <p>Free verse has no fixed rhyme or meter. Spoken word is written to be <b>performed out loud</b>, using rhythm, repetition and direct address to the listener.</p>
        <div class="mine">in my work: “Hunger,” “Power,” “Dear Mama”</div>
      </div>
    </div>

    <div class="poems">
      <article class="poem-card">
        <div class="tagline">ghazal · the radif is “all”</div>
        <h3>Eyes of Tomorrow</h3>
        <p class="verse"><span class="couplet">The adhan echoes the impermanence of <span class="radif">all</span>,
A vibration scattered in time with <span class="radif">all</span>.</span><span class="couplet">The color of the cattleya flowers reveals truth,
That to flourish is to wither, destined for <span class="radif">all</span>.</span><span class="couplet">The porcelain teapot shattered, fruitless to recall,
Its essence vanished by evening, forgotten by <span class="radif">all</span>.</span><span class="couplet">The bygones dissolve, wisps of air move along,
The ebb and flow of nature, the truth remains with <span class="radif">all</span>.</span><span class="couplet">The Sanskrit sings of the fundamental laws,
Imparting messages that resonate through <span class="radif">all</span>.</span><span class="couplet">Insisting for answers, all bears witness,
In acceptance or persistence, subjected to the cycle of <span class="radif">all</span>.</span></p>
        <p class="why">Every couplet lands on the same word, “all,” so the poem keeps returning to one idea: nothing lasts, for anyone.</p>
      </article>

      <article class="poem-card dark">
        <div class="tagline">free verse</div>
        <h3>Hunger</h3>
        <p class="verse">Watching the city from the tinted glass,
Air conditioned silence wrapping me like silk,
A world away, yet just across the street.
The man outside holds a fig like it’s gold,
calling to passersby with a cracked voice,
With sweat painting desperation down his spine.
That same fig I bought earlier.

I think to how I didn’t haggle,
how I peeled back a bill like it was nothing,
We locked eyes for a second.
Two lives that should never meet.
One full from excess, one emptied by survival.

<i>…</i>

I bought fruit from a man who is starving.
He sold it anyway.</p>
        <p class="why">No rhyme or set meter. The power comes from one small object, a fig, seen from both sides of the glass.</p>
      </article>

      <article class="poem-card wide">
        <div class="tagline">spoken word · excerpt</div>
        <h3>Power</h3>
        <p class="verse">Why are the people with power so scared to use it?
Just imagine.
Imagine being the leader of a region
Supported by the overwhelming intensity of your legions

<i>…</i>

The hungry starve while the greedy continue to devour
With no remorse they fill death beds with false flowers
All the struggles they’ve encountered
The innocent massacred by cowards
They screamed, They screamed, They STILL SCREAM
and can’t be any louder
All because of those in power</p>
        <p class="why">Written to be performed: questions aimed straight at the listener, repetition that builds (“They screamed, They screamed, They STILL SCREAM”), and rhyme that drives forward: devour, flowers, cowards, louder, power.</p>
      </article>
    </div>
  </section>

  <!-- ================= 03 CODE ================= -->
  <section class="block" id="code">
    <p class="label">// 03 · code</p>
    <h2>Parallel evolutionary algorithms</h2>
    <p class="lead">Three Python notebooks that solve the <b>8-Queens puzzle</b> (place 8 queens on a chessboard so none can attack another) with a genetic algorithm, each split up across computers a different way.</p>
    <div class="code-grid">
      <article class="card">
        <div class="num">01 · notebook</div>
        <h3>Manager &amp; workers</h3>
        <p>One population. A <b>manager</b> does the breeding while <b>workers</b> score boards at the same time. A pure speed trick: the answer doesn’t change.</p>
        <div class="found"><b>Found:</b> with slow scoring, 4 workers ran <b>3.2× faster</b> and 8 workers <b>6.1×</b>. With instant scoring, parallel was <i>slower</i>. Amdahl’s law says the top speed is about 12×.</div>
        <a class="go" data-repo="code" data-path="blob/main/01_manager_workers.ipynb" href="#" target="_blank" rel="noopener">view notebook →</a>
      </article>
      <article class="card">
        <div class="num">02 · notebook</div>
        <h3>Islands</h3>
        <p>Four separate populations that sometimes send their best boards to the next island in a ring. Unlike manager &amp; workers, this <b>changes the search</b>.</p>
        <div class="found"><b>Found:</b> swapping every generation dropped diversity to <b>0.08</b>; almost never swapping kept <b>0.63</b>. On a harder 16-Queens board, islands with no swapping solved <b>6 of 6</b> runs vs. 3 of 6.</div>
        <a class="go" data-repo="code" data-path="blob/main/02_islands.ipynb" href="#" target="_blank" rel="noopener">view notebook →</a>
      </article>
      <article class="card">
        <div class="num">03 · notebook</div>
        <h3>Cellular grid</h3>
        <p>144 boards on a 12 × 12 grid that wraps around like Pac-Man. Each board can only breed with its <b>neighbors</b>, so good solutions spread across the grid like a slow wave.</p>
        <div class="found"><b>Explored:</b> how the grid’s shape (12 × 12 vs. long and thin 30 × 4), random vs. best mates, and 4 vs. 8 neighbors change how fast solutions spread.</div>
        <a class="go" data-repo="code" data-path="blob/main/03_cellular_grid.ipynb" href="#" target="_blank" rel="noopener">view notebook →</a>
      </article>
    </div>
  </section>

  <!-- ================= 04 AWARDS ================= -->
  <section class="block" id="awards">
    <p class="label">// 04 · awards &amp; honors</p>
    <h2>Recognition</h2>
    <div class="awards">
      <article class="award feature">
        <div class="medal">★</div>
        <div>
          <div class="when">2024 · London, United Kingdom</div>
          <h3>Finalist, CIEE–UNHCR Student Challenge</h3>
          <p>Selected as <b>one of 3 finalists out of 130 teams from 38 countries</b>. Our team developed new ideas for bringing refugees into higher education, and I presented them at the 2024 CIEE Global Internship Conference in London.</p>
          <a class="go" href="https://www.ciee.org/about/blog/finalists-selected-second-annual-ciee-unhcr-student-challenge-london" target="_blank" rel="noopener">read the CIEE announcement →</a>
        </div>
      </article>
      <article class="award">
        <div class="medal">M</div>
        <div>
          <h3>Mitchell Scholar</h3>
          <p>The Mitchell Institute, which supports students from every public high school in Maine with scholarships and leadership programs.</p>
        </div>
      </article>
      <article class="award">
        <div class="medal">ع</div>
        <div>
          <div class="when">2023 · Rabat, Morocco</div>
          <h3>NSLI-Y Scholar</h3>
          <p>National Security Language Initiative for Youth, run by the U.S. Department of State. Completed an intensive summer program in Arabic language and literature.</p>
        </div>
      </article>
    </div>
  </section>

  <!-- ================= 05 EXPERIENCE ================= -->
  <section class="block" id="experience">
    <p class="label">// 05 · experience</p>
    <h2>Where I’ve been</h2>
    <div class="exp-grid">
      <div class="timeline">
        <div class="event"><div class="when">June 2026 – present · Portland, ME</div><h3>Unum Scholar Intern, Absence Operations · Unum</h3><p>Organize and analyze data in Excel to support absence specialists.</p></div>
        <div class="event"><div class="when">Sept – Dec 2026 · Seoul, South Korea</div><h3>CIEE Social Media Intern · Yonsei University</h3><p>Wrote blog posts and digital content with an international team.</p></div>
        <div class="event"><div class="when">March 2026 – present · Portland, ME</div><h3>Ambassador · The Telling Room</h3><p>Perform original spoken word and lead poetry workshops in Maine high schools.</p></div>
        <div class="event"><div class="when">Summer 2025 · Portland, ME</div><h3>Congressional Intern · Office of Congresswoman Chellie Pingree</h3><p>Researched legislation and policy and wrote memos for the office.</p></div>
        <div class="event"><div class="when">Fall 2024 · Portland, ME</div><h3>Election Data Analyst &amp; Reporter · Associated Press</h3><p>Collected and verified real-time election results for national distribution.</p></div>
      </div>
      <div class="side-facts">
        <div class="card"><h4>EDUCATION</h4><p><b>Bates College</b>, B.A. expected May 2027<br>Politics major · Digital &amp; Computational Studies minor · Law &amp; International Economics concentration</p></div>
        <div class="card"><h4>LANGUAGES</h4><p>Somali (fluent) · Arabic (intermediate)</p></div>
        <div class="card"><h4>SKILLS</h4><p>Python · data visualization · Excel (pivot tables, modeling) · research &amp; writing</p></div>
      </div>
    </div>
  </section>

  <!-- ================= 06 CONTACT ================= -->
  <section class="block" id="contact">
    <div class="contact">
      <div>
        <p class="label">// 06 · contact</p>
        <h2 style="margin-bottom:8px;">Write to me.</h2>
        <p>About poetry, code, politics, or anything in between.</p>
        <a class="mail" href="mailto:ahassan@bates.edu?subject=Hello%20from%20your%20site">ahassan@bates.edu</a>
      </div>
      <div class="mini">an email arrives<br>a few words cross the network<br>I will write you back</div>
    </div>
  </section>

  <footer>© 2026 Ahmednoor Hassan · handmade with HTML, CSS and a little evolution · hosted on GitHub Pages</footer>
</main>

<script>
/* ======================= CHANGE THIS ONE LINE ======================= */
const GITHUB_USER = "YOUR-USERNAME";   // your GitHub username, e.g. "ahassan"
/* =================================================================== */
const REPOS = {
  haiku: "haiku-ga",                          // the haiku project repository
  code:  "parallel-evolutionary-algorithms",  // the repository with the three 8-Queens notebooks
};

document.querySelectorAll(".gh").forEach(a => a.href = `https://github.com/${GITHUB_USER}`);
document.querySelectorAll("[data-repo]").forEach(a => {
  const base = `https://github.com/${GITHUB_USER}/${REPOS[a.dataset.repo]}`;
  a.href = a.dataset.path ? `${base}/${a.dataset.path}` : base;
});
document.querySelectorAll("img[data-src]").forEach(img =>
  img.src = `https://raw.githubusercontent.com/${GITHUB_USER}/${REPOS.haiku}/main/${img.dataset.src}`);

/* ============ A tiny genetic algorithm (same ideas as haiku_ga.py) ============ */
// word: [syllables, part of speech, season]   ("g" = general, fits any season)
const W = {
  the:[1,"DET","g"], a:[1,"DET","g"], each:[1,"DET","g"],
  in:[1,"PREP","g"], on:[1,"PREP","g"], through:[1,"PREP","g"], beneath:[2,"PREP","g"], above:[2,"PREP","g"], across:[2,"PREP","g"], under:[2,"PREP","g"],
  still:[1,"ADV","g"], softly:[2,"ADV","g"], slowly:[2,"ADV","g"], gently:[2,"ADV","g"], away:[2,"ADV","g"], again:[2,"ADV","g"],
  old:[1,"ADJ","g"], pale:[1,"ADJ","g"], soft:[1,"ADJ","g"], quiet:[2,"ADJ","g"], silent:[2,"ADJ","g"], lonely:[2,"ADJ","g"], golden:[2,"ADJ","g"],
  light:[1,"NOUN","g"], wind:[1,"NOUN","g"], sky:[1,"NOUN","g"], path:[1,"NOUN","g"], shadow:[2,"NOUN","g"], morning:[2,"NOUN","g"], river:[2,"NOUN","g"], silence:[2,"NOUN","g"],
  falls:[1,"VERB","g"], drifts:[1,"VERB","g"], sleeps:[1,"VERB","g"], waits:[1,"VERB","g"], fades:[1,"VERB","g"], whispers:[2,"VERB","g"], wanders:[2,"VERB","g"], returns:[2,"VERB","g"],
  cold:[1,"ADJ","winter"], white:[1,"ADJ","winter"], frozen:[2,"ADJ","winter"], icy:[2,"ADJ","winter"], bitter:[2,"ADJ","winter"],
  snow:[1,"NOUN","winter"], frost:[1,"NOUN","winter"], ice:[1,"NOUN","winter"], snowflake:[2,"NOUN","winter"], blizzard:[2,"NOUN","winter"], icicle:[3,"NOUN","winter"],
  melts:[1,"VERB","winter"], freezes:[2,"VERB","winter"], shivers:[2,"VERB","winter"],
  fresh:[1,"ADJ","spring"], green:[1,"ADJ","spring"], budding:[2,"ADJ","spring"], tender:[2,"ADJ","spring"], early:[2,"ADJ","spring"],
  rain:[1,"NOUN","spring"], bud:[1,"NOUN","spring"], sprout:[1,"NOUN","spring"], blossom:[2,"NOUN","spring"], robin:[2,"NOUN","spring"], petal:[2,"NOUN","spring"], tulip:[2,"NOUN","spring"], meadow:[2,"NOUN","spring"],
  blooms:[1,"VERB","spring"], sprouts:[1,"VERB","spring"], awakens:[3,"VERB","spring"],
  hot:[1,"ADJ","summer"], warm:[1,"ADJ","summer"], bright:[1,"ADJ","summer"], sunny:[2,"ADJ","summer"], lazy:[2,"ADJ","summer"],
  sun:[1,"NOUN","summer"], heat:[1,"NOUN","summer"], noon:[1,"NOUN","summer"], shore:[1,"NOUN","summer"], summer:[2,"NOUN","summer"], firefly:[3,"NOUN","summer"], cicada:[3,"NOUN","summer"],
  shines:[1,"VERB","summer"], burns:[1,"VERB","summer"], hums:[1,"VERB","summer"], shimmers:[2,"VERB","summer"],
  red:[1,"ADJ","autumn"], crisp:[1,"ADJ","autumn"], brown:[1,"ADJ","autumn"], amber:[2,"ADJ","autumn"], rusty:[2,"ADJ","autumn"],
  leaf:[1,"NOUN","autumn"], goose:[1,"NOUN","autumn"], maple:[2,"NOUN","autumn"], harvest:[2,"NOUN","autumn"], pumpkin:[2,"NOUN","autumn"], acorn:[2,"NOUN","autumn"], autumn:[2,"NOUN","autumn"], apple:[2,"NOUN","autumn"],
  drops:[1,"VERB","autumn"], ripens:[2,"VERB","autumn"], scatters:[2,"VERB","autumn"],
};
const WORDS = Object.keys(W);
const TARGET = [5, 7, 5];
const GOOD = new Set(["DET>ADJ","DET>NOUN","ADJ>NOUN","NOUN>VERB","NOUN>PREP","VERB>PREP","VERB>ADV","ADV>VERB","ADV>PREP","PREP>DET","PREP>ADJ","PREP>NOUN"]);
const STARTS = new Set(["DET","ADJ","NOUN","PREP","ADV"]), ENDS = new Set(["NOUN","VERB","ADV"]);
const rand = n => Math.floor(Math.random() * n);
const pick = arr => arr[rand(arr.length)];
const syl = line => line.reduce((s, w) => s + W[w][0], 0);

function randomHaiku() { return [0,1,2].map(() => Array.from({length: 2 + rand(4)}, () => pick(WORDS))); }

function scores(h, theme) {
  const err = h.reduce((e, line, i) => e + Math.abs(syl(line) - TARGET[i]), 0);
  const s = Math.max(0, 1 - err / 10);
  let pass = 0, total = 0;
  for (const line of h) {
    if (!line.length) continue;
    pass += STARTS.has(W[line[0]][1]) + ENDS.has(W[line[line.length-1]][1]); total += 2;
    for (let i = 0; i < line.length - 1; i++) { pass += GOOD.has(W[line[i]][1] + ">" + W[line[i+1]][1]); total++; }
  }
  const g = total ? pass / total : 0;
  const content = h.flat().filter(w => ["ADJ","NOUN","VERB"].includes(W[w][1]));
  const t = content.length ? content.reduce((p, w) => p + (W[w][2] === theme ? 1 : W[w][2] === "g" ? 0.5 : 0), 0) / content.length : 0;
  const rep = h.flat().filter(w => W[w][1] !== "DET" && W[w][1] !== "PREP");
  const v = rep.length ? new Set(rep).size / rep.length : 0;
  return { s, g, t, v, fit: 0.4*s + 0.3*g + 0.15*t + 0.15*v };
}

function crossover(a, b) { return [0,1,2].map(i => [...(Math.random() < 0.5 ? a[i] : b[i])]); }
function mutate(h) {
  for (const line of h) {
    if (Math.random() < 0.3) {
      const r = Math.random();
      if (r < 0.34 && line.length) line[rand(line.length)] = pick(WORDS);
      else if (r < 0.67 && line.length < 7) line.splice(rand(line.length + 1), 0, pick(WORDS));
      else if (line.length > 1) line.splice(rand(line.length), 1);
    }
  }
  return h;
}

let pop, gen, timer = null;
const $ = id => document.getElementById(id);

function step(theme) {
  const fits = pop.map(h => scores(h, theme).fit);
  const order = [...pop.keys()].sort((i, j) => fits[j] - fits[i]);
  const next = [pop[order[0]], pop[order[1]]];                      // elitism: keep the best 2
  const tourney = () => { let best = rand(pop.length); for (let k = 0; k < 2; k++) { const c = rand(pop.length); if (fits[c] > fits[best]) best = c; } return pop[best]; };
  while (next.length < pop.length) next.push(mutate(crossover(tourney(), tourney())));
  pop = next; gen++;
}

function draw() {
  const theme = $("theme").value;
  const best = pop.reduce((b, h) => scores(h, theme).fit > scores(b, theme).fit ? h : b);
  const sc = scores(best, theme);
  $("poem").innerHTML = best.map((line, i) => {
    const n = syl(line);
    return `<div class="line"><span>${line.join(" ")}</span><span class="syl ${n === TARGET[i] ? "ok" : ""}">${n}/${TARGET[i]}</span></div>`;
  }).join("");
  $("gen").textContent = gen;
  for (const [k, id] of [["s","syl"],["g","gram"],["t","theme"],["v","var"],["fit","fit"]]) {
    $("m-" + id).style.width = (sc[k] * 100) + "%";
    $("v-" + id).textContent = sc[k].toFixed(2);
  }
  return sc.fit;
}

function reset() { stop(); pop = Array.from({length: 60}, randomHaiku); gen = 0; draw(); }
function stop() { clearInterval(timer); timer = null; $("go").textContent = "▶ Evolve"; }
function run() {
  if (timer) return stop();
  $("go").textContent = "❚❚ Pause";
  timer = setInterval(() => {
    step($("theme").value);
    const fit = draw();
    if (fit >= 0.999 || gen >= 400) stop();
  }, 70);
}
$("go").onclick = run;
$("reset").onclick = reset;
$("theme").onchange = reset;
reset();

/* highlight the side-panel link for the section on screen */
const links = [...document.querySelectorAll(".toc a")];
const obs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("section.block").forEach(s => obs.observe(s));
</script>
</body>
</html>
