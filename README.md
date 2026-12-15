# 🎄 Advent of Code 2026

![](https://img.shields.io/badge/day%20📅-15-blue)
![](https://img.shields.io/badge/days%20completed-8-red)
![](https://img.shields.io/badge/stars%20⭐-17-yellow)

## 🕹️ Commands

| Command                             | What it does                                      |
| ----------------------------------- | ------------------------------------------------- |
| `pnpm init-day 3`                   | Scaffold Day 3 and download its Input             |
| `pnpm init-day 3 --shared`          | Same, plus `shared.ts` (and its `shared.test.ts`) |
| `pnpm example 3 1 42`               | Add an Example to Day 3 Puzzle 1 (paste, Ctrl-D)  |
| `pnpm example 3 1 42 -i abc`        | Same, Example given inline                        |
| `pnpm example 3 shared 42 99`       | Example for both Puzzles, with both answers       |
| `pnpm solve`                        | Run every Day, with a timing summary              |
| `pnpm solve 3` / `pnpm solve 3 1`   | Run Day 3 / only Puzzle 1 of Day 3                |
| `pnpm solve --force`                | Also run slow Puzzles (see below)                 |
| `pnpm solve 3 1 --example`          | Run against the Examples instead of the Input     |
| `pnpm test [day] [part]`            | Check Examples, answers and the Day's unit tests  |
| `pnpm watch 3 1`                    | Same as `pnpm test 3 1 --watch`                   |
| `pnpm readme`                       | Regenerate the Day log below                      |
| `pnpm typecheck`                    | Type-check with tsc                               |
| `pnpm lint` / `pnpm lint:fix`       | Lint with oxlint                                  |
| `pnpm format` / `pnpm format:check` | Format with oxfmt                                 |

`pnpm solve` skips a Puzzle whose last time in `timings.json` is above `slowThresholdMs` in
`aoc.config.json`. A slow Puzzle runs only when named (`pnpm solve 3 2`) or with `--force`, which
also records its new time, so a sped-up solution rejoins the plain run. Examples (`--example`) are
never skipped.

## 📁 Layout

```
src/days/03/input.txt             personal Input (gitignored, auto-downloaded)
src/days/03/shared.ts             optional (init-day --shared): code shared by both Puzzles
src/days/03/shared.test.ts        optional: unit tests for it (any *.test.ts in the Day runs)
src/days/03/part1/solution.ts     export default function solve(input)
src/days/03/part1/solution.test.ts  optional: unit tests run only for Puzzle 1 (pnpm test 3 1)
src/days/03/example.txt           shared Example: counts for both Puzzles
src/days/03/part1/example.answer.txt   its answer for Puzzle 1 (part2/ has Puzzle 2's)
src/days/03/part1/example2.txt    Example for Puzzle 1 only (a Puzzle's own wins on a name clash)
src/days/03/part1/example2.answer.txt  … each example<suffix>.txt paired with example<suffix>.answer.txt
src/days/03/part1/answer.txt      optional: real answer once AoC accepted it (gitignored)
```

Shared code is imported through aliases (`package.json` → `imports`), not relative paths:

```ts
import { ensureInput } from '#lib/aoc.ts';
import { lines, grid } from '#utils';
```

## 🌋 Challenges

<!-- days:start -->

### 🏚️ [Day 1: Dusty Shed](https://adventofcode.com/2026/day/1)

```zsh
pnpm solve 1
```

| Puzzle | Time    |
| ------ | ------- |
| 1      | 0.25 ms |
| 2      | 0.24 ms |

### 🤖 [Day 2: Fulminating Farmland](https://adventofcode.com/2026/day/2)

```zsh
pnpm solve 2
```

| Puzzle | Time    |
| ------ | ------- |
| 1      | 0.08 ms |
| 2      | 0.21 ms |

### 🌲 [Day 3: Foggy Forest](https://adventofcode.com/2026/day/3)

```zsh
pnpm solve 3
```

| Puzzle | Time    |
| ------ | ------- |
| 1      | 27.9 ms |
| 2      | 20.37 s |

### 🖨️ [Day 4: Perilous Pier](https://adventofcode.com/2026/day/4)

```zsh
pnpm solve 4
```

| Puzzle | Time    |
| ------ | ------- |
| 1      | 0.88 ms |
| 2      | 20.0 ms |

### 🎶 [Day 5: Rhythmic Factory](https://adventofcode.com/2026/day/5)

```zsh
pnpm solve 5
```

| Puzzle | Time    |
| ------ | ------- |
| 1      | 0.18 ms |
| 2      | 6.78 ms |

### 💡 [Day 6: Obscured Airfield](https://adventofcode.com/2026/day/6)

```zsh
pnpm solve 6
```

| Puzzle | Time    |
| ------ | ------- |
| 1      | 14.2 ms |
| 2      | 62.5 ms |

### 🗺️ [Day 7: Lava Flows](https://adventofcode.com/2026/day/7)

```zsh
pnpm solve 7
```

| Puzzle | Time     |
| ------ | -------- |
| 1      | 0.25 ms  |
| 2      | 280.1 ms |

### 🔑 [Day 8: Word Pass](https://adventofcode.com/2026/day/8)

```zsh
pnpm solve 8
```

| Puzzle | Time    |
| ------ | ------- |
| 1      | 0.02 ms |
| 2      | 0.44 ms |

### [Day 9: Peaceful Parlor](https://adventofcode.com/2026/day/9)

```zsh
pnpm solve 9
```

| Puzzle | Time     |
| ------ | -------- |
| 1      | 343.2 ms |
| 2      | -        |

<!-- days:end -->
