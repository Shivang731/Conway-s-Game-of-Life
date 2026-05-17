#!/usr/bin/env node
// Conway's Game of Life — node life.js, Ctrl+C to quit

const W = 60;
const H = 30;
const TICK_MS = 80;

const idx = (x, y) => y * W + x;
const mkGrid = () => new Uint8Array(W * H);

function randomSeed(grid) {
  for (let i = 0; i < grid.length; i++)
    grid[i] = Math.random() < 0.3 ? 1 : 0;
}

function step(curr, next) {
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let n = 0;

      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          n += curr[idx((x + dx + W) % W, (y + dy + H) % H)];
        }
      }

      const alive = curr[idx(x, y)];
      next[idx(x, y)] = alive ? (n === 2 || n === 3 ? 1 : 0) : (n === 3 ? 1 : 0);
    }
  }
}

function render(grid, gen) {
  const lines = ['\x1b[H'];

  for (let y = 0; y < H; y++) {
    let row = '';
    for (let x = 0; x < W; x++)
      row += grid[idx(x, y)] ? '\x1b[32m██\x1b[0m' : '  ';
    lines.push(row);
  }

  lines.push(`\x1b[90m  gen ${String(gen).padStart(5)} · ${W}×${H} · Ctrl+C to quit\x1b[0m`);
  process.stdout.write(lines.join('\n'));
}

function run() {
  let curr = mkGrid();
  let next = mkGrid();

  randomSeed(curr);

  process.stdout.write('\x1b[2J\x1b[?25l');
  process.on('exit', () => process.stdout.write('\x1b[?25h'));
  process.on('SIGINT', () => process.exit(0));

  let gen = 0;

  const tick = () => {
    render(curr, gen++);
    step(curr, next);
    [curr, next] = [next, curr];
    setTimeout(tick, TICK_MS);
  };

  tick();
}

run();
