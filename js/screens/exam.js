import { EXAM_QUESTIONS } from '../data.js';
import { addXP, getState, saveState, updateStreak } from '../state.js';
import { navigate, fireConfetti } from '../app.js';
import { renderHearts } from '../components/hearts.js';

export function renderExam(app) {
  const questions = [...EXAM_QUESTIONS].sort(() => Math.random() - 0.5);
  let current = 0;
  let correct = 0;
  let answered = false;

  function render() {
    if (current >= questions.length) return showResults();
    const step = questions[current];
    const pct = Math.round((current / questions.length) * 100);
    answered = false;

    app.innerHTML = `
      <div class="lesson-header">
        <button class="close-btn" id="close-exam">✕</button>
        <div class="progress-bar-container"><div class="progress-bar-fill" style="width:${pct}%;background:linear-gradient(90deg,var(--accent-yellow),var(--accent-orange))"></div></div>
        <div style="font-size:.85rem;font-weight:700;color:var(--accent-yellow)">📝 Examen</div>
      </div>
      <div class="lesson-body"><div class="lesson-content" id="step-content"></div></div>`;

    document.getElementById('close-exam').onclick = () => navigate('home');
    const content = document.getElementById('step-content');

    if (step.type === 'mc' || step.type === 'scenario') renderMC(content, step);
    else if (step.type === 'tf') renderTF(content, step);
    else if (step.type === 'fill') renderFill(content, step);
    else if (step.type === 'sort') renderSort(content, step);
    else if (step.type === 'classify') renderClassify(content, step);
    else { current++; render(); }
  }

  function handleAnswer(isCorrect, explain) {
    if (answered) return;
    answered = true;
    if (isCorrect) correct++;
    showFeedback(isCorrect, explain);
  }

  function showFeedback(isCorrect, explain) {
    const panel = document.createElement('div');
    panel.className = `feedback-panel ${isCorrect ? 'correct' : 'incorrect'}`;
    panel.innerHTML = `
      <div class="feedback-title">${isCorrect ? '✅ ¡Correcto!' : '❌ Incorrecto'}</div>
      <div class="feedback-explanation">${explain || ''}</div>
      <button class="btn ${isCorrect ? 'btn-primary' : 'btn-danger'} btn-block" id="fb-continue">Continuar</button>`;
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
        handleAnswer(idx === step.answer, step.explain);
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
        handleAnswer(val === step.answer, step.explain);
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
      const ok = answers.some(a => val === a || val === a.replace(/[áéíóú]/g, m => ({á:'a',é:'e',í:'i',ó:'o',ú:'u'}[m])));
      input.classList.add(ok ? 'correct' : 'incorrect');
      input.disabled = true;
      handleAnswer(ok, step.explain);
    };
  }

  function renderSort(el, step) {
    let order = [...step.items].sort(() => Math.random() - 0.5);
    function draw() {
      el.innerHTML = `
        <div class="question-area anim-fade">
          <div class="question-text">${step.q}</div>
          <div class="sort-container" id="sort-list">
            ${order.map((item, i) => `<div class="sort-item" data-i="${i}"><span class="sort-num">${i + 1}</span>${item}</div>`).join('')}
          </div>
          <div style="height:12px"></div>
          <button class="btn btn-primary btn-block" id="sort-check">Comprobar orden</button>
        </div>`;
      let sel = null;
      el.querySelectorAll('.sort-item').forEach(item => {
        item.onclick = () => {
          if (answered) return;
          if (sel === null) { sel = parseInt(item.dataset.i); item.style.borderColor = 'var(--accent-blue)'; }
          else { const o = parseInt(item.dataset.i); [order[sel], order[o]] = [order[o], order[sel]]; sel = null; draw(); }
        };
      });
      document.getElementById('sort-check').onclick = () => {
        if (answered) return;
        handleAnswer(order.every((it, i) => it === step.items[i]), step.explain);
      };
    }
    draw();
  }

  function renderClassify(el, step) {
    let placed = {};
    step.categories.forEach(c => placed[c] = []);
    let bank = [...step.items].sort(() => Math.random() - 0.5);
    let selItem = null;

    function draw() {
      el.innerHTML = `
        <div class="question-area anim-fade">
          <div class="question-text">${step.q}</div>
          <div class="classify-categories">
            ${step.categories.map(cat => `
              <div class="classify-cat" data-cat="${cat}">
                <div class="cat-title">${cat}</div>
                ${placed[cat].map(item => `<div class="classify-item" data-placed="${cat}" data-text="${item.text}">${item.text}</div>`).join('')}
              </div>`).join('')}
          </div>
          <div class="question-hint">Toca un ítem y luego una categoría:</div>
          <div class="classify-items-bank" id="cls-bank">
            ${bank.map((item, i) => `<div class="classify-item" data-bi="${i}" style="${selItem === i ? 'border-color:var(--accent-blue)' : ''}">${item.text}</div>`).join('')}
          </div>
          <div style="height:12px"></div>
          <button class="btn btn-primary btn-block" id="cls-check" ${bank.length > 0 ? 'disabled' : ''}>Comprobar</button>
        </div>`;
      el.querySelectorAll('#cls-bank .classify-item').forEach(b => { b.onclick = () => { if (answered) return; selItem = parseInt(b.dataset.bi); draw(); }; });
      el.querySelectorAll('.classify-cat').forEach(cat => {
        cat.onclick = () => { if (answered || selItem === null) return; placed[cat.dataset.cat].push(bank[selItem]); bank.splice(selItem, 1); selItem = null; draw(); };
      });
      el.querySelectorAll('.classify-item[data-placed]').forEach(item => {
        item.onclick = () => { if (answered) return; const c = item.dataset.placed; const t = item.dataset.text; const idx = placed[c].findIndex(x => x.text === t); if (idx >= 0) { bank.push(placed[c][idx]); placed[c].splice(idx, 1); draw(); } };
      });
      const cb = document.getElementById('cls-check');
      if (cb && !cb.disabled) {
        cb.onclick = () => {
          if (answered) return;
          let ok = true;
          for (const c of step.categories) for (const it of placed[c]) if (it.cat !== c) ok = false;
          handleAnswer(ok, step.explain);
        };
      }
    }
    draw();
  }

  function showResults() {
    updateStreak();
    const score = Math.round((correct / questions.length) * 100);
    const passed = score >= 70;
    const state = getState();
    if (passed) {
      state.examPassed = true;
      state.examBestScore = Math.max(state.examBestScore, score);
      saveState();
      addXP(50);
      fireConfetti();
    }

    app.innerHTML = `
      <div class="result-screen">
        ${passed ? `
          <div class="exam-badge">
            <div class="badge-icon">🏆</div>
            <div class="badge-score">${score}%</div>
            <div class="badge-label">Aprobado</div>
          </div>
          <div class="result-title">¡Examen Aprobado!</div>
          <div class="result-subtitle">Dominaste los 3 Pilares de Scrum</div>
        ` : `
          <div class="result-icon">📚</div>
          <div class="result-title">Sigue practicando</div>
          <div class="result-subtitle">Necesitas 70% para aprobar. Obtuviste ${score}%</div>
        `}
        <div class="result-stats">
          <div class="result-stat"><div class="stat-value">${correct}</div><div class="stat-label">Correctas</div></div>
          <div class="result-stat"><div class="stat-value">${questions.length - correct}</div><div class="stat-label">Incorrectas</div></div>
        </div>
        <div class="result-actions">
          <button class="btn btn-primary btn-block" id="exam-home">Volver al inicio</button>
          <button class="btn btn-secondary btn-block" id="exam-retry">Intentar de nuevo</button>
        </div>
      </div>`;

    document.getElementById('exam-home').onclick = () => navigate('home');
    document.getElementById('exam-retry').onclick = () => renderExam(app);
  }

  render();
}
