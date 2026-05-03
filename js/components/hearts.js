export function renderHearts(count, max = 3) {
  let html = '';
  for (let i = 0; i < max; i++) {
    html += `<span class="heart-icon">${i < count ? '❤️' : '🖤'}</span>`;
  }
  return html;
}
