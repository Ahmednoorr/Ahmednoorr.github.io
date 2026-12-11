# Ahmednoor Hassan · Portfolio

*DCS 340 Evolutionary Computing · Project III (Choose Your Own Adventure) · Bates College*

**Live site:** https://ahmednoorr.github.io

Hi, I'm Ahmednoor. I write poetry about perspective, **witness**, and how nothing stays the same, and I perform spoken word as an [ambassador for The Telling Room](https://www.tellingroom.org/ambassadors) in Portland, Maine. This repo has my portfolio website and my DCS projects.

My final project started with one question I couldn't stop thinking about:

> Can evolution, with nothing but a score, write a poem that follows real rules *and* still makes sense? And if that same score read my poems, what would it see?

---

## Contents
1. [How this project evolved](#1-how-this-project-evolved)
2. [Try it yourself](#2-try-it-yourself)
3. [How it works](#3-how-it-works)
4. [All my projects](#4-all-my-projects)
5. [References and the math](#5-references-and-the-math)
6. [Reflection](#6-reflection)

---

## 1. How this project evolved

| When | What happened |
|---|---|
| **Project I** | I compared five ways to find the top of a bumpy 3D landscape: random search, bisection, hill climbing, random restarts and simulated annealing. Hill climbing kept getting stuck on little hills, and that stuck with me. |
| **Project II** | I split a genetic algorithm across processors three different ways (manager & workers, islands, a cellular grid) to solve 8-Queens. |
| **Dec 2 · proposal** | I wondered if the same tools could write poetry. A haiku has a rule a computer can actually check (5-7-5), so I started there. I built a Python version where four "season islands" evolve haiku on separate CPU cores. |
| **Dec 3 · show and tell** | I showed the haiku lab and my parallel results to the class, then added a sonnet and a limerick lab. |
| **Professor feedback** | More words (now 500 per form), themes for every form, poems built from my own writing, tests on my own poems, and a famous example of each form. That's where the Random poem lab, the scorecard and the form detective came from. |
| **Making it make sense** | My random poems were hitting the top score while reading like nonsense. So I taught the program grammar from my own poems: parts of speech, and subjects agreeing with their verbs. Then the Blackout lab did the same thing, scoring 1.00 on "think i haggle", so I fixed that too. |
| **Dec 9 · grammar from the tree** | The results still had too many near-misses. Blackout now *repairs* grammar while it evolves, using spaCy's map of which word depends on which. Random poem keeps each *who + does* exactly how I wrote it, and only gives a verb an ending it can actually take. Each poem was evolved 30 times to build the gallery on the site. |
| **Me vs. machine** | The same judge scores my poems and the machine's, and then readers vote. The judge usually picks the machine. Readers usually don't. |
| **Dec 10 · the last fixes** | "Power" gave the same blackout every time I ran it, so I added novelty search. And I turned the last section of the site into a lab where the reader is the one choosing. |

## 2. Try it yourself

Go to the live site → **Projects** → **Evolving Poems**. It opens like a paper (title, abstract, a few key numbers), and then there's a bar that jumps you to each lab.

1. **Haiku:** pick a season and press **Evolve**. Generation 0 is just random words. Watch the score bars fill up as it turns into a 5-7-5 poem.
2. **Sonnet / Limerick:** pick a theme. The sonnet is hunting for ABAB CDCD EFEF GG, and the limerick for AABBA with that bouncy 8-8-5-5-8 rhythm.
3. **Random poem:** press **Evolve**, then **click any word to keep it** (it turns gold) and press **Evolve again**. What you keep stays, and everything else evolves around it.
4. **Blackout:** pick one of my 10 poems. Evolution decides which words to black out so the leftover words read as a new poem.
5. **Me vs. machine:** pick one of my poems, let the machine write against it, compare the scores, and then vote.
6. **My poems, tested:** press **Run the tests** to see how the judge reads each of my poems and what form it thinks each one is.
7. **Your turn:** click the words in my poems that stay with you. Evolution grows four different poems around them (a haiku, a limerick, free verse that rhymes ABAB, and a cento made from my lines). Pick one, keep the lines you love, and evolve it again. Here, *you're* the fitness function.

If you press Evolve again after a run finishes, you'll get a different poem. The lab remembers what it already showed you.

**Run the Python version:**
```bash
pip install pronouncing matplotlib
python haiku_ga.py        # watch one island evolve
python experiments.py     # all the experiments, graphs and results
```

## 3. How it works

Every lab runs on the **same** genetic algorithm (Part 1 of `poetry-lab.js`). The only things that change from lab to lab are what a random poem looks like, how it gets scored, and how it mutates.

| EC idea | What it means | In my code |
|---|---|---|
| Genome | one guess | a poem: lines of words (in Blackout, one bit per word: keep or black out) |
| Population | all the guesses at once | 16–100 poems |
| Fitness | a score from 0 to 1 | each lab's `score()` |
| Selection | choosing parents | tournament: grab 3 at random, the best one becomes a parent |
| Crossover | mixing two parents | each line comes from one parent or the other |
| Mutation | a small random change | swap a word for one of the same part of speech, look for a rhyme, flip a bit |
| Elitism | never lose your best | the top 2 poems get copied over unchanged |

| Lab | What it rewards |
|---|---|
| Haiku | 5-7-5 syllables · grammar · season words · no repeats |
| Sonnet | 10 syllables a line · the rhyme scheme · makes sense · theme · no repeats |
| Limerick | 8-8-5-5-8 · AABBA · makes sense · theme · no repeats |
| Random poem | 35% fresh rhyme · 20% comprehension · 15% fit (agreement, and an ending the verb can take) · 10% length · 20% new |
| Blackout | 50% full sentences · 20% shape · 15% a real erasure · 15% meaning words |
| Your turn | **you** decide. The computer just keeps every line a real sentence and works your words in |

A few things I added along the way, and why:

- **Grammar repair (Blackout).** spaCy tells me what job every word in my poems has and which word it hangs on. After every mutation the line gets fixed: if you keep a word, you also keep what it depends on ("the" keeps "teapot", "teapot" keeps "shattered") and what it can't live without (its subject, its object, the "does" in "does not know"). Words never move, so a blackout always reads in my original order.
- **Endings that fit (Random poem).** A verb only gets an ending it actually took somewhere in my writing. "Sold" took an object (sold *lies*), and "tasted" took a describing word (tasted *wrong*). That stopped lines like "I invited on the air".
- **Novelty search (every lab).** Once the scoring got strict, the same poem kept winning every run. Now each lab remembers your finished poems, and a new meter, *new vs. your last runs*, gives credit for being different. Blackout also erases a different 14-line page of a long poem each time.
- **Smaller things:** partial credit for grammar (so evolution can climb step by step), starting lines that are already sentence-shaped, mutations that look for a rhyme, everyday rhymes counting less than fresh ones, and click-to-keep, so a person can steer.

## 4. All my projects

| Project | Course | Where |
|---|---|---|
| **Project I: Searching a 3D Landscape** | DCS 340 | [`Python tests`](Python%20tests) |
| **Project II: Parallel Evolutionary Algorithms** (8-Queens) | DCS 340 | [`01_manager_workers.ipynb`](01_manager_workers.ipynb), [`02_islands.ipynb`](02_islands.ipynb), [`03_cellular_grid.ipynb`](03_cellular_grid.ipynb) |
| **Project III: Evolving Poems** (this one) | DCS 340 | [`index.html`](index.html), [`poetry-lab.js`](poetry-lab.js), Python islands: [`islands.py`](islands.py) |
| **Desire from Freedom** (my chapbook, 7 poems) | poetry | [`Desire_from_Freedom.pdf`](Desire_from_Freedom.pdf), also on the Poetry page |
| **Ranked-Choice Voting** | DCS 109 | [`Ahmed_dcs109_final_rcv.ipynb`](Ahmed_dcs109_final_rcv.ipynb) |

## 5. References and the math

### Packages I used
- [CMU Pronouncing Dictionary](http://www.speech.cs.cmu.edu/cgi-bin/cmudict) and [pronouncing](https://pronouncing.readthedocs.io/): syllables and rhymes
- [wordfreq](https://pypi.org/project/wordfreq/): how common a word is
- [spaCy](https://spacy.io/usage/linguistic-features): reading the grammar of my poems
- [multiprocessing](https://docs.python.org/3/library/multiprocessing.html): running the season islands on separate cores
- [matplotlib](https://matplotlib.org/): the graphs

### The math

**Tournament selection.** To pick a parent, the program grabs 3 poems at random and keeps the best one. Good poems win most of the time, but weaker ones still get a chance sometimes, so the population doesn't all turn into copies of one poem. That's what my hill climber in Project I was missing: it only ever followed the one best path, so it got stuck.

**Amdahl's law.** More cores doesn't mean proportionally faster, because some of the program can only run one step at a time. The formula is `speedup = 1 / ((1 − p) + p/n)`, where *p* is the part that can run in parallel and *n* is the number of cores. My season islands ran 1.27× faster on 2 cores, which means only about 43% of the program ran in parallel. The rest was migration, which happens one step at a time.

### Where I learned this
- **DCS 340:** lectures, class discussions and notebooks on genetic algorithms, selection, crossover, mutation, island models and parallel computing
- **My own notebooks:** Project I (`Python tests`) and Project II (`01_manager_workers.ipynb`, `02_islands.ipynb`, `03_cellular_grid.ipynb`)
- A. E. Eiben & J. E. Smith, *Introduction to Evolutionary Computing* (Springer), for the vocabulary (representation, selection pressure, elitism, island models)

### AI assistance
I used Claude (Anthropic) to help write the code and build the website, and we spent days testing and debugging it together. The idea, the poems and the decisions about what makes a good poem are mine.

## 6. Reflection

This is easily the most unique project I've ever done. When I wrote the proposal I honestly wasn't sure if it made sense, or if a computer could write a poem at all, let alone one I'd want to read. The idea came from putting two parts of my coursework together. I used my own poems, the ones I've been writing and performing for years, as the examples and the inspiration, so every time the program got something wrong in its own way, it was getting me wrong. That made me especially care about fixing it and making sure it works as intended.

I learn by building something and watching it break. The first versions scored a perfect 1.00 on lines like "think i haggle," and figuring out why taught me more about grammar, and about my own writing, than a definition did. Writing a fitness function forced me to say out loud what I actually value in a poem. The biggest lesson was that a score is not the same as quality. The judge can count rhymes and score a poem a 0, but that's okay, because not all poems have to rhyme. Poetry is about having that freedom of choice, and a lot of it is nuanced and subjective.

Overall, I wanted this project to be educational and fun: something I can show a younger sibling or a classmate, and watch them click Evolve and learn while they play and create. This class taught me a lot about different ways to connect ideas, and how concepts from one area, like evolution, can open up something completely different, like poetry.
