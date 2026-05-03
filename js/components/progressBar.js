export function renderProgressBar(container, current, total) {
  const pct = Math.round((current / total) * 100);
  container.innerHTML = `<div class="progress-bar-container"><div class="progress-bar-fill" style="width:${pct}%"></div></div>`;
}
