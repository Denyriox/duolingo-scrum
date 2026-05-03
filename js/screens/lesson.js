import { LESSONS } from '../data.js';
import { addXP, completeLessonProgress, addWrongAnswer, updateStreak } from '../state.js';
import { navigate, fireConfetti } from '../app.js';
import { renderHearts } from '../components/hearts.js';

export function renderLesson(app, lessonIndex) {
  const lesson = LESSONS[lessonIndex];
  if (!lesson) return navigate('home');

  let currentStep = 0;
  let hearts = 3;
  let correctCount = 0;
  let totalQuestions = lesson.steps.filter(s => s.type !== 'theory').length;
  let answered = false;

  function render() {
    const step = lesson.steps[currentStep];
    const pct = Math.round((currentStep / lesson.steps.length) * 100);

    app.innerHTML = `
      <div class="lesson-header">
        <button class="close-btn" id="close-lesson">✕</button>
        <div class="progress-bar-container"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
        <div class="hearts-display">${renderHearts(hearts)}</div>
      </div>
      <div class="lesson-body"><div class="lesson-content" id="step-content"></div></div>`;

    document.getElementById('close-lesson').onclick = () => navigate('home');
    const content = document.getElementById('step-content');
    answered = false;

    if (step.type === 'theory') renderTheory(content, step);
    else if (step.type === 'mc' || step.type === 'scenario') renderMC(content, step);
    else if (step.type === 'tf') renderTF(content, step);
    else if (step.type === 'fill') renderFill(content, step);
    else if (step.type === 'sort') renderSort(content, step);
    else if (step.type === 'match') renderMatch(content, step);
    else if (step.type === 'classify') renderClassify(content, step);
  }

  function nextStep() {
    currentStep++;
    if (currentStep >= lesson.steps.length) return showResults();
    render();
  }

  function handleCorrect(explain) {
    if (answered) return;
    answered = true;
    correctCount++;
    addXP(10);
    showFeedback(true, explain);
  }

  function handleIncorrect(explain, question) {
    if (answered) return;
    answered = true;
    hearts--;
    addWrongAnswer(lesson.id, question);
    showFeedback(false, explain);
    if (hearts <= 0) {
      setTimeout(() => {
        app.innerHTML = `
          <div class="result-screen">
            <div class="result-icon">💔</div>
            <div class="result-title">¡Sin vidas!</div>
            <div class="result-subtitle">No te preocupes, puedes intentarlo de nuevo</div>
            <div class="result-actions">
              <button class="btn btn-primary btn-block" id="retry-btn">Reintentar</button>
              <button class="btn btn-secondary btn-block" id="home-btn">Volver al inicio</button>
            </div>
          </div>`;
        document.getElementById('retry-btn').onclick = () => renderLesson(app, lessonIndex);
        document.getElementById('home-btn').onclick = () => navigate('home');
      }, 1800);
    }
  }

  function showFeedback(correct, explain) {
    const existing = document.querySelector('.feedback-panel');
    if (existing) existing.remove();

    const panel = document.createElement('div');
    panel.className = `feedback-panel ${correct ? 'correct' : 'incorrect'}`;
    panel.innerHTML = `
      <div class="feedback-title">${correct ? '✅ ¡Correcto!' : '❌ Incorrecto'}</div>
      <div class="feedback-explanation">${explain || ''}</div>
      <button class="btn ${correct ? 'btn-primary' : 'btn-danger'} btn-block" id="fb-continue">Continuar</button>`;
    document.body.appendChild(panel);
    document.getElementById('fb-continue').onclick = () => { panel.remove(); nextStep(); };
  }

  // ===== RENDERERS =====
  function renderTheory(el, step) {
    const slideImg = step.slide ? `<img class="slide-img" src="data/files/guion_pilares_scrum slide ${step.slide}.png" alt="Slide ${step.slide}">` : '';
    el.innerHTML = `
      <div class="theory-card">
        <div class="theory-label">${step.label || 'CONCEPTO'}</div>
        <h2>${step.title}</h2>
        <p>${step.text}</p>
        ${slideImg}
      </div>
      <button class="btn btn-primary btn-block" id="theory-next">Continuar</button>`;
    document.getElementById('theory-next').onclick = nextStep;
  }

  function renderMC(el, step) {
    const optsHTML = step.opts.map((o, i) => `<button class="option-btn" data-i="${i}">${o}</button>`).join('');
    el.innerHTML = `
      <div class="question-area anim-fade">
        <div class="question-text">${step.q}</div>
        <div class="options-list">${optsHTML}</div>
      </div>`;
    el.querySelectorAll('.option-btn').forEach(btn => {
      btn.onclick = () => {
        if (answered) return;
        const idx = parseInt(btn.dataset.i);
        el.querySelectorAll('.option-btn').forEach((b, j) => {
          if (j === step.answer) b.classList.add('correct');
          else if (j === idx) b.classList.add('incorrect');
          b.style.pointerEvents = 'none';
        });
        if (idx === step.answer) handleCorrect(step.explain);
        else handleIncorrect(step.explain, step);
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
        if (answered) return;
        const val = btn.dataset.val === 'true';
        el.querySelectorAll('.tf-btn').forEach(b => {
          const bVal = b.dataset.val === 'true';
          if (bVal === step.answer) b.classList.add('correct');
          else if (bVal === val) b.classList.add('incorrect');
          b.style.pointerEvents = 'none';
        });
        if (val === step.answer) handleCorrect(step.explain);
        else handleIncorrect(step.explain, step);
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
    const blank = document.getElementById('blank-display');
    input.focus();
    input.oninput = () => { blank.textContent = input.value; };
    input.onkeydown = (e) => { if (e.key === 'Enter') document.getElementById('fill-check').click(); };
    document.getElementById('fill-check').onclick = () => {
      if (answered) return;
      const val = input.value.trim().toLowerCase();
      const answers = step.answer.toLowerCase().split(', ');
      const correct = answers.some(a => val === a || val === a.replace(/[áéíóú]/g, m => ({á:'a',é:'e',í:'i',ó:'o',ú:'u'}[m])));
      input.classList.add(correct ? 'correct' : 'incorrect');
      input.disabled = true;
      if (correct) handleCorrect(step.explain);
      else handleIncorrect(step.explain, step);
    };
  }

  function renderSort(el, step) {
    let order = [...step.items].sort(() => Math.random() - 0.5);
    function renderSortItems() {
      el.innerHTML = `
        <div class="question-area anim-fade">
          <div class="question-text">${step.q}</div>
          <div class="sort-container" id="sort-list">
            ${order.map((item, i) => `<div class="sort-item" draggable="true" data-i="${i}"><span class="sort-num">${i + 1}</span>${item}</div>`).join('')}
          </div>
          <div style="height:12px"></div>
          <button class="btn btn-primary btn-block" id="sort-check">Comprobar orden</button>
        </div>`;
      // Simple click-to-swap sort
      let selected = null;
      el.querySelectorAll('.sort-item').forEach(item => {
        item.onclick = () => {
          if (answered) return;
          if (selected === null) {
            selected = parseInt(item.dataset.i);
            item.style.borderColor = 'var(--accent-blue)';
          } else {
            const other = parseInt(item.dataset.i);
            [order[selected], order[other]] = [order[other], order[selected]];
            selected = null;
            renderSortItems();
          }
        };
      });
      document.getElementById('sort-check').onclick = () => {
        if (answered) return;
        const correct = order.every((item, i) => item === step.items[i]);
        if (correct) handleCorrect(step.explain);
        else handleIncorrect(step.explain, step);
      };
    }
    renderSortItems();
  }

  function renderMatch(el, step) {
    const rights = [...step.pairs.map(p => p.right)].sort(() => Math.random() - 0.5);
    let assignments = new Array(step.pairs.length).fill(null);
    let bankItems = [...rights];
    let selectedBank = null;

    function renderMatchUI() {
      el.innerHTML = `
        <div class="question-area anim-fade">
          <div class="question-text">${step.q}</div>
          <div class="match-container">
            ${step.pairs.map((p, i) => `
              <div class="match-pair">
                <div class="match-left">${p.left}</div>
                <div class="match-right ${assignments[i] ? 'matched' : ''}" data-slot="${i}">${assignments[i] || 'Toca para asignar'}</div>
              </div>`).join('')}
          </div>
          <div style="height:12px"></div>
          <div class="question-hint">Opciones disponibles:</div>
          <div class="classify-items-bank" id="match-bank">
            ${bankItems.map((item, i) => `<div class="classify-item" data-bi="${i}" style="${selectedBank === i ? 'border-color:var(--accent-blue)' : ''}">${item}</div>`).join('')}
          </div>
          <div style="height:12px"></div>
          <button class="btn btn-primary btn-block" id="match-check" ${bankItems.length > 0 ? 'disabled' : ''}>Comprobar</button>
        </div>`;

      el.querySelectorAll('#match-bank .classify-item').forEach(b => {
        b.onclick = () => {
          if (answered) return;
          selectedBank = parseInt(b.dataset.bi);
          renderMatchUI();
        };
      });

      el.querySelectorAll('.match-right:not(.matched)').forEach(slot => {
        slot.onclick = () => {
          if (answered || selectedBank === null) return;
          const si = parseInt(slot.dataset.slot);
          assignments[si] = bankItems[selectedBank];
          bankItems.splice(selectedBank, 1);
          selectedBank = null;
          renderMatchUI();
        };
      });
      el.querySelectorAll('.match-right.matched').forEach(slot => {
        slot.onclick = () => {
          if (answered) return;
          const si = parseInt(slot.dataset.slot);
          bankItems.push(assignments[si]);
          assignments[si] = null;
          renderMatchUI();
        };
      });

      const checkBtn = document.getElementById('match-check');
      if (checkBtn && !checkBtn.disabled) {
        checkBtn.onclick = () => {
          if (answered) return;
          const correct = step.pairs.every((p, i) => assignments[i] === p.right);
          if (correct) handleCorrect(step.explain);
          else handleIncorrect(step.explain, step);
        };
      }
    }
    renderMatchUI();
  }

  function renderClassify(el, step) {
    let placed = {};
    step.categories.forEach(c => placed[c] = []);
    let bank = [...step.items].sort(() => Math.random() - 0.5);
    let selectedItem = null;

    function renderClassifyUI() {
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
            ${bank.map((item, i) => `<div class="classify-item" data-bi="${i}" style="${selectedItem === i ? 'border-color:var(--accent-blue);background:var(--bg-card-hover)' : ''}">${item.text}</div>`).join('')}
          </div>
          <div style="height:12px"></div>
          <button class="btn btn-primary btn-block" id="cls-check" ${bank.length > 0 ? 'disabled' : ''}>Comprobar</button>
        </div>`;

      el.querySelectorAll('#cls-bank .classify-item').forEach(b => {
        b.onclick = () => {
          if (answered) return;
          selectedItem = parseInt(b.dataset.bi);
          renderClassifyUI();
        };
      });

      el.querySelectorAll('.classify-cat').forEach(cat => {
        cat.onclick = () => {
          if (answered || selectedItem === null) return;
          const catName = cat.dataset.cat;
          placed[catName].push(bank[selectedItem]);
          bank.splice(selectedItem, 1);
          selectedItem = null;
          renderClassifyUI();
        };
      });

      el.querySelectorAll('.classify-item[data-placed]').forEach(item => {
        item.onclick = () => {
          if (answered) return;
          const cat = item.dataset.placed;
          const text = item.dataset.text;
          const idx = placed[cat].findIndex(x => x.text === text);
          if (idx >= 0) {
            bank.push(placed[cat][idx]);
            placed[cat].splice(idx, 1);
            renderClassifyUI();
          }
        };
      });

      const checkBtn = document.getElementById('cls-check');
      if (checkBtn && !checkBtn.disabled) {
        checkBtn.onclick = () => {
          if (answered) return;
          let allCorrect = true;
          for (const cat of step.categories) {
            for (const item of placed[cat]) {
              if (item.cat !== cat) allCorrect = false;
            }
          }
          if (allCorrect) handleCorrect(step.explain);
          else handleIncorrect(step.explain, step);
        };
      }
    }
    renderClassifyUI();
  }

  // ===== RESULTS =====
  function showResults() {
    updateStreak();
    const stars = hearts === 3 ? 3 : hearts === 2 ? 2 : 1;
    const score = Math.round((correctCount / totalQuestions) * 100);
    const bonusXP = stars * 10;
    addXP(bonusXP);
    completeLessonProgress(lesson.id, stars, score);
    fireConfetti();

    app.innerHTML = `
      <div class="result-screen">
        <div class="result-icon">🎉</div>
        <div class="result-title">¡Lección Completada!</div>
        <div class="result-subtitle">${lesson.title}</div>
        <div class="result-stars">
          ${[1, 2, 3].map(s => `<span class="star">${s <= stars ? '⭐' : '☆'}</span>`).join('')}
        </div>
        <div class="result-stats">
          <div class="result-stat"><div class="stat-value">${score}%</div><div class="stat-label">Precisión</div></div>
          <div class="result-stat"><div class="stat-value">+${bonusXP + correctCount * 10}</div><div class="stat-label">XP Total</div></div>
        </div>
        <div class="result-actions">
          <button class="btn btn-primary btn-block" id="res-continue">Continuar</button>
          <button class="btn btn-secondary btn-block" id="res-retry">Repetir lección</button>
        </div>
      </div>`;

    document.getElementById('res-continue').onclick = () => navigate('home');
    document.getElementById('res-retry').onclick = () => renderLesson(app, lessonIndex);
  }

  render();
}
