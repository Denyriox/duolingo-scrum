import { getState } from '../state.js';
export function renderStreak() {
  const s = getState();
  return `<div class="stat-item streak"><span class="icon">🔥</span>${s.streak}</div>`;
}
