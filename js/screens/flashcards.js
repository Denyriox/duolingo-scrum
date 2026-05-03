import { FLASHCARDS } from '../data.js';
import { getState, saveState } from '../state.js';
import { navigate } from '../app.js';

export function renderFlashcards(app) {
  const state = getState();
  let cards = FLASHCARDS.map((c, i) => ({ ...c, index: i }));
  // Prioritize 'study' cards
  cards.sort((a, b) => {
    const sa = state.flashcardStatus[a.index] || 'new';
    const sb = state.flashcardStatus[b.index] || 'new';
    if (sa === 'study' && sb !== 'study') return -1;
    if (sb === 'study' && sa !== 'study') return 1;
    return 0;
  });

  let current = 0;
  let flipped = false;

  function render() {
    if (current >= cards.length) current = 0;
    const card = cards[current];
    const status = state.flashcardStatus[card.index] || 'new';
    flipped = false;

    app.innerHTML = `
      <div class="lesson-header">
        <button class="close-btn" id="close-fc">✕</button>
        <div style="flex:1;text-align:center;font-weight:800;color:var(--text-secondary)">🃏 Tarjetas de Estudio</div>
        <div></div>
      </div>
      <div class="flashcard-screen">
        <div class="flashcard-counter">${current + 1} / ${cards.length} ${status === 'know' ? '✅' : status === 'study' ? '📖' : ''}</div>
        <div class="flashcard-wrapper">
          <div class="flashcard" id="flashcard">
            <div class="flashcard-face flashcard-front">
              <div class="flashcard-label">Pregunta</div>
              <div class="flashcard-text">${card.front}</div>
              <div class="flashcard-tap">Toca para ver la respuesta</div>
            </div>
            <div class="flashcard-face flashcard-back">
              <div class="flashcard-label">Respuesta</div>
              <div class="flashcard-text">${card.back}</div>
            </div>
          </div>
        </div>
        <div class="flashcard-actions">
          <button class="btn btn-danger btn-block btn-sm" id="fc-study">📖 Estudiar más</button>
          <button class="btn btn-primary btn-block btn-sm" id="fc-know">✅ Lo sé</button>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:16px">
          <button class="btn btn-secondary btn-sm" id="fc-prev">← Anterior</button>
          <button class="btn btn-secondary btn-sm" id="fc-next">Siguiente →</button>
        </div>
      </div>`;

    document.getElementById('close-fc').onclick = () => navigate('home');
    document.getElementById('flashcard').onclick = () => {
      document.getElementById('flashcard').classList.toggle('flipped');
      flipped = !flipped;
    };
    document.getElementById('fc-study').onclick = () => {
      state.flashcardStatus[card.index] = 'study';
      saveState();
      current++;
      render();
    };
    document.getElementById('fc-know').onclick = () => {
      state.flashcardStatus[card.index] = 'know';
      saveState();
      current++;
      render();
    };
    document.getElementById('fc-prev').onclick = () => { current = current > 0 ? current - 1 : cards.length - 1; render(); };
    document.getElementById('fc-next').onclick = () => { current++; render(); };
  }

  render();
}
