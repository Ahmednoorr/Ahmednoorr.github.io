# Parallel Evolutionary Algorithms · 8-Queens

*DCS 340 – Evolutionary Computing, Bates College · Ahmednoor Hassan*

Three Python notebooks that solve the **8-Queens puzzle** with a genetic algorithm (GA), each one split up across processors in a different way.

> **8-Queens:** place 8 queens on a chessboard so that no two can attack each other.
> A board is stored as a list like `[3, 1, 6, 2, 5, 7, 0, 4]`: the number in position *i* is the row of the queen in column *i*.
> **Fitness** = the number of queen pairs that do *not* attack each other. 28 is perfect.

## Files

| Notebook | Parallel model | The question |
|---|---|---|
| [`01_manager_workers.ipynb`](01_manager_workers.ipynb) | **Manager & workers.** One population; workers score boards at the same time. | Does parallel scoring make it faster? Does it change the answer? |
| [`02_islands.ipynb`](02_islands.ipynb) | **Island model.** 4 separate populations that sometimes send their best boards to the next island in a ring. | How often should islands share? |
| [`03_cellular_grid.ipynb`](03_cellular_grid.ipynb) | **Cellular GA.** 144 boards on a 12 × 12 grid; each breeds only with its neighbors. | How fast do good solutions spread across the grid? |

Each notebook runs top to bottom in Google Colab or Jupyter (*Runtime › Run all*). You only need `numpy` and `matplotlib`.

## What I found

### 01 · Manager & workers: a pure speed trick
| Question | Finding |
|---|---|
| Slow scoring (`COST = 0.005` s per board) | 4 workers: **3.2× faster**; 8 workers: **6.1×** |
| Instant scoring (`COST = 0`) | **No help.** 8 workers were *slower* (0.7×), because starting workers and sending them boards costs more than the scoring itself. |
| Very slow scoring (`COST = 0.05`) | Closest to perfect: **3.3×** with 4 workers, **6.6×** with 8 |
| Does it change the answer? | **No.** 1, 4 and 8 workers all found `[3, 1, 6, 2, 5, 7, 0, 4]` |
| Amdahl's law | About **91–92%** of the program runs in parallel, so the most speedup possible is about **11–12×**, even with unlimited workers. |

### 02 · Islands: changes the search, not just the speed
| `migrate_every` | Final diversity | Solved at generation (3 seeds) |
|---|---|---|
| 1 (share every generation) | 0.08 | 1, 9, 2 |
| 5 | 0.27 | 1, 4, 3 |
| 20 | 0.49 | 1, 4, 3 |
| 999 (basically never) | 0.63 | 1, 4, 3 |

Sharing too often makes every island the same (diversity 0.08). On the harder **16-Queens** board, 4 islands with **no** migration solved **6 of 6** runs, compared with 3 of 6 for one big population and for islands that migrate every 5 generations.

### 03 · Cellular grid: solutions spread like a wave
Good boards spread outward to their neighbors one step per generation. I compared a square 12 × 12 grid with a long, thin 30 × 4 grid; picking the *best* vs. a *random* neighbor; and 4 vs. 8 neighbors. Smaller neighborhoods and random mates spread solutions more slowly but keep more *different* solutions alive.

## Key words
- **Diversity:** how different the boards are from each other (0 = all clones, about 0.875 = completely random).
- **Migration:** islands sending copies of their best boards to another island.
- **Speedup:** time with 1 worker ÷ time with N workers.
- **Amdahl's law:** the parts of a program that can't run in parallel limit the total speedup.
