import { getState, removeWrongAnswer, addXP, updateStreak } from '../state.js';
import { navigate } from '../app.js';
import { renderHearts } from '../components/hearts.js';
import { showToast } from '../components/toast.js';

export function renderReview(app) {
  const state = getState();
  const questions = [...state.wrongAnswers];

  if (questions.length === 0) {
    app.innerHTML = `
      <div class="lesson-header">
        <button class="close-btn" id="close-review">✕</button>
        <div style="flex:1"></div>
      </div>
      <div class="empty-state">
        <div class="empty-icon">✨</div>
        <p>¡No tienes errores pendientes!</p>
        <p style="color:var(--text-dim);margin-top:8px;font-size:.85rem">Completa lecciones para que aparezcan aquí las preguntas que fallaste.</p>
        <button class="btn btn-secondary" style="margin-top:20px" id="back-home">Volver al inicio</button>
      </div>`;
    document.getElementById('close-review').onclick = () => navigate('home');
    document.getElementById('back-home').onclick = () => navigate('home');
    return;
  }

  let current = 0;
  let answered = false;
  let fixed = 0;

  function render() {
    if (current >= questions.length) return showDone();
    const step = questions[current];
    const pct = Math.round((current / questions.length) * 100);
    answered = false;

    app.innerHTML = `
      <div class="lesson-header">
        <button class="close-btn" id="close-review">✕</button>
        <div class="progress-bar-container"><div class="progress-bar-fill" style="width:${pct}%;background:linear-gradient(90deg,var(--accent-orange),var(--accent-yellow))"></div></div>
        <div style="font-size:.85rem;font-weight:700;color:var(--accent-orange)">🔄 Repaso</div>
      </div>
      <div class="lesson-body"><div class="lesson-content" id="step-content"></div></div>`;

    document.getElementById('close-review').onclick = () => navigate('home');
    const content = document.getElementById('step-content');

    if (step.type === 'mc' || step.type === 'scenario') renderMC(content, step);
    else if (step.type === 'tf') renderTF(content, step);
    else if (step.type === 'fill') renderFill(content, step);
    else { current++; render(); }
  }

  function handleAnswer(correct, step, explain) {
    if (answered) return;
    answered = true;
    if (correct) {
      fixed++;
      removeWrongAnswer(step.q);
      addXP(5);
    }
    showFeedback(correct, explain);
  }

  function showFeedback(correct, explain) {
    const panel = document.createElement('div');
    panel.className = `feedback-panel ${correct ? 'correct' : 'incorrect'}`;
    panel.innerHTML = `
      <div class="feedback-title">${correct ? '✅ ¡Correcto!' : '❌ Incorrecto'}</div>
      <div class="feedback-explanation">${explain || ''}</div>
      <button class="btn ${correct ? 'btn-primary' : 'btn-danger'} btn-block" id="fb-continue">Continuar</button>`;
    document.body.appendChild(panel);
    document.getElementById('fb-continue').onclick = () => { panel.remove(); current++; render(); };
  }

  function renderMC(el, step) {
    el.innerHTML = `
      <div class="question-area anim-fade">
        <div class="question-text">${step.q}</div>
        <div class="options-list">${step.opts.map((o, i) => `<button class="option-btn" data-i="${i}">${o}</button>`).join('')}</div>
      </div>`;
    el.querySelectorAll('.option-btn').forEach(btn => {
      btn.onclick = () => {
        const idx = parseInt(btn.dataset.i);
        el.querySelectorAll('.option-btn').forEach((b, j) => {
          if (j === step.answer) b.classList.add('correct');
          else if (j === idx) b.classList.add('incorrect');
          b.style.pointerEvents = 'none';
        });
        handleAnswer(idx === step.answer, step, step.explain);
      };
    });
  }

  function renderTF(el, step) {
    el.innerHTML = `
      <div class="question-area anim-fade">
        <div class="question-text">${step.q}</div>
        <div class="tf-options">
          <button class="tf-btn" data-val="true">✅ Verdadero</button>
          <button class="tf-btn" data-val="false">❌ Falso</button>
        </div>
      </div>`;
    el.querySelectorAll('.tf-btn').forEach(btn => {
      btn.onclick = () => {
        const val = btn.dataset.val === 'true';
        el.querySelectorAll('.tf-btn').forEach(b => {
          const bVal = b.dataset.val === 'true';
          if (bVal === step.answer) b.classList.add('correct');
          else if (bVal === val) b.classList.add('incorrect');
          b.style.pointerEvents = 'none';
        });
        handleAnswer(val === step.answer, step, step.explain);
      };
    });
  }

  function renderFill(el, step) {
    const parts = step.q.split('______');
    el.innerHTML = `
      <div class="question-area anim-fade">
        <div class="fill-sentence">${parts[0]}<span class="fill-blank" id="blank-display"></span>${parts[1] || ''}</div>
        <input class="fill-input" id="fill-input" type="text" placeholder="Escribe tu respuesta..." autocomplete="off">
        <div style="height:12px"></div>
        <button class="btn btn-primary btn-block" id="fill-check">Comprobar</button>
      </div>`;
    const input = document.getElementById('fill-input');
    input.focus();
    input.oninput = () => { document.getElementById('blank-display').textContent = input.value; };
    input.onkeydown = (e) => { if (e.key === 'Enter') document.getElementById('fill-check').click(); };
    document.getElementById('fill-check').onclick = () => {
      const val = input.value.trim().toLowerCase();
      const answers = step.answer.toLowerCase().split(', ');
      const correct = answers.some(a => val === a || val === a.replace(/[áéíóú]/g, m => ({á:'a',é:'e',í:'i',ó:'o',ú:'u'}[m])));
      input.classList.add(correct ? 'correct' : 'incorrect');
      input.disabled = true;
      handleAnswer(correct, step, step.explain);
    };
  }

  function showDone() {
    updateStreak();
    app.innerHTML = `
      <div class="result-screen">
        <div class="result-icon">🔄</div>
        <div class="result-title">Repaso Completado</div>
        <div class="result-subtitle">Corregiste ${fixed} de ${questions.length} preguntas</div>
        <div class="result-actions">
          <button class="btn btn-primary btn-block" id="done-btn">Volver al inicio</button>
        </div>
      </div>`;
    document.getElementById('done-btn').onclick = () => navigate('home');
  }

  render();
}
