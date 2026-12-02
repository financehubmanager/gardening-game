// The garden's rules and state, with no drawing and no browser in it: the beds, the
// crops growing in them, water and soil that carry between days, weeds, the season
// calendar, and the seed and harvest inventories. step() advances one fixed step and
// returns what happened as bit flags, so the caller can react without the world
// knowing about screens or sound. Nothing here allocates after createWorld returns.
import { CROPS, GRID, SEASONS, SEASON_DAYS, WATER, WEED_CHANCE } from './config.js';

/** Tools, in toolbar order: four seed packets, the watering can, the harvest basket. */
export const TOOL_SEED = 0; // + crop index: TOOL_SEED + i plants crop i
export const TOOL_WATER = 4;
export const TOOL_HARVEST = 5;
export const TOOL_SHOVEL = 6;
export const TOOL_COUNT = 7;

export const EVENT_PLANT = 1;
export const EVENT_WATER = 2;
export const EVENT_HARVEST = 4;
export const EVENT_WEED = 8;
export const EVENT_DAY = 16;
export const EVENT_SEASON = 32;
export const EVENT_OVER = 64;
export const EVENT_BUY = 128;
export const EVENT_FAIL = 256;
export const EVENT_ORDER = 512;

const PLOTS = GRID.cols * GRID.rows;

function plotRect(index) {
  const col = index % GRID.cols;
  const row = Math.floor(index / GRID.cols);
  return {
    x: GRID.x + col * (GRID.plotW + GRID.gapX),
    y: GRID.y + row * (GRID.plotH + GRID.gapY),
    w: GRID.plotW,
    h: GRID.plotH,
  };
}

export function createWorld(random) {
  const plots = [];
  for (let index = 0; index < PLOTS; index += 1) {
    plots.push({ crop: -1, growth: 0, moisture: 0, weed: false, rect: plotRect(index) });
  }
  const state = {
    plots,
    coins: 20,
    earned: 0,
    seeds: CROPS.map((crop) => crop.seeds),
    harvest: CROPS.map(() => 0),
    water: WATER.tank,
    day: 1,
    season: 0,
    dayInSeason: 1,
    tool: TOOL_WATER,
    over: false,
    seasonNote: '',
    floats: [],
    wateredAt: -1,
    wateredX: 0,
    wateredY: 0,
    // The day's market order: a crop, a quantity, and a coin bonus worth the
    // order's sale value. Replaced daily by newOrder(); the placeholder only
    // exists so the renderer never reads an order before the first reset.
    order: { crop: 2, need: 6, have: 0, bonus: 144, done: false },
  };

  /** One market order per day, drawn from the seeded RNG (exactly three draws, so the stream stays repeatable). The quantity is scaled to the crop's schedule — a focused gardener can fill it in one day (radish ripens in 3 days, pumpkin in 9), so chasing the order is a real choice against planting for the season bonus, not a number nobody can reach. Bonus = the order's sale value. */
  const ORDER_NEED = [[4, 6], [3, 5], [2, 4], [2, 3]];
  function newOrder() {
    const crop = Math.floor(random() * CROPS.length);
    const [lo, hi] = ORDER_NEED[crop];
    const need = lo + Math.floor(random() * (hi - lo + 1));
    state.order = { crop, need, have: 0, bonus: need * CROPS[crop].value, done: false };
  }

  function reset() {
    for (const plot of plots) {
      plot.crop = -1;
      plot.growth = 0;
      plot.moisture = 0;
      plot.weed = false;
    }
    state.coins = 20;
    state.earned = 0;
    state.seeds = CROPS.map((crop) => crop.seeds);
    state.harvest = CROPS.map(() => 0);
    state.water = WATER.tank;
    state.day = 1;
    state.season = 0;
    state.dayInSeason = 1;
    state.tool = TOOL_WATER;
    state.over = false;
    state.seasonNote = '';
    state.floats.length = 0;
    state.wateredAt = -1;
    newOrder();
  }

  /** Growth stage of a plot: 0 seed, 1 sprout, 2 growing, 3 ripe. */
  function stageOf(plot) {
    if (plot.crop < 0) return -1;
    const crop = CROPS[plot.crop];
    if (plot.growth >= crop.days) return 3;
    return Math.min(2, Math.floor((plot.growth / crop.days) * 3));
  }

  function seasonBonus(cropIndex) {
    return SEASONS[state.season].bonus === cropIndex ? 2 : 1;
  }

  function valueOf(cropIndex) {
    return CROPS[cropIndex].value * seasonBonus(cropIndex);
  }

  function addFloat(x, y, text, colour) {
    state.floats.push({ x, y, text, colour, age: 0 });
    if (state.floats.length > 12) state.floats.shift();
  }

  /** Apply the selected tool to the plot under (x, y). Returns event flags. */
  function applyTool(x, y) {
    if (state.over) return 0;
    for (let index = 0; index < plots.length; index += 1) {
      const plot = plots[index];
      const r = plot.rect;
      if (x < r.x || x > r.x + r.w || y < r.y || y > r.y + r.h) continue;
      if (state.tool === TOOL_SHOVEL) {
        if (!plot.weed) return EVENT_FAIL;
        plot.weed = false;
        return EVENT_WEED;
      }
      if (state.tool === TOOL_WATER) {
        if (plot.crop < 0 || plot.moisture >= WATER.wetDays) return EVENT_FAIL;
        if (state.water < WATER.cost) return EVENT_FAIL;
        state.water -= WATER.cost;
        plot.moisture = WATER.wetDays;
        state.wateredAt = index;
        state.wateredX = x;
        state.wateredY = y;
        return EVENT_WATER;
      }
      if (state.tool === TOOL_HARVEST) {
        if (plot.crop < 0 || stageOf(plot) !== 3) return EVENT_FAIL;
        const cropIndex = plot.crop;
        const value = valueOf(cropIndex);
        state.coins += value;
        state.earned += value;
        state.harvest[cropIndex] += 1;
        // A harvest of the ordered crop counts toward the day's market order;
        // filling it pays the bonus on top of the sale price, once.
        const order = state.order;
        if (order && !order.done && cropIndex === order.crop) {
          order.have += 1;
          if (order.have >= order.need) {
            order.done = true;
            state.coins += order.bonus;
            state.earned += order.bonus;
            addFloat(r.x + r.w / 2, r.y + 20, `+${value + order.bonus} order!`, '#f2c94c');
            plot.crop = -1;
            plot.growth = 0;
            return EVENT_HARVEST | EVENT_ORDER;
          }
        }
        addFloat(r.x + r.w / 2, r.y + 20, `+${value}`, '#f2c94c');
        plot.crop = -1;
        plot.growth = 0;
        return EVENT_HARVEST;
      }
      // A seed packet.
      const cropIndex = state.tool - TOOL_SEED;
      if (plot.crop >= 0 || plot.weed) return EVENT_FAIL;
      if (state.seeds[cropIndex] <= 0) return EVENT_FAIL;
      state.seeds[cropIndex] -= 1;
      plot.crop = cropIndex;
      plot.growth = 0;
      plot.moisture = 0;
      return EVENT_PLANT;
    }
    return 0;
  }

  /** Buy one seed of a crop with coins. Returns true when the purchase lands. */
  function buySeed(cropIndex) {
    if (state.over) return false;
    const crop = CROPS[cropIndex];
    if (state.coins < crop.price) return false;
    state.coins -= crop.price;
    state.seeds[cropIndex] += 1;
    return true;
  }

  /** End the day: crops grow where the soil is wet, soil dries, weeds sprout, the tank refills. */
  function endDay() {
    if (state.over) return EVENT_FAIL;
    let events = EVENT_DAY;
    for (const plot of plots) {
      if (plot.crop >= 0 && plot.moisture > 0) plot.growth += 1;
      if (plot.moisture > 0) plot.moisture -= 1;
      if (plot.crop < 0 && !plot.weed && random() < WEED_CHANCE) plot.weed = true;
    }
    state.water = WATER.tank;
    state.wateredAt = -1;
    // The last day of Winter ends the year: the day counter stays at 40.
    if (state.season === SEASONS.length - 1 && state.dayInSeason === SEASON_DAYS) {
      state.over = true;
      return events | EVENT_OVER;
    }
    // A new day brings a new market order; yesterday's unfilled order is gone.
    newOrder();
    state.day += 1;
    state.dayInSeason += 1;
    if (state.dayInSeason > SEASON_DAYS) {
      state.dayInSeason = 1;
      state.season += 1;
      if (state.season >= SEASONS.length) {
        state.season = SEASONS.length - 1;
        state.over = true;
        return events | EVENT_OVER;
      }
      const bonus = CROPS[SEASONS[state.season].bonus];
      state.seasonNote = `${SEASONS[state.season].name} arrives — ${bonus.name} pays double!`;
      events |= EVENT_SEASON;
    } else {
      state.seasonNote = '';
    }
    return events;
  }

  function step(dt) {
    for (const float of state.floats) float.age += dt;
    state.floats = state.floats.filter((float) => float.age < 1.4);
    return 0;
  }

  return { state, reset, stageOf, seasonBonus, valueOf, applyTool, buySeed, endDay, step };
}
