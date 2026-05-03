import { getState } from '../state.js';
export function renderXP() {
  return `<div class="stat-item xp"><span class="icon">⚡</span>${getState().xp}</div>`;
}
