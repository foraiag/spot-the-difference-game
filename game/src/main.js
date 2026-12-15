// Twinlight Atelier — game state, input and the main loop.
// ?shot=cover|greenhouse|market|complete stages deterministic screenshot
// scenes by playing the real rules forward (marking real differences).
import { VIEW, PANEL, RULES } from './config.js';
import { SCENES } from './scenes.js';
import { drawGame } from './render.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');

const state = {
  phase: 'title', // title | play | levelComplete | gameComplete | over
  level: 0,
  found: new Set(),
  foundAt: {},
  hearts: RULES.hearts,
  score: 0,
  streak: 0,
  timeLeft: SCENES[0].seconds,
  hint: null,
  hintCooldown: 0,
  mistake: null,
  message: '',
  messageUntil: 0,
  lastBonus: 0,
  crosshair: { on: false, side: 1, x: PANEL.width / 2, y: PANEL.height / 2 },
  hintButton: null,
  startedAt: 0,
};

let now = performance.now() / 1000;
let lastTick = now;

function startLevel(level, keepScore = true) {
  state.level = level;
  state.found = new Set();
  state.foundAt = {};
  state.hearts = RULES.hearts;
  state.streak = 0;
  state.timeLeft = SCENES[level].seconds;
  state.hint = null;
  state.hintCooldown = 0;
  state.mistake = null;
  state.message = '';
  if (!keepScore) state.score = 0;
  state.phase = 'play';
  state.startedAt = now;
}

function say(message, seconds = 2.4) {
  state.message = message;
  state.messageUntil = now + seconds;
}

function markAt(side, px, py) {
  if (state.phase !== 'play') return;
  const scene = SCENES[state.level];
  let hit = -1;
  let hitDist = Infinity;
  scene.diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const points = [{ x: d.x, y: d.y }, ...(d.alt || [])];
    for (const p of points) {
      const dist = Math.hypot(px - p.x, py - p.y);
      if (dist <= d.r + 8 && dist < hitDist) { hit = i; hitDist = dist; }
    }
  });
  if (hit >= 0) {
    state.found.add(hit);
    state.foundAt[hit] = now;
    state.streak += 1;
    const gained = RULES.findPoints + (state.streak - 1) * RULES.streakBonus;
    state.score += gained;
    if (state.hint && state.hint.index === hit) state.hint = null;
    sfx.find(state.streak);
    const left = scene.diffs.length - state.found.size;
    say(left === 0 ? 'That was the last one!' : `${scene.diffs[hit].label}  (+${gained})`);
    if (left === 0) {
      state.lastBonus = Math.round(state.timeLeft) * RULES.timeBonusPerSecond;
      state.score += state.lastBonus;
      state.phase = state.level === SCENES.length - 1 ? 'gameComplete' : 'levelComplete';
      sfx.win();
    }
  } else {
    state.hearts -= 1;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - RULES.mistakeSeconds);
    state.mistake = { side, x: px, y: py, at: now };
    sfx.miss();
    say(state.hearts > 0 ? `Nothing there — ${state.hearts} heart${state.hearts === 1 ? '' : 's'} left` : 'Out of hearts!');
    if (state.hearts <= 0 || state.timeLeft <= 0) {
      state.phase = 'over';
      sfx.lose();
    }
  }
}

function useHint() {
  if (state.phase !== 'play' || state.hintCooldown > 0) return;
  const scene = SCENES[state.level];
  const remaining = scene.diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!remaining.length) return;
  const index = remaining[Math.floor(Math.random() * remaining.length)];
  state.hint = { index, until: now + 3.2 };
  state.hintCooldown = RULES.hintCooldownSeconds;
  state.score = Math.max(0, state.score - RULES.hintCost);
  state.streak = 0;
  sfx.hint();
  say(`Hint: one difference glows gold  (-${RULES.hintCost})`);
}

function advance() {
  if (state.phase === 'title') { startLevel(0, false); sfx.click(); }
  else if (state.phase === 'levelComplete') { startLevel(state.level + 1); sfx.click(); }
  else if (state.phase === 'gameComplete') { startLevel(0, false); sfx.click(); }
  else if (state.phase === 'over') { startLevel(state.level); sfx.click(); }
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW.width,
    y: ((event.clientY - rect.top) / rect.height) * VIEW.height,
  };
}

canvas.addEventListener('pointerdown', (event) => {
  const p = canvasPoint(event);
  if (state.phase !== 'play') { advance(); return; }
  const b = state.hintButton;
  if (b && p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { useHint(); return; }
  for (const side of [0, 1]) {
    const x = side === 0 ? PANEL.leftX : PANEL.rightX;
    if (p.x >= x && p.x <= x + PANEL.width && p.y >= PANEL.top && p.y <= PANEL.top + PANEL.height) {
      state.crosshair = { on: false, side, x: p.x - x, y: p.y - PANEL.top };
      markAt(side, p.x - x, p.y - PANEL.top);
      return;
    }
  }
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'enter' || key === ' ') {
    if (state.phase !== 'play') { advance(); event.preventDefault(); return; }
    if (state.crosshair.on) {
      markAt(state.crosshair.side, state.crosshair.x, state.crosshair.y);
      event.preventDefault();
    }
    return;
  }
  if (key === 'h') { useHint(); return; }
  if (key === 'r') { startLevel(state.level, state.phase !== 'title'); return; }
  const step = event.shiftKey ? 42 : 16;
  const c = state.crosshair;
  if (key === 'arrowleft') { c.on = true; c.x -= step; if (c.x < 0 && c.side === 1) { c.side = 0; c.x = PANEL.width - 12; } }
  else if (key === 'arrowright') { c.on = true; c.x += step; if (c.x > PANEL.width && c.side === 0) { c.side = 1; c.x = 12; } }
  else if (key === 'arrowup') { c.on = true; c.y -= step; }
  else if (key === 'arrowdown') { c.on = true; c.y += step; }
  else return;
  c.x = Math.max(8, Math.min(PANEL.width - 8, c.x));
  c.y = Math.max(8, Math.min(PANEL.height - 8, c.y));
  event.preventDefault();
});

function tick() {
  now = performance.now() / 1000;
  const dt = Math.min(0.1, now - lastTick);
  lastTick = now;
  if (state.phase === 'play' && !state.frozen) {
    state.timeLeft -= dt;
    if (state.hintCooldown > 0) state.hintCooldown -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.phase = 'over';
      sfx.lose();
    }
  }
  if (state.message && now > state.messageUntil) state.message = '';
  drawGame(ctx, state, now);
  requestAnimationFrame(tick);
}

/** Stage a screenshot scene by marking real differences through the rules. */
function stageShot(name) {
  state.frozen = true;
  const plan = {
    cover: { level: 0, find: [0, 1, 3], timeLeft: 96, score: 1240, streak: 3 },
    greenhouse: { level: 1, find: [0, 1, 2, 4, 7], timeLeft: 121, score: 2680, streak: 2 },
    market: { level: 2, find: [0, 1, 3, 4], timeLeft: 88, score: 3910, streak: 4, hintIndex: 6 },
    complete: { level: 3, find: 'all', timeLeft: 74, score: 5240, streak: 5 },
  }[name];
  if (!plan) return;
  startLevel(plan.level, false);
  state.score = plan.score;
  state.streak = plan.streak;
  state.timeLeft = plan.timeLeft;
  const scene = SCENES[plan.level];
  const finds = plan.find === 'all' ? scene.diffs.map((d, i) => i) : plan.find;
  for (const i of finds) {
    state.found.add(i);
    state.foundAt[i] = now - 2; // settled rings, no burst mid-frame
  }
  if (plan.hintIndex !== undefined) {
    state.hint = { index: plan.hintIndex, until: now + 600 };
    state.message = 'Hint: one difference glows gold';
    state.messageUntil = now + 600;
  } else if (plan.find !== 'all') {
    const last = finds[finds.length - 1];
    state.message = `${scene.diffs[last].label}  (+360)`;
    state.messageUntil = now + 600;
  }
  if (plan.find === 'all') {
    state.lastBonus = Math.round(state.timeLeft) * RULES.timeBonusPerSecond;
    state.phase = 'levelComplete';
  }
}

const params = new URLSearchParams(location.search);
if (params.get('shot')) stageShot(params.get('shot'));
requestAnimationFrame(tick);

// Test hooks for the local bot: read state, mark by diff index, jump levels.
window.__twinlight = {
  state,
  scenes: SCENES.map((s) => ({ id: s.id, name: s.name, diffs: s.diffs.length })),
  startLevel,
  markDiff(i) {
    const d = SCENES[state.level].diffs[i];
    markAt(1, d.x, d.y);
  },
  useHint,
};
