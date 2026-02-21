/**
 * Sidecar - Tracks and displays button press counts.
 * Usage:
 *   1. Include sidecar.css and sidecar.js
 *   2. Add the sidecar HTML (see render() return value)
 *   3. Call Sidecar.record('start'), .record('stop'), .record('lap'), .record('reset')
 *      whenever those buttons are pressed
 */

const Sidecar = (function () {
  const STORAGE_KEY = 'speedmaster-button-counts';

  let counts = { start: 0, stop: 0, lap: 0, reset: 0 };

  function load() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) counts = { ...counts, ...JSON.parse(stored) };
    } catch (e) {}
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(counts));
    } catch (e) {}
  }

  function render() {
    return `
      <aside class="sidecar">
        <div class="sidecar-title">Button presses</div>
        <div class="sidecar-row"><span>Start</span><span id="startCount">0</span></div>
        <div class="sidecar-row"><span>Stop</span><span id="stopCount">0</span></div>
        <div class="sidecar-row"><span>Lap</span><span id="lapCount">0</span></div>
        <div class="sidecar-row"><span>Reset</span><span id="resetCount">0</span></div>
      </aside>
    `;
  }

  function updateDOM() {
    const ids = ['startCount', 'stopCount', 'lapCount', 'resetCount'];
    const keys = ['start', 'stop', 'lap', 'reset'];
    keys.forEach((key, i) => {
      const el = document.getElementById(ids[i]);
      if (el) el.textContent = counts[key];
    });
    save();
  }

  function record(button) {
    if (counts.hasOwnProperty(button)) {
      counts[button]++;
      updateDOM();
    }
  }

  load();

  return {
    record,
    render,
    update: updateDOM,
    getCounts: () => ({ ...counts })
  };
})();
