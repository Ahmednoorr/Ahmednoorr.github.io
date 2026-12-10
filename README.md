# Ahmednoor Hassan · Portfolio

## Featured: Evolving Poems

*DCS 340 Evolutionary Computing · Project III (Choose Your Own Adventure) · Bates College*

**▶ Live site:** https://ahmednoorr.github.io

**▶ Python project (parallel island model + experiments):** the [`haiku-ga`](haiku-ga) folder

This repository holds my portfolio website and my DCS projects. The main piece is a set of **genetic algorithms that write poems**, running live in the browser:

| Lab | What evolves | Themes |
|---|---|---|
| **Haiku** | 3 lines, 5-7-5 syllables | winter · spring · summer · autumn |
| **Sonnet** | 14 lines of 10 syllables, rhyming ABAB CDCD EFEF GG | love · time · sea · night |
| **Limerick** | 5 lines (8-8-5-5-8), rhyming AABBA | animals · food · school · travel |
| **Random poem** | 3–6 lines built from **phrases of my own poems**, rewarded for fresh, unusual rhymes | n/a |
| **Scorecard** | the program runs the same tests on **my own 8 poems** and guesses each one’s form | n/a |

The site also has a home page, an about page, a projects page I can keep adding to, a poetry page explaining nine poetic forms with famous examples, and my 8-Queens notebooks.

---

## The question behind the project

Can **evolution**, with nothing but a score, produce poems that follow real poetic rules (syllables, rhyme schemes, themes) and still make some sense?
And if the computer can measure those rules, what does it see when it measures **my** poems?

---

## How it fits the evolutionary computing model

Every lab uses the **same** genetic algorithm (the `GA` object, Part 1 of the evolutionary code). Only three things change per lab: what a random poem looks like, how it’s scored, and how it mutates.

| EC idea | Plain-English meaning | In my code |
|---|---|---|
| **Individual / genome** | one guess | a poem = a list of lines; each line = a list of words (or phrases) |
| **Population** | all guesses at once | 60–100 poems |
| **Fitness** | a score from 0 to 1 | each lab’s `score()` function (table below) |
| **Selection** | choosing parents | `GA.tournament`: pick 3 at random, the best becomes a parent |
| **Crossover** | mixing two parents | `GA.crossover`: each line comes from one parent or the other |
| **Mutation** | a small random change | swap / add / remove a word; plus the special mutations below |
| **Elitism** | never lose the best | `GA.step` copies the best 2 poems unchanged |
| **Generation** | one round of all of the above | `GA.step`, repeated hundreds of times |

### What each lab rewards (its fitness function)

| Lab | Fitness |
|---|---|
| Haiku | 40% 5-7-5 syllables · 30% grammar (word pairs like “cold snow”) · 15% season words · 15% no repeats |
| Sonnet | 25% 10 syllables · 25% rhyme scheme · 30% makes sense · 10% theme · 10% no repeats |
| Limerick | 25% 8-8-5-5-8 · 25% rhyme scheme · 30% makes sense · 10% theme · 10% no repeats |
| Random poem | 40% fresh rhyme · 35% flows like my lines · 10% line length · 15% new, not copied |

### Techniques I added, and why

- **“Makes sense” with step-by-step credit.** A line is read like a sentence: *who* (0.35) + *did* (0.3) + *what/where* (0.35). Without partial credit, a line has to jump from nonsense straight to a full sentence, which almost never happens by chance. My first limerick version got stuck at about 0.76 until I added this.
- **Seeding (sonnet, limerick).** The first population starts from random *sentence shapes* (e.g. `the ___ ___ sleeps beneath a ___`) filled with random words. That took the sonnet’s “makes sense” score from 0.66 to about 1.00.
- **Same-type mutation.** Swap a noun for a noun, a verb for a verb, so a sentence stays grammatical while other parts improve.
- **Rhyme-seeking mutation.** Replace a line’s last word with a word that rhymes with its partner line. Rhymes then appear much faster than by random swapping.
- **Fresh rhymes (random poem).** Rhyming two *everyday* words (Zipf frequency ≥ 5, like *me / see*) earns only 40% credit; rich rhymes with 2+ vowel sounds (*compliance / defiance*) get a bonus.

---

## What's in this repository

| Path | What it is |
|---|---|
| **`index.html`** | **My whole website in one file** (live at https://ahmednoorr.github.io). Pages: Home · About · Projects · Evolving Poems (tabs: Haiku · Sonnet · Limerick · Random poem · How it works · My poems, tested) · Poetry · 8-Queens. The evolutionary code is in the last `<script>`; search for **PART 1** to find the shared genetic algorithm. |
| **`portfolio-site/`** | **The same website split into separate, easier-to-read files**: `poetry-lab.js` (all the evolutionary code, in 9 commented parts), `words.js`, `my-poems.js`, `style.css`, one HTML file per page, and the Python scripts that build the word lists (`build_words.py`, `build_poem_data.py`). |
| **`haiku-ga/`** | **The Python project**: a parallel genetic algorithm that evolves haiku on four season "islands," each on its own CPU core, plus the experiments, graphs and results. Has its own README. |
| **`parallel-evolutionary-algorithms/`** | My three DCS 340 notebooks on parallel genetic algorithms for the 8-Queens puzzle (manager & workers, islands, cellular grid). |
| `Ahmed_dcs109_final_rcv.ipynb` | My DCS 109 final project notebook |
| `Python tests` | Tests for optimization algorithms (DCS 340, earlier in the semester) |

### Run it yourself
- **The website:** open `index.html` in any browser. Nothing to install.
- **The Python project:** `cd haiku-ga`, `pip install matplotlib`, then `python haiku_ga.py` (one island) or `python experiments.py` (all experiments and graphs).
- **Rebuild the word lists:** `cd portfolio-site`, `pip install pronouncing wordfreq`, then `python build_words.py` and `python build_poem_data.py`.

---

## What I found

- **Syllables and rhyme are easy for evolution; meaning is hard.** Every lab reaches perfect line lengths and rhyme schemes within a few hundred generations. Grammar was the slowest score to improve until I changed how it’s scored (step-by-step credit) and where evolution starts (seeding).
- **Representation matters.** The random poem lab, which uses *phrases* from my poems instead of single words, produces the most human-sounding lines (*“how i stand in compliance / … / with absolutely zero defiance”*), because each phrase already makes sense.
- **The scorecard recognized the form of all 8 of my poems** from patterns alone: the repeated end word of my ghazal, the woven lines of my pantoum “Sigil,” the single rhyme sound of “Unbroken,” and the refrain of “Dear Mama.”
- **From the Python project:** two cores ran 1.42× faster than one (not 2×, because of the serial migration step, i.e. Amdahl’s law). Swapping poems between season islands did not raise quality (≈ 0.98), but heavy swapping blended the seasons: theme purity fell from 0.90 to 0.82, and the islands’ word lists became 10× more similar.

## Limitations
- The program checks grammar *patterns*, not meaning: “my holy vow embraces with my heart” passes.
- It counts syllables but not stress, so it can’t check iambic pentameter.
- Rhymes are exact sound matches from the dictionary; it can’t hear an accent or a clever slant rhyme the way a person can.
- Parts of speech and themes were chosen by hand, which limits how big the word list can grow.

## GenAI disclosure
*(Write this in your own words before submitting. Describe which parts you used Claude for, such as planning, generating reference code, the website and README drafts, and what you did yourself: your poems, the idea, choosing themes, testing, presenting, and the changes you made after professor feedback.)*
