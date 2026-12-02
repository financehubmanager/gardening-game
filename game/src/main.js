// Boot and the one loop: input is read every frame, the world advances in fixed 1/60 s
// steps (several in a slow frame, none in a fast one), and the renderer paints what is
// there. The game moves between four screens: title, play, paused and game over.
//
// ?seed=N fixes the garden's weeds and weather. ?shot=start|play|harvest|end (with
// &seed=N) stages that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { BEST_KEY, FIELD, PANEL, STEP, TOOLBAR } from './config.js';
import { createRandom } from './random.js';
import { createWorld, EVENT_BUY, EVENT_DAY, EVENT_FAIL, EVENT_HARVEST, EVENT_OVER, EVENT_PLANT, EVENT_SEASON, EVENT_WATER, EVENT_WEED, TOOL_COUNT } from './world.js';
import { ACTION_CONFIRM, ACTION_END_DAY, ACTION_MUTE, ACTION_PAUSE, createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';
import { createAudio } from './audio.js';

const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
// The backing store is the logical field itself; CSS stretches it to the window.
canvas.width = FIELD.width;
canvas.height = FIELD.height;
const status = document.getElementById('status');
const world = createWorld(createRandom(seed));
const renderer = createRenderer(canvas);
const audio = createAudio();

/** Scale a pointer offset on the canvas element into the 1280x720 logical field. */
function toField(dx, dy) {
  const rect = canvas.getBoundingClientRect();
  return { x: (dx / rect.width) * FIELD.width, y: (dy / rect.height) * FIELD.height };
}

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    renderer.draw(world.state, scene.screen, 0, 1.2, scene.mouse);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas, toField);
  let screen = SCREEN_TITLE;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();
  let elapsed = 0;

  // Screen readers (and anyone watching the page's text) hear the screen changes.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    world.reset();
    accumulator = 0;
    screen = SCREEN_PLAY;
    announce('Playing. Plant seeds, water the beds, harvest when ripe.');
  }

  function endGame() {
    screen = SCREEN_OVER;
    if (world.state.earned > best) {
      best = world.state.earned;
      saveBest(best);
    }
    announce(`The year is done. You earned ${world.state.earned} coins. Best ${best}.`);
  }

  function playSound(events) {
    if (events & EVENT_PLANT) audio.plant();
    else if (events & EVENT_WATER) audio.water();
    else if (events & EVENT_HARVEST) audio.harvest();
    else if (events & EVENT_WEED) audio.weed();
    else if (events & EVENT_SEASON) audio.season();
    else if (events & EVENT_DAY) audio.day();
    else if (events & EVENT_FAIL) audio.fail();
  }

  function endDay() {
    const events = world.endDay();
    playSound(events);
    if (events & EVENT_OVER) endGame();
    else if (events & EVENT_SEASON) announce(world.state.seasonNote);
  }

  function handleClick(point) {
    if (!point) return;
    audio.unlock();
    const { state } = world;
    // The End Day button in the top bar.
    if (point.x >= 1176 && point.x <= 1252 && point.y >= 20 && point.y <= 66) {
      if (screen === SCREEN_PLAY) endDay();
      return;
    }
    // The seed panel: click a row to buy one seed of that crop.
    if (point.x >= PANEL.x && point.x <= PANEL.x + PANEL.w && point.y >= PANEL.y + 40 && point.y <= PANEL.y + 200) {
      const row = Math.floor((point.y - (PANEL.y + 40)) / 40);
      if (row >= 0 && row < 4) {
        if (world.buySeed(row)) {
          audio.buy();
          announce(`Bought one seed.`);
        } else audio.fail();
      }
      return;
    }
    // The tool belt: click a slot to hold that tool.
    if (point.x >= TOOLBAR.x && point.x <= TOOLBAR.x + TOOLBAR.w && point.y >= TOOLBAR.y + 22 && point.y <= TOOLBAR.y + 118) {
      for (let t = 0; t < TOOL_COUNT; t += 1) {
        const x = TOOLBAR.x + 90 + t * 166;
        if (point.x >= x && point.x <= x + 158) {
          state.tool = t;
          return;
        }
      }
    }
    // A bed: use the held tool on it.
    if (screen === SCREEN_PLAY) {
      const events = world.applyTool(point.x, point.y);
      playSound(events);
      if (events & EVENT_HARVEST) announce(`Harvested. ${state.coins} coins.`);
    }
  }

  function handleActions() {
    const actions = input.takeActions();
    const toolKey = input.takeToolKey();
    if (toolKey >= 0 && toolKey < TOOL_COUNT && screen === SCREEN_PLAY) world.state.tool = toolKey;
    if (actions & ACTION_MUTE) {
      const muted = audio.toggleMute();
      announce(muted ? 'Sound off.' : 'Sound on.');
    }
    if (actions & ACTION_CONFIRM && (screen === SCREEN_TITLE || screen === SCREEN_OVER)) startGame();
    else if (actions & ACTION_PAUSE && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    } else if (actions & (ACTION_PAUSE | ACTION_CONFIRM) && screen === SCREEN_PAUSED) {
      screen = SCREEN_PLAY;
      announce('Playing.');
    } else if (actions & ACTION_END_DAY && screen === SCREEN_PLAY) {
      endDay();
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const delta = Math.min(MAX_FRAME, (now - last) / 1000);
    last = now;
    elapsed += delta;
    handleActions();
    handleClick(input.takeClick());
    if (screen === SCREEN_PLAY) {
      accumulator += delta;
      while (accumulator >= STEP) {
        world.step(STEP);
        accumulator -= STEP;
      }
    }
    renderer.draw(world.state, screen, best, elapsed, input.mouse());
  }

  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
