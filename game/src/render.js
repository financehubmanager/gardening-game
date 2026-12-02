// Everything the player sees, painted on one canvas: the sky and lawn, the season
// calendar and coins in the top bar, the eighteen beds with their crops at four
// growth stages, the seed and harvest inventories and water tank on the right, the
// tool belt along the bottom, and the watering can held at the cursor. No images:
// every plant is drawn from the crop's own colours, so each crop stays recognisable
// at every stage even when the contact sheet shrinks it.
import { CROPS, FIELD, GRID, PANEL, PALETTE, SEASONS, SEASON_DAYS, STAGES, TOOLBAR, WATER } from './config.js';
import { TOOL_HARVEST, TOOL_SEED, TOOL_SHOVEL, TOOL_WATER } from './world.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

const TOOL_NAMES = ['Radish seed', 'Lettuce seed', 'Tomato seed', 'Pumpkin seed', 'Watering can', 'Harvest basket', 'Shovel'];
const TOOL_KEYS = ['1', '2', '3', '4', '5', '6', '7'];

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function leaf(ctx, x, y, len, angle, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(len / 2, 0, len / 2, len / 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** One crop at one growth stage, centred at (cx, baseY) on its bed. */
function drawCrop(ctx, cropIndex, stage, cx, baseY, scale, time) {
  const crop = CROPS[cropIndex];
  if (stage === 0) {
    ctx.fillStyle = '#e8dcc0';
    for (const dx of [-14, 0, 14]) {
      ctx.beginPath();
      ctx.arc(cx + dx * scale, baseY - 6 * scale, 4 * scale, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }
  const sway = Math.sin(time * 1.6 + cx) * 2 * scale;
  if (stage === 1) {
    leaf(ctx, cx, baseY, 26 * scale, -0.7 + sway * 0.01, crop.leaf);
    leaf(ctx, cx, baseY, 26 * scale, -2.4 - sway * 0.01, crop.leaf);
    ctx.strokeStyle = crop.leaf;
    ctx.lineWidth = 3 * scale;
    ctx.beginPath();
    ctx.moveTo(cx, baseY);
    ctx.lineTo(cx + sway, baseY - 16 * scale);
    ctx.stroke();
    return;
  }
  // Stage 2: the plant in full leaf, fruit still small. Stage 3: fruit at full size.
  const big = stage === 3;
  const h = (big ? 46 : 34) * scale;
  ctx.strokeStyle = crop.leaf;
  ctx.lineWidth = 4 * scale;
  ctx.beginPath();
  ctx.moveTo(cx, baseY);
  ctx.quadraticCurveTo(cx + sway, baseY - h * 0.6, cx + sway, baseY - h);
  ctx.stroke();
  leaf(ctx, cx + sway * 0.5, baseY - h * 0.45, 30 * scale, -0.6, crop.leaf);
  leaf(ctx, cx + sway * 0.5, baseY - h * 0.45, 30 * scale, -2.5, crop.leaf);
  leaf(ctx, cx + sway, baseY - h * 0.8, 24 * scale, -1.2, crop.leaf);
  if (cropIndex === 0) {
    // Radish: the red bulb shoulders out of the soil.
    ctx.fillStyle = crop.fruit;
    ellipse(ctx, cx, baseY - (big ? 10 : 4) * scale, (big ? 16 : 10) * scale, (big ? 13 : 8) * scale);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ellipse(ctx, cx - 5 * scale, baseY - (big ? 13 : 6) * scale, 4 * scale, 3 * scale);
  } else if (cropIndex === 1) {
    // Lettuce: a leafy ball.
    ctx.fillStyle = crop.fruit;
    ellipse(ctx, cx, baseY - (big ? 16 : 10) * scale, (big ? 24 : 16) * scale, (big ? 18 : 12) * scale);
    ctx.fillStyle = crop.leaf;
    ellipse(ctx, cx - 10 * scale, baseY - (big ? 12 : 8) * scale, 10 * scale, 7 * scale);
    ellipse(ctx, cx + 10 * scale, baseY - (big ? 12 : 8) * scale, 10 * scale, 7 * scale);
  } else if (cropIndex === 2) {
    // Tomato: red fruit hanging from the vine.
    const r = (big ? 10 : 6) * scale;
    ctx.fillStyle = crop.fruit;
    ellipse(ctx, cx - 14 * scale, baseY - h * 0.55, r, r);
    ellipse(ctx, cx + 13 * scale, baseY - h * 0.75, r, r);
    if (big) ellipse(ctx, cx, baseY - h * 0.95, r, r);
  } else {
    // Pumpkin: one big orange fruit on the vine.
    ctx.fillStyle = crop.fruit;
    ellipse(ctx, cx + 6 * scale, baseY - (big ? 14 : 8) * scale, (big ? 26 : 15) * scale, (big ? 20 : 12) * scale);
    ctx.strokeStyle = '#c96a12';
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(cx + 6 * scale, baseY - (big ? 30 : 16) * scale);
    ctx.lineTo(cx + 6 * scale, baseY - (big ? 36 : 20) * scale);
    ctx.stroke();
  }
  if (big) {
    // Ripe crops sparkle so the player can spot them across the garden.
    const tw = 0.5 + 0.5 * Math.sin(time * 4 + cx);
    ctx.fillStyle = `rgba(255,255,200,${0.35 + 0.45 * tw})`;
    for (const [dx, dy] of [[-26, -34], [24, -40], [0, -52]]) {
      ctx.beginPath();
      ctx.arc(cx + dx * scale, baseY + dy * scale, 2.5 * scale, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawWeed(ctx, cx, baseY, scale) {
  ctx.strokeStyle = '#5a6b3f';
  ctx.lineWidth = 3 * scale;
  for (const [dx, h, bend] of [[-10, 26, -6], [0, 32, 0], [10, 24, 6]]) {
    ctx.beginPath();
    ctx.moveTo(cx + dx * scale, baseY);
    ctx.quadraticCurveTo(cx + (dx + bend) * scale, baseY - h * 0.6 * scale, cx + (dx + bend * 2) * scale, baseY - h * scale);
    ctx.stroke();
  }
}

function drawCan(ctx, x, y, scale) {
  // A watering can, held at the cursor: body, spout, handle, and falling drops.
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#3d9bd6';
  roundRect(ctx, -16, -12, 30, 22, 6);
  ctx.fill();
  ctx.fillStyle = '#2f7fb8';
  ctx.beginPath();
  ctx.moveTo(12, -6);
  ctx.lineTo(30, 2);
  ctx.lineTo(30, 8);
  ctx.lineTo(12, 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2f7fb8';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(-16, -1, 9, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  ctx.fillStyle = '#7cc4ec';
  ctx.beginPath();
  ctx.arc(34, 12, 2.5, 0, Math.PI * 2);
  ctx.arc(38, 20, 2, 0, Math.PI * 2);
  ctx.arc(30, 20, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** A harvest basket, centred at (cx, cy) — the top of the basket body. */
function drawBasket(ctx, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#b07a3f';
  roundRect(ctx, -18, 0, 36, 20, 6);
  ctx.fill();
  ctx.fillStyle = CROPS[2].fruit;
  ctx.beginPath();
  ctx.arc(-8, -2, 7, 0, Math.PI * 2);
  ctx.arc(8, -2, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** A shovel, centred at (cx, cy) — the tip of the blade. */
function drawShovel(ctx, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#7a5a34';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-12, 30);
  ctx.lineTo(10, 0);
  ctx.stroke();
  ctx.fillStyle = '#9aa0a6';
  ctx.beginPath();
  ctx.moveTo(10, 0);
  ctx.lineTo(20, 12);
  ctx.lineTo(14, 16);
  ctx.lineTo(4, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** Margin-only dressing: a scarecrow in the bottom-left corner, wildflowers in the
 *  grass strip under the toolbar and in the gap under the beds, and one butterfly.
 *  Nothing touches the beds, the panel, or the toolbar. */
function drawDecorations(ctx, time) {
  // Scarecrow, standing in the 24px strip at the bottom left (x 3..21, clear of the toolbar).
  ctx.strokeStyle = '#7a5a34';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(12, 696);
  ctx.lineTo(12, 719);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(3, 705);
  ctx.lineTo(21, 705);
  ctx.stroke();
  ctx.fillStyle = '#e8c97a';
  ctx.beginPath();
  ctx.arc(12, 699, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a6242';
  ctx.fillRect(5, 691, 14, 4);
  ctx.fillRect(8, 686, 8, 6);
  // Wildflowers: five petals around a gold centre, on a short stem.
  function flower(x, baseY, s, petal, centre) {
    ctx.strokeStyle = '#4a7a35';
    ctx.lineWidth = 2 * s;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.lineTo(x, baseY - 6 * s);
    ctx.stroke();
    ctx.fillStyle = petal;
    for (let k = 0; k < 5; k += 1) {
      const a = (k / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * 3.2 * s, baseY - 8 * s + Math.sin(a) * 3.2 * s, 2.2 * s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = centre;
    ctx.beginPath();
    ctx.arc(x, baseY - 8 * s, 2 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const x of [200, 430, 660, 890, 1120]) flower(x, 717, 1, '#f2a6c8', '#f2c94c');
  for (const x of [90, 330, 570, 810, 950]) flower(x, 554, 0.8, '#fdf6e3', '#e07840');
  // One butterfly over the bottom grass strip, wings flapping with the clock.
  const flap = 2 + Math.sin(time * 6) * 1.5;
  ctx.fillStyle = '#f08a1d';
  ellipse(ctx, 1180 - flap - 3, 708, 4, 3);
  ellipse(ctx, 1180 + flap + 3, 708, 4, 3);
  ctx.strokeStyle = '#2e3d24';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1180, 704);
  ctx.lineTo(1180, 712);
  ctx.stroke();
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');

  function panel(x, y, w, h) {
    ctx.fillStyle = PALETTE.panel;
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.lineWidth = 2;
    roundRect(ctx, x, y, w, h, 12);
    ctx.fill();
    ctx.stroke();
  }

  function text(str, x, y, size, colour, align = 'left', bold = false) {
    ctx.fillStyle = colour;
    ctx.font = `${bold ? '700' : '400'} ${size}px ${'system-ui, -apple-system, "Segoe UI", sans-serif'}`;
    ctx.textAlign = align;
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(str, x, y);
  }

  function drawHud(state, time) {
    // Top bar: name and coins on the left, the season calendar in the middle,
    // the day and the End Day button on the right.
    ctx.fillStyle = 'rgba(46,61,36,0.92)';
    roundRect(ctx, 12, 10, 1256, 68, 14);
    ctx.fill();
    text("SEASON'S KEEP", 30, 40, 26, '#fdf6e3', 'left', true);
    text('A four-season garden', 30, 62, 13, '#c9d6b8');
    // Coins.
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath();
    ctx.arc(330, 44, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a6d1f';
    ctx.font = '700 15px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('C', 330, 49);
    text(`${state.coins}`, 350, 50, 24, '#fdf6e3', 'left', true);
    text(`earned ${state.earned}`, 350, 67, 11, '#c9d6b8');
    // Season calendar: ten day cells, today in gold, past days ticked.
    const season = SEASONS[state.season];
    text(`${season.name}  ·  Day ${state.dayInSeason} of ${SEASON_DAYS}`, 560, 32, 15, '#fdf6e3', 'center', true);
    const cellW = 30;
    const calX = 560 - (SEASON_DAYS * cellW) / 2;
    for (let d = 1; d <= SEASON_DAYS; d += 1) {
      const x = calX + (d - 1) * cellW;
      const done = d < state.dayInSeason;
      const today = d === state.dayInSeason;
      ctx.fillStyle = today ? PALETTE.gold : done ? '#7ec850' : 'rgba(253,246,227,0.18)';
      roundRect(ctx, x + 2, 40, cellW - 4, 24, 5);
      ctx.fill();
      ctx.fillStyle = today ? '#2e3d24' : '#fdf6e3';
      ctx.font = '700 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(done ? '✓' : String(d), x + cellW / 2, 57);
    }
    const bonus = CROPS[season.bonus];
    const nextSeason = SEASONS[(state.season + 1) % SEASONS.length];
    const nextBonus = CROPS[nextSeason.bonus];
    text(`Bonus: ${bonus.name} ×2 · Next ${nextSeason.name}: ${nextBonus.name} ×2`, 560, 76, 12, '#f2c94c', 'center', true);
    // Day counter and End Day button.
    text(`Day ${state.day} of 40`, 1080, 36, 15, '#fdf6e3', 'center', true);
    text(state.over ? 'Year complete' : 'Press E or click to end the day', 1080, 56, 11, '#c9d6b8', 'center');
    ctx.fillStyle = state.over ? '#6b7a5e' : '#e07840';
    roundRect(ctx, 1176, 20, 76, 46, 10);
    ctx.fill();
    text('END DAY', 1214, 49, 14, '#ffffff', 'center', true);
  }

  function drawGarden(state, time) {
    for (let index = 0; index < state.plots.length; index += 1) {
      const plot = state.plots[index];
      const r = plot.rect;
      // Bed: a wooden-edged patch of soil, dark and wet when watered.
      ctx.fillStyle = PALETTE.bed;
      roundRect(ctx, r.x - 4, r.y - 4, r.w + 8, r.h + 8, 12);
      ctx.fill();
      ctx.fillStyle = plot.moisture > 0 ? PALETTE.soilWet : PALETTE.soilDry;
      roundRect(ctx, r.x, r.y, r.w, r.h, 9);
      ctx.fill();
      if (plot.crop >= 0 && stageOfPlot(state, plot) === 3) {
        // Ripe beds glow gold, so READY stands out even on the small contact sheet.
        ctx.save();
        ctx.shadowColor = 'rgba(242,201,76,0.9)';
        ctx.shadowBlur = 16;
        ctx.strokeStyle = '#f2c94c';
        ctx.lineWidth = 3;
        roundRect(ctx, r.x - 2, r.y - 2, r.w + 4, r.h + 4, 10);
        ctx.stroke();
        ctx.restore();
      }
      ctx.strokeStyle = 'rgba(0,0,0,0.18)';
      ctx.lineWidth = 2;
      for (let row = 1; row <= 2; row += 1) {
        ctx.beginPath();
        ctx.moveTo(r.x + 8, r.y + (r.h / 3) * row);
        ctx.lineTo(r.x + r.w - 8, r.y + (r.h / 3) * row);
        ctx.stroke();
      }
      const cx = r.x + r.w / 2;
      const baseY = r.y + r.h - 18;
      if (plot.weed) drawWeed(ctx, cx, baseY, 1);
      if (plot.crop >= 0) {
        const stage = stageOfPlot(state, plot);
        drawCrop(ctx, plot.crop, stage, cx, baseY, 1, time);
        if (stage === 3) {
          ctx.fillStyle = '#f2c94c';
          ctx.font = '700 12px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('READY', cx, r.y + 18);
        } else {
          // Days of watering left, so the different crop schedules read on the bed.
          const left = CROPS[plot.crop].days - plot.growth;
          ctx.fillStyle = 'rgba(253,246,227,0.85)';
          ctx.font = '11px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`${STAGES[stage]} · ${left}d`, cx, r.y + 18);
        }
      } else if (!plot.weed) {
        ctx.fillStyle = 'rgba(253,246,227,0.4)';
        ctx.font = '12px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('empty bed', cx, r.y + r.h / 2);
      }
      if (plot.crop >= 0 && plot.moisture === 0 && stageOfPlot(state, plot) < 3) {
        // Dry soil asks for the can: a blue drop over the bed.
        ctx.fillStyle = '#3d9bd6';
        ctx.beginPath();
        ctx.arc(cx + 56, r.y + 20, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx + 56, r.y + 8);
        ctx.lineTo(cx + 50, r.y + 18);
        ctx.lineTo(cx + 62, r.y + 18);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  function stageOfPlot(state, plot) {
    if (plot.crop < 0) return -1;
    const crop = CROPS[plot.crop];
    if (plot.growth >= crop.days) return 3;
    return Math.min(2, Math.floor((plot.growth / crop.days) * 3));
  }

  function drawPanel(state) {
    panel(PANEL.x, PANEL.y, PANEL.w, PANEL.h);
    let y = PANEL.y + 28;
    text('SEEDS — click to buy', PANEL.x + 16, y, 14, PALETTE.ink, 'left', true);
    y += 30;
    for (let i = 0; i < CROPS.length; i += 1) {
      const crop = CROPS[i];
      const bonus = SEASONS[state.season].bonus === i;
      ctx.fillStyle = bonus ? '#fff3c4' : 'rgba(0,0,0,0.04)';
      roundRect(ctx, PANEL.x + 10, y - 18, PANEL.w - 20, 34, 8);
      ctx.fill();
      ctx.fillStyle = crop.fruit;
      ctx.beginPath();
      ctx.arc(PANEL.x + 28, y - 1, 8, 0, Math.PI * 2);
      ctx.fill();
      text(`${crop.name} · ${crop.days}d${bonus ? ' ★×2' : ''}`, PANEL.x + 44, y + 4, 14, PALETTE.ink, 'left', bonus);
      text(`×${state.seeds[i]}`, PANEL.x + PANEL.w - 66, y + 4, 14, PALETTE.ink, 'right', true);
      text(`${crop.price}c`, PANEL.x + PANEL.w - 22, y + 4, 13, PALETTE.muted, 'right');
      y += 40;
    }
    y += 6;
    text('HARVEST', PANEL.x + 16, y, 14, PALETTE.ink, 'left', true);
    y += 28;
    for (let i = 0; i < CROPS.length; i += 1) {
      const crop = CROPS[i];
      text(crop.name, PANEL.x + 16, y, 13, PALETTE.ink);
      text(`×${state.harvest[i]}`, PANEL.x + PANEL.w - 66, y, 13, PALETTE.ink, 'right', true);
      text(`${crop.value * (SEASONS[state.season].bonus === i ? 2 : 1)}c`, PANEL.x + PANEL.w - 22, y, 13, PALETTE.muted, 'right');
      y += 20;
    }
    y += 10;
    text(`Water tank  ${state.water}/${WATER.tank}`, PANEL.x + 16, y, 14, PALETTE.ink, 'left', true);
    y += 12;
    ctx.fillStyle = '#d7e6ef';
    roundRect(ctx, PANEL.x + 16, y, PANEL.w - 32, 16, 8);
    ctx.fill();
    ctx.fillStyle = PALETTE.water;
    const fillW = ((PANEL.w - 32) * state.water) / WATER.tank;
    if (fillW > 0) {
      roundRect(ctx, PANEL.x + 16, y, fillW, 16, 8);
      ctx.fill();
    }
    y += 34;
    text('Water carries between days:', PANEL.x + 16, y, 12, PALETTE.muted);
    y += 18;
    text('wet soil grows crops overnight.', PANEL.x + 16, y, 12, PALETTE.muted);
    // The day's market order: what the market wants, what it pays, and how
    // far along it is — a demand-side goal the player can see while planting.
    const order = state.order;
    if (order) {
      const oy = y + 6;
      ctx.fillStyle = order.done ? '#dff0c8' : '#fff3c4';
      ctx.strokeStyle = PALETTE.panelEdge;
      ctx.lineWidth = 1;
      roundRect(ctx, PANEL.x + 10, oy, PANEL.w - 20, 36, 8);
      ctx.fill();
      ctx.stroke();
      const ocrop = CROPS[order.crop];
      text(order.done
        ? `MARKET ORDER ✓ DONE  +${order.bonus}c`
        : `MARKET ORDER · ${ocrop.name} ×${order.need} → +${order.bonus}c`,
      PANEL.x + 20, oy + 15, 12, PALETTE.ink, 'left', true);
      ctx.fillStyle = 'rgba(0,0,0,0.12)';
      roundRect(ctx, PANEL.x + 20, oy + 21, 150, 8, 4);
      ctx.fill();
      ctx.fillStyle = order.done ? '#7ec850' : PALETTE.gold;
      const fillW = 150 * Math.min(1, order.have / order.need);
      if (fillW > 0) {
        roundRect(ctx, PANEL.x + 20, oy + 21, fillW, 8, 4);
        ctx.fill();
      }
      text(`${order.have}/${order.need}`, PANEL.x + PANEL.w - 20, oy + 29, 12, PALETTE.ink, 'right', true);
    }
  }

  function drawToolbar(state) {
    panel(TOOLBAR.x, TOOLBAR.y, TOOLBAR.w, TOOLBAR.h);
    text('TOOLS', TOOLBAR.x + 16, TOOLBAR.y + 28, 13, PALETTE.muted, 'left', true);
    const slotW = 158;
    const slotH = 96;
    for (let t = 0; t < 7; t += 1) {
      const x = TOOLBAR.x + 90 + t * (slotW + 8);
      const y = TOOLBAR.y + 22;
      const selected = state.tool === t;
      ctx.fillStyle = selected ? '#ffe9a8' : 'rgba(0,0,0,0.05)';
      ctx.strokeStyle = selected ? '#e07840' : 'rgba(0,0,0,0.12)';
      ctx.lineWidth = selected ? 3 : 1;
      roundRect(ctx, x, y, slotW, slotH, 10);
      ctx.fill();
      ctx.stroke();
      const cx = x + slotW / 2;
      if (t < 4) {
        ctx.fillStyle = CROPS[t].fruit;
        ctx.beginPath();
        ctx.arc(cx, y + 30, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = CROPS[t].leaf;
        leaf(ctx, cx, y + 22, 16, -0.8, CROPS[t].leaf);
        leaf(ctx, cx, y + 22, 16, -2.3, CROPS[t].leaf);
        text(`×${state.seeds[t]}`, x + slotW - 10, y + 20, 13, PALETTE.ink, 'right', true);
      } else if (t === TOOL_WATER) {
        drawCan(ctx, cx, y + 28, 1.0);
      } else if (t === TOOL_HARVEST) {
        drawBasket(ctx, cx, y + 18, 1.0);
      } else {
        drawShovel(ctx, cx, y + 14, 1.0);
      }
      text(TOOL_NAMES[t], cx, y + 62, 12, PALETTE.ink, 'center', selected);
      text(`[${TOOL_KEYS[t]}]`, cx, y + 80, 11, PALETTE.muted, 'center');
    }
    text('Click a bed to use the tool  ·  1–7 pick a tool  ·  E end day  ·  P pause  ·  M sound', TOOLBAR.x + 90, TOOLBAR.y + 132, 12, PALETTE.muted);
  }

  function drawFloats(state) {
    for (const float of state.floats) {
      const alpha = 1 - float.age / 1.4;
      ctx.fillStyle = float.colour;
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.font = '700 20px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(float.text, float.x, float.y - float.age * 30);
      ctx.globalAlpha = 1;
    }
  }

  function drawCursor(state, mouse, time) {
    if (!mouse) return;
    if (mouse.x < GRID.x || mouse.x > GRID.x + 6 * GRID.plotW + 5 * GRID.gapX) return;
    if (mouse.y < GRID.y || mouse.y > GRID.y + 3 * GRID.plotH + 2 * GRID.gapY) return;
    // The held tool rides at the cursor, whatever it is — the can, the basket,
    // or the shovel — so a still frame still shows the action in hand.
    if (state.tool === TOOL_WATER) drawCan(ctx, mouse.x, mouse.y - 8, 1.25);
    else if (state.tool === TOOL_HARVEST) drawBasket(ctx, mouse.x, mouse.y - 8, 1.1);
    else if (state.tool === TOOL_SHOVEL) drawShovel(ctx, mouse.x, mouse.y - 8, 1.1);
  }

  function drawOverlay(title, lines, hint) {
    ctx.fillStyle = 'rgba(30,45,25,0.55)';
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    panel(340, 150, 600, 380);
    text(title, 640, 220, 40, PALETTE.ink, 'center', true);
    let y = 272;
    for (const line of lines) {
      text(line, 640, y, 17, PALETTE.ink, 'center');
      y += 30;
    }
    text(hint, 640, 480, 15, PALETTE.muted, 'center');
  }

  function draw(state, screen, best, time, mouse) {
    // Sky and lawn.
    const sky = ctx.createLinearGradient(0, 0, 0, FIELD.height);
    sky.addColorStop(0, PALETTE.skyTop);
    sky.addColorStop(0.5, PALETTE.sky);
    sky.addColorStop(1, PALETTE.grass);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    ctx.fillStyle = PALETTE.grassDark;
    for (let i = 0; i < 40; i += 1) {
      const x = ((i * 173) % 1280) + 8;
      const y = 560 + ((i * 97) % 150);
      ctx.fillRect(x, y, 3, 10);
    }
    drawDecorations(ctx, time);
    drawHud(state, time);
    drawGarden(state, time);
    drawPanel(state);
    drawToolbar(state);
    drawFloats(state);
    if (state.seasonNote) {
      ctx.fillStyle = 'rgba(46,61,36,0.9)';
      roundRect(ctx, 340, 88, 600, 34, 10);
      ctx.fill();
      text(state.seasonNote, 640, 110, 15, '#f2c94c', 'center', true);
    }
    if (screen === SCREEN_PLAY) drawCursor(state, mouse, time);
    if (screen === SCREEN_TITLE) {
      drawOverlay("SEASON'S KEEP", [
        'A four-season garden. Plant, water, harvest.',
        'Radish pays fast, pumpkin pays big —',
        'and each season doubles one crop.',
        'Wet soil grows crops overnight. Weeds steal beds.',
        `Best harvest so far: ${best} coins.`,
      ], 'Click or press SPACE to start  ·  1–7 pick a tool  ·  E ends the day');
    } else if (screen === SCREEN_PAUSED) {
      drawOverlay('Paused', ['The garden waits.', 'Your crops keep their water.'], 'Press P or SPACE to carry on');
    } else if (screen === SCREEN_OVER) {
      const total = state.harvest.reduce((sum, n) => sum + n, 0);
      drawOverlay('The year is done', [
        `You earned ${state.earned} coins in 40 days.`,
        `Harvests: ${total} crops — radish ${state.harvest[0]}, lettuce ${state.harvest[1]},`,
        `tomato ${state.harvest[2]}, pumpkin ${state.harvest[3]}.`,
        `Best harvest so far: ${Math.max(best, state.earned)} coins.`,
      ], 'Press SPACE to plant a new year');
    }
  }

  return { draw };
}
