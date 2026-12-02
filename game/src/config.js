// Every tuning number and colour in one place. The playfield is a fixed 1280x720 logical
// area; the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** Garden grid: 6 columns by 3 rows of beds. */
export const GRID = { cols: 6, rows: 3, x: 24, y: 96, plotW: 150, plotH: 140, gapX: 12, gapY: 12 };

/** Right-hand panel: seed and harvest inventories, the water tank, and the day's market order. */
export const PANEL = { x: 1000, y: 96, w: 256, h: 452 };

/** Bottom toolbar: the tools the player holds. */
export const TOOLBAR = { x: 24, y: 556, w: 1232, h: 140 };

/** One season lasts this many days; the year runs Spring, Summer, Autumn, Winter. */
export const SEASON_DAYS = 10;
export const SEASONS = [
  { name: 'Spring', bonus: 1, tint: '#7ec850' },
  { name: 'Summer', bonus: 2, tint: '#f2b134' },
  { name: 'Autumn', bonus: 3, tint: '#e07840' },
  { name: 'Winter', bonus: 0, tint: '#7fb8d8' },
];

/**
 * Crops, in the order the toolbar and the seed panel show them. days = watered days to
 * ripen; price = what one seed costs; value = coins one harvest pays (doubled when the
 * crop is the current season's bonus crop). The choice that matters: radish pays fast
 * and cheap, pumpkin pays late and big, and the season decides which one pays double.
 */
export const CROPS = [
  { name: 'Radish', days: 3, price: 4, value: 9, seeds: 6, leaf: '#3f9e4d', fruit: '#d94f5c' },
  { name: 'Lettuce', days: 4, price: 6, value: 14, seeds: 4, leaf: '#69b455', fruit: '#8fce6b' },
  { name: 'Tomato', days: 6, price: 9, value: 24, seeds: 3, leaf: '#2f7d3a', fruit: '#e23b2e' },
  { name: 'Pumpkin', days: 9, price: 14, value: 48, seeds: 2, leaf: '#3c7a35', fruit: '#f08a1d' },
];

/** Growth stages shown on a plot: seed, sprout, growing, ripe. */
export const STAGES = ['Seed', 'Sprout', 'Growing', 'Ripe'];

/** Water: a full tank, what one watering costs, and how many days one watering wets soil. */
export const WATER = { tank: 12, cost: 1, wetDays: 2 };

/** A weed appears on a random plot about this often at each dawn. */
export const WEED_CHANCE = 0.08;

/** Seconds a floating "+coins" label lives after a harvest. */
export const FLOAT_SECONDS = 1.4;

export const PALETTE = {
  sky: '#bfe3a8',
  skyTop: '#a5d68f',
  grass: '#79b657',
  grassDark: '#639c46',
  soilDry: '#8a6242',
  soilWet: '#5d3f27',
  soilEdge: '#4a2f1c',
  bed: '#a97c50',
  panel: '#fdf6e3',
  panelEdge: '#c9a86a',
  ink: '#2e3d24',
  muted: '#6b7a5e',
  gold: '#f2c94c',
  water: '#3d9bd6',
  red: '#d94f5c',
  white: '#ffffff',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'seasons-keep.best';
