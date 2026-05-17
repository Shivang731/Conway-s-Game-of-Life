# Conway's Game of Life — Terminal (Node.js)

A minimal terminal implementation of Conway's Game of Life, written as part of the RISC-V High Precision Code Base challenge for LFX.

## Run

```bash
node life.js
```

Requires Node.js 14+. No dependencies.

## Controls

| Key    | Action |
|--------|--------|
| Ctrl+C | Quit   |

## How it works

The grid is a flat `Uint8Array` of `W × H` cells. Each tick, every cell checks its 8 neighbours and applies the B3/S23 ruleset:

- A live cell with 2 or 3 neighbours survives
- A dead cell with exactly 3 neighbours becomes alive
- All other cells die or stay dead

The grid wraps toroidally — edges connect to the opposite side.

Two buffers are swapped each generation to avoid allocation in the hot path. Rendering is a single `stdout.write` per frame using ANSI escape codes to prevent flicker.

## Iteration

`step()` iterates every cell on the grid each generation — O(W × H) per tick. The neighbour count loop is an explicit 3×3 walk, skipping the center cell.

## Notes

Grid size and tick speed are constants at the top of the file (`W`, `H`, `TICK_MS`).
