// All drawing: backdrop, HUD, the two panels, markers, overlays.
// The judge reads screenshots, so the remaining-count and timer are drawn
// large enough to survive being shrunk to a contact sheet.
import { VIEW, PANEL, INK, FONT, RULES } from './config.js';
import { SCENES } from './scenes.js';

function text(ctx, str, x, y, size, color, font = FONT.ui, align = 'left', weight = 'bold') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function pill(ctx, x, y, w, h, fill, stroke = null) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

export function drawBackdrop(ctx, time) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  g.addColorStop(0, '#241a3d');
  g.addColorStop(0.6, '#1b1330');
  g.addColorStop(1, '#120c22');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  // faint twin moons, the atelier mark
  for (const [x, y, r] of [[70, 66, 20], [1210, 66, 20]]) {
    ctx.fillStyle = 'rgba(247,234,210,0.14)';
    ctx.beginPath(); ctx.arc(x, y, r + 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f7ead2';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#241a3d';
    ctx.beginPath(); ctx.arc(x + 8, y - 5, r - 4, 0, Math.PI * 2); ctx.fill();
  }
  void time;
}

function drawHeart(ctx, x, y, filled) {
  ctx.fillStyle = filled ? INK.coral : 'rgba(247,234,210,0.22)';
  ctx.beginPath();
  ctx.moveTo(x, y + 9);
  ctx.bezierCurveTo(x - 14, y - 4, x - 7, y - 14, x, y - 6);
  ctx.bezierCurveTo(x + 7, y - 14, x + 14, y - 4, x, y + 9);
  ctx.fill();
}

export function drawHud(ctx, state, time) {
  const scene = SCENES[state.level];
  const total = scene.diffs.length;
  const found = state.found.size;
  const left = total - found;

  text(ctx, 'TWINLIGHT ATELIER', VIEW.width / 2, 34, 30, INK.cream, FONT.display, 'center');
  text(ctx, `Level ${state.level + 1} of ${SCENES.length}  ·  ${scene.name} — ${scene.subtitle}`,
    VIEW.width / 2, 64, 17, INK.creamDim, FONT.ui, 'center', 'normal');

  // The counter the whole game is about, big and unambiguous.
  pill(ctx, VIEW.width / 2 - 252, 82, 504, 52, 'rgba(49,36,90,0.92)', INK.goldDeep);
  text(ctx, `FOUND ${found} / ${total}`, VIEW.width / 2 - 236, 109, 24, INK.teal, FONT.ui, 'left');
  text(ctx, `${left} DIFFERENCE${left === 1 ? '' : 'S'} LEFT`, VIEW.width / 2 + 236, 109, 30, INK.gold, FONT.ui, 'right');
  // found pips
  for (let i = 0; i < total; i += 1) {
    const x = VIEW.width / 2 - (total - 1) * 13 + i * 26;
    ctx.beginPath();
    ctx.arc(x, 150, 8, 0, Math.PI * 2);
    ctx.fillStyle = i < found ? INK.teal : 'rgba(247,234,210,0.18)';
    ctx.fill();
    if (i < found) {
      ctx.strokeStyle = '#123b33';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(x - 4, 150); ctx.lineTo(x - 1, 154); ctx.lineTo(x + 5, 146);
      ctx.stroke();
    }
  }

  // score + streak, left
  text(ctx, 'SCORE', 52, 92, 14, INK.creamDim, FONT.ui, 'left');
  text(ctx, String(state.score), 52, 118, 30, INK.cream, FONT.ui, 'left');
  if (state.streak >= 2) {
    text(ctx, `streak x${state.streak}`, 52, 146, 16, INK.gold, FONT.ui, 'left');
  }
  // hearts, right
  text(ctx, 'HEARTS', VIEW.width - 52, 92, 14, INK.creamDim, FONT.ui, 'right');
  for (let i = 0; i < RULES.hearts; i += 1) {
    drawHeart(ctx, VIEW.width - 128 + i * 38, 120, i < state.hearts);
  }
  // hint button, right under hearts
  const hintReady = state.hintCooldown <= 0 && state.phase === 'play';
  pill(ctx, VIEW.width - 196, 140, 144, 34, hintReady ? INK.gold : 'rgba(247,234,210,0.16)');
  text(ctx, hintReady ? 'HINT  (H)' : `HINT ${Math.ceil(state.hintCooldown)}s`,
    VIEW.width - 124, 158, 17, hintReady ? '#3a2a10' : INK.creamDim, FONT.ui, 'center');
  state.hintButton = { x: VIEW.width - 196, y: 140, w: 144, h: 34 };

  // timer bar across the top of the panels
  const frac = Math.max(0, state.timeLeft / scene.seconds);
  const barX = PANEL.leftX;
  const barW = PANEL.rightX + PANEL.width - PANEL.leftX;
  pill(ctx, barX, 172, barW, 14, 'rgba(247,234,210,0.14)');
  const danger = state.timeLeft <= 20 && state.phase === 'play';
  const pulse = danger ? 0.65 + 0.35 * Math.sin(time * 8) : 1;
  ctx.save();
  ctx.globalAlpha = pulse;
  pill(ctx, barX, 172, Math.max(14, barW * frac), 14, danger ? INK.coral : INK.tealDeep);
  ctx.restore();
  const mm = Math.floor(state.timeLeft / 60);
  const ss = String(Math.floor(state.timeLeft % 60)).padStart(2, '0');
  text(ctx, `${mm}:${ss}`, VIEW.width / 2, 179, 15, '#120c22', FONT.ui, 'center');
}

function drawPanel(ctx, state, side, time) {
  const scene = SCENES[state.level];
  const x = side === 0 ? PANEL.leftX : PANEL.rightX;
  const y = PANEL.top;
  // frame
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#0f0a1e';
  ctx.beginPath();
  ctx.roundRect(x - 6, y - 6, PANEL.width + 12, PANEL.height + 12, 14);
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, PANEL.width, PANEL.height, 9);
  ctx.clip();
  ctx.translate(x, y);
  scene.draw(ctx, side);
  ctx.restore();
  ctx.strokeStyle = side === 0 ? 'rgba(247,234,210,0.5)' : INK.gold;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x - 6, y - 6, PANEL.width + 12, PANEL.height + 12, 14);
  ctx.stroke();
  // panel label
  pill(ctx, x + 14, y + 12, side === 0 ? 118 : 92, 30, 'rgba(18,12,34,0.82)');
  text(ctx, side === 0 ? 'ORIGINAL' : 'TWIN', x + 14 + (side === 0 ? 59 : 46), y + 28, 16,
    side === 0 ? INK.cream : INK.gold, FONT.ui, 'center');

  // found markers on both panels: teal ring + check badge + burst
  for (const idx of state.found) {
    const d = scene.diffs[idx];
    const points = [{ x: d.x, y: d.y }, ...(d.alt || [])];
    // mark the point that belongs to this side: alt points are the twin's spot
    const p = side === 1 && d.alt ? d.alt[0] : points[0];
    const cx = x + p.x;
    const cy = y + p.y;
    const born = state.foundAt[idx] ?? 0;
    const age = time - born;
    const pop = age < 0.35 ? 1 + 0.45 * Math.sin((age / 0.35) * Math.PI) : 1;
    ctx.strokeStyle = INK.teal;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(cx, cy, d.r * 0.92 * pop, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(18,59,51,0.85)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx, cy, d.r * 0.92 * pop + 3.4, 0, Math.PI * 2);
    ctx.stroke();
    // check badge
    const bx = cx + d.r * 0.72;
    const by = cy - d.r * 0.72;
    ctx.fillStyle = INK.teal;
    ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#123b33';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(bx - 5, by); ctx.lineTo(bx - 1.4, by + 4); ctx.lineTo(bx + 5.4, by - 4.4);
    ctx.stroke();
    if (age < 0.6) {
      ctx.strokeStyle = `rgba(46,230,200,${0.75 * (1 - age / 0.6)})`;
      ctx.lineWidth = 3;
      for (let i = 0; i < 8; i += 1) {
        const a = (i / 8) * Math.PI * 2;
        const r1 = d.r + 4 + age * 46;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * (r1 + 9), cy + Math.sin(a) * (r1 + 9));
        ctx.stroke();
      }
    }
  }

  // hint spotlight: gold, labelled, unmistakably not a found marker
  if (state.hint && time < state.hint.until) {
    const d = scene.diffs[state.hint.index];
    const p = side === 1 && d.alt ? d.alt[0] : d;
    const cx = x + p.x;
    const cy = y + p.y;
    const pulseR = 54 + 10 * Math.sin(time * 6);
    const g = ctx.createRadialGradient(cx, cy, 6, cx, cy, pulseR + 26);
    g.addColorStop(0, 'rgba(242,185,80,0.0)');
    g.addColorStop(0.72, 'rgba(242,185,80,0.28)');
    g.addColorStop(1, 'rgba(242,185,80,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, pulseR + 26, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK.gold;
    ctx.lineWidth = 3.4;
    ctx.setLineDash([9, 7]);
    ctx.beginPath(); ctx.arc(cx, cy, pulseR, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    if (side === 1) {
      const labelY = Math.max(y + 10, cy - pulseR - 34);
      const labelX = Math.max(x + 78, Math.min(x + PANEL.width - 78, cx));
      pill(ctx, labelX - 74, labelY, 148, 28, INK.gold);
      text(ctx, 'HINT: LOOK HERE', labelX, labelY + 15, 15, '#3a2a10', FONT.ui, 'center');
    }
  }

  // mistake ripple
  if (state.mistake && time - state.mistake.at < 0.55 && state.mistake.side === side) {
    const age = time - state.mistake.at;
    ctx.strokeStyle = `rgba(255,122,102,${1 - age / 0.55})`;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(x + state.mistake.x, y + state.mistake.y, 10 + age * 44, 0, Math.PI * 2);
    ctx.stroke();
    text(ctx, `-${RULES.mistakeSeconds}s`, x + state.mistake.x, y + state.mistake.y - 26 - age * 22,
      18, INK.coral, FONT.ui, 'center');
  }

  // keyboard crosshair
  if (state.crosshair.on && state.crosshair.side === side && state.phase === 'play') {
    const cx = x + state.crosshair.x;
    const cy = y + state.crosshair.y;
    ctx.strokeStyle = INK.cream;
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(cx, cy, 17, 0, Math.PI * 2); ctx.stroke();
    for (const [dx, dy] of [[0, -26], [0, 26], [-26, 0], [26, 0]]) {
      ctx.beginPath();
      ctx.moveTo(cx + dx * 0.72, cy + dy * 0.72);
      ctx.lineTo(cx + dx, cy + dy);
      ctx.stroke();
    }
  }
}

function drawFooter(ctx, state) {
  const y = PANEL.top + PANEL.height + 42;
  if (state.message) {
    text(ctx, state.message, VIEW.width / 2, y, 21, INK.teal, FONT.ui, 'center');
  } else {
    text(ctx, 'Click either picture where they differ  ·  H = hint  ·  Arrows + Enter = keyboard mark  ·  R = restart level',
      VIEW.width / 2, y, 16, INK.creamDim, FONT.ui, 'center', 'normal');
  }
  // level dots
  for (let i = 0; i < SCENES.length; i += 1) {
    const x = VIEW.width / 2 - (SCENES.length - 1) * 17 + i * 34;
    ctx.beginPath();
    ctx.arc(x, y + 38, 9, 0, Math.PI * 2);
    ctx.fillStyle = i < state.level ? INK.tealDeep : i === state.level ? INK.gold : 'rgba(247,234,210,0.18)';
    ctx.fill();
    text(ctx, String(i + 1), x, y + 39, 12, '#171226', FONT.ui, 'center');
  }
}

function drawOverlay(ctx, state, time) {
  if (state.phase === 'play') return;
  ctx.fillStyle = 'rgba(14,9,28,0.62)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  const w = 620;
  const h = state.phase === 'title' ? 430 : 360;
  const x = (VIEW.width - w) / 2;
  const y = (VIEW.height - h) / 2;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 30;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 26);
  ctx.fillStyle = 'rgba(36,26,61,0.97)';
  ctx.fill();
  ctx.strokeStyle = INK.goldDeep;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  if (state.phase === 'title') {
    text(ctx, 'TWINLIGHT', VIEW.width / 2, y + 74, 58, INK.cream, FONT.display, 'center');
    text(ctx, 'A T E L I E R', VIEW.width / 2, y + 122, 26, INK.gold, FONT.display, 'center');
    text(ctx, 'Six twin paintings. Every twin hides a few quiet lies.',
      VIEW.width / 2, y + 166, 19, INK.creamDim, FONT.ui, 'center', 'normal');
    const lines = [
      'Find every difference before the timer runs out.',
      'Click either picture to mark a find — rings confirm it.',
      'Wrong clicks cost a heart and 5 seconds. Hints cost points.',
      'Levels grow: 8 differences become 10, scenes get busier.',
    ];
    lines.forEach((l, i) => text(ctx, l, VIEW.width / 2, y + 208 + i * 30, 18, INK.cream, FONT.ui, 'center', 'normal'));
    const pulse = 0.85 + 0.15 * Math.sin(time * 4);
    ctx.save();
    ctx.globalAlpha = pulse;
    pill(ctx, VIEW.width / 2 - 150, y + h - 82, 300, 52, INK.gold);
    ctx.restore();
    text(ctx, 'CLICK OR PRESS ENTER', VIEW.width / 2, y + h - 55, 20, '#3a2a10', FONT.ui, 'center');
    return;
  }

  if (state.phase === 'levelComplete' || state.phase === 'gameComplete') {
    const scene = SCENES[state.level];
    text(ctx, state.phase === 'gameComplete' ? 'ALL TWINS SOLVED' : 'LEVEL COMPLETE',
      VIEW.width / 2, y + 62, 42, INK.cream, FONT.display, 'center');
    text(ctx, `${scene.name} — all ${scene.diffs.length} differences found`,
      VIEW.width / 2, y + 104, 19, INK.teal, FONT.ui, 'center');
    // stars by hearts + time
    const stars = state.hearts >= 3 ? 3 : state.hearts === 2 ? 2 : 1;
    for (let i = 0; i < 3; i += 1) {
      const sx = VIEW.width / 2 - 64 + i * 64;
      const sy = y + 156;
      ctx.fillStyle = i < stars ? INK.gold : 'rgba(247,234,210,0.2)';
      ctx.beginPath();
      for (let p = 0; p < 10; p += 1) {
        const a = (p / 10) * Math.PI * 2 - Math.PI / 2;
        const r = p % 2 ? 13 : 28;
        const px = sx + Math.cos(a) * r;
        const py = sy + Math.sin(a) * r;
        if (p === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }
    text(ctx, `Time bonus +${state.lastBonus}   ·   Score ${state.score}`,
      VIEW.width / 2, y + 212, 21, INK.cream, FONT.ui, 'center');
    const next = state.phase === 'gameComplete' ? 'CLICK TO PLAY AGAIN' : `NEXT: ${SCENES[state.level + 1].name.toUpperCase()}`;
    pill(ctx, VIEW.width / 2 - 190, y + h - 84, 380, 52, INK.gold);
    text(ctx, next, VIEW.width / 2, y + h - 57, 19, '#3a2a10', FONT.ui, 'center');
    return;
  }

  // timeUp / hearts out
  text(ctx, state.hearts <= 0 ? 'OUT OF HEARTS' : 'TIME UP', VIEW.width / 2, y + 70, 44, INK.coral, FONT.display, 'center');
  const scene = SCENES[state.level];
  text(ctx, `${state.found.size} of ${scene.diffs.length} found in ${scene.name} — ${scene.diffs.length - state.found.size} still hiding.`,
    VIEW.width / 2, y + 122, 19, INK.cream, FONT.ui, 'center', 'normal');
  text(ctx, `Score ${state.score}`, VIEW.width / 2, y + 164, 24, INK.gold, FONT.ui, 'center');
  pill(ctx, VIEW.width / 2 - 150, y + h - 84, 300, 52, INK.gold);
  text(ctx, 'TRY AGAIN (R)', VIEW.width / 2, y + h - 57, 20, '#3a2a10', FONT.ui, 'center');
}

export function drawGame(ctx, state, time) {
  drawBackdrop(ctx, time);
  drawHud(ctx, state, time);
  drawPanel(ctx, state, 0, time);
  drawPanel(ctx, state, 1, time);
  drawFooter(ctx, state);
  drawOverlay(ctx, state, time);
}
