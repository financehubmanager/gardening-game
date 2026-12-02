// Keyboard and pointer input. Held keys are read every frame; one-shot presses (start,
// end day, pause, mute, tool select) are queued as bit flags and taken once by the loop,
// so a press between two frames is never lost and never counted twice. Pointer clicks
// are delivered as logical-field coordinates, already scaled to the 1280x720 field.

export const ACTION_CONFIRM = 1;
export const ACTION_END_DAY = 2;
export const ACTION_PAUSE = 4;
export const ACTION_MUTE = 8;

const TOOL_KEYS = new Set(['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7']);
const CONFIRM = new Set(['Space', 'Enter']);
const END_DAY = new Set(['KeyE']);
const PAUSE = new Set(['KeyP', 'Escape']);
const MUTE = new Set(['KeyM']);

export function createInput(canvas, toField) {
  let actions = 0;
  let tool = -1;
  let click = null;

  window.addEventListener('keydown', (event) => {
    if (TOOL_KEYS.has(event.code)) {
      tool = Number(event.code.slice(-1)) - 1;
    } else if (CONFIRM.has(event.code)) {
      if (!event.repeat) actions |= ACTION_CONFIRM;
    } else if (END_DAY.has(event.code)) {
      if (!event.repeat) actions |= ACTION_END_DAY;
    } else if (PAUSE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_PAUSE;
    } else if (MUTE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_MUTE;
    } else return;
    event.preventDefault();
  });

  canvas.addEventListener('pointerdown', (event) => {
    const rect = canvas.getBoundingClientRect();
    click = toField(event.clientX - rect.left, event.clientY - rect.top);
  });
  canvas.addEventListener('pointermove', (event) => {
    const rect = canvas.getBoundingClientRect();
    const point = toField(event.clientX - rect.left, event.clientY - rect.top);
    canvas.__mouse = point;
  });

  return {
    /** One-shot presses since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** Tool number (0-6) a number key picked since the last call, else -1. */
    takeToolKey() {
      const taken = tool;
      tool = -1;
      return taken;
    },
    /** The last pointer click in field coordinates, or null. */
    takeClick() {
      const taken = click;
      click = null;
      return taken;
    },
    /** The current pointer position in field coordinates, or null. */
    mouse() {
      return canvas.__mouse ?? null;
    },
  };
}
