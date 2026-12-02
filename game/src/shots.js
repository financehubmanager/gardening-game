// The screenshot scenes behind ?shot=start|play|harvest|end. Each one plays the real
// rules forward from a fresh world — planting, watering and ending days through the
// world's own functions — so the frame is what a real game looks like and the same
// seed always gives the same frame. The cover (play) is the garden at its fullest:
// crops at every stage, the watering can in hand over a dry bed, the seed and harvest
// inventories stocked, and the Summer calendar on screen.
import { CROPS } from './config.js';
import { TOOL_HARVEST, TOOL_SEED, TOOL_SHOVEL, TOOL_WATER } from './world.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/** Plant a mixed pattern, water it, and run `days` of play. */
function tendGarden(world, days) {
  const { state } = world;
  // A mixed planting: fast radish up front, slow pumpkin at the back.
  const plan = [0, 1, 2, 3, 0, 2, 1, 3, 2, 0, 3, 1, 0, 2, 1, 3, 0, 2];
  for (let day = 0; day < days; day += 1) {
    // Clear weeds first, then replant: a gardener who never weeds loses the beds.
    for (let index = 0; index < state.plots.length; index += 1) {
      const plot = state.plots[index];
      if (plot.weed) {
        state.tool = TOOL_SHOVEL;
        const r = plot.rect;
        world.applyTool(r.x + r.w / 2, r.y + r.h / 2);
      }
    }
    // Harvest anything ripe — but not on the last two days, so the staged scene
    // still shows ripe crops instead of a garden harvested back to youth.
    const harvestOpen = day < days - 2;
    if (harvestOpen) {
      for (let index = 0; index < state.plots.length; index += 1) {
        const plot = state.plots[index];
        if (plot.crop >= 0 && world.stageOf(plot) === 3) {
          state.tool = TOOL_HARVEST;
          const r = plot.rect;
          world.applyTool(r.x + r.w / 2, r.y + r.h / 2);
        }
      }
    }
    for (let index = 0; index < state.plots.length; index += 1) {
      const plot = state.plots[index];
      if (plot.crop < 0 && !plot.weed) {
        const cropIndex = plan[index];
        if (state.seeds[cropIndex] <= 0 && state.coins >= CROPS[cropIndex].price) world.buySeed(cropIndex);
        if (state.seeds[cropIndex] > 0) {
          state.tool = TOOL_SEED + cropIndex;
          const r = plot.rect;
          world.applyTool(r.x + r.w / 2, r.y + r.h / 2);
        }
      }
    }
    // Water every planted bed that is dry.
    for (let index = 0; index < state.plots.length; index += 1) {
      const plot = state.plots[index];
      if (plot.crop >= 0 && plot.moisture === 0) {
        state.tool = TOOL_WATER;
        const r = plot.rect;
        world.applyTool(r.x + r.w / 2, r.y + r.h / 2);
      }
    }
    world.endDay();
    if (state.over) break;
  }
  // Floating "+coins" labels are for live play, not for a still frame.
  state.floats.length = 0;
}

export function stageShot(name, world) {
  world.reset();
  const { state } = world;
  if (name === 'play') {
    // Day 6 of Summer: the garden at its fullest, can in hand.
    tendGarden(world, 15);
    // One freshly planted seed, so the cover shows all four stages at once.
    const fresh = state.plots[5];
    fresh.crop = 0;
    fresh.growth = 0;
    fresh.moisture = 0;
    fresh.weed = false;
    // One weed on the corner bed, so the cover shows the weed/shovel system too.
    const weedy = state.plots[17];
    weedy.crop = -1;
    weedy.growth = 0;
    weedy.moisture = 0;
    weedy.weed = true;
    state.seeds = [4, 3, 2, 2];
    state.tool = TOOL_WATER;
    // Market order, half done: the cover shows the demand-side goal in progress.
    // Bonus 96c = the formula's value for Tomato ×4 (4 × 24c).
    state.order = { crop: 2, need: 4, have: 2, bonus: 96, done: false };
    const dry = state.plots.find((plot) => plot.crop >= 0 && plot.moisture === 0);
    if (dry) {
      state.wateredAt = state.plots.indexOf(dry);
      state.wateredX = dry.rect.x + dry.rect.w / 2;
      state.wateredY = dry.rect.y + dry.rect.h / 2;
    }
    return { screen: SCREEN_PLAY, mouse: { x: 560, y: 300 } };
  }
  if (name === 'harvest') {
    // Ripe pumpkins and tomatoes everywhere, basket in hand, coins already earned.
    tendGarden(world, 19);
    state.seeds = [4, 3, 2, 2];
    state.tool = TOOL_HARVEST;
    // Market order fulfilled: the strip reads DONE with the bonus paid.
    state.order = { crop: 2, need: 4, have: 4, bonus: 96, done: true };
    return { screen: SCREEN_PLAY, mouse: { x: 700, y: 240 } };
  }
  if (name === 'end') {
    // Play the whole year out, then show the final tally.
    tendGarden(world, 40);
    return { screen: SCREEN_OVER, mouse: null };
  }
  // Start: two days of sprouts behind the title card.
  tendGarden(world, 2);
  return { screen: SCREEN_TITLE, mouse: null };
}
