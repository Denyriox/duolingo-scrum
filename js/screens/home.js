import { LESSONS } from '../data.js';
import { getState, getLevel, getNextLevel, isLessonUnlocked } from '../state.js';
import { navigate } from '../app.js';
import { renderStreak } from '../components/streakCounter.js';
import { renderXP } from '../components/xpBar.js';

export function renderHome(app) {
  const state = getState();
  const level = getLevel();
  const next = getNextLevel();

  let nodesHTML = '';
  LESSONS.forEach((lesson, i) => {
    const progress = state.lessonProgress[lesson.id];
    const unlocked = isLessonUnlocked(i);
    const completed = progress?.completed;
    const statusClass = completed ? 'completed' : (unlocked ? 'available' : 'locked');
    const starsHTML = completed
      ? Array.from({ length: 3 }, (_, s) => `<span>${s < progress.stars ? '⭐' : '☆'}</span>`).join('')
      : '';

    nodesHTML += `
      <div class="lesson-node anim-fade" style="animation-delay:${i * 0.08}s" data-index="${i}">
        <div class="node-circle ${statusClass}" data-index="${i}">
          ${completed ? '✅' : (unlocked ? lesson.icon : '🔒')}
        </div>
        <div class="node-info">
          <div class="node-title">${lesson.title}</div>
          <div class="node-subtitle">${lesson.subtitle}</div>
          ${starsHTML ? `<div class="node-stars">${starsHTML}</div>` : ''}
        </div>
      </div>`;
  });

  // Exam node
  const allDone = LESSONS.every((l) => state.lessonProgress[l.id]?.completed);
  const examClass = allDone ? (state.examPassed ? 'completed' : 'available') : 'locked';
  nodesHTML += `
    <div class="lesson-node anim-fade" style="animation-delay:${LESSONS.length * 0.08}s" data-route="exam">
      <div class="node-circle ${examClass}" data-route="exam">
        ${state.examPassed ? '🏆' : (allDone ? '📝' : '🔒')}
      </div>
      <div class="node-info">
        <div class="node-title">Examen Final</div>
        <div class="node-subtitle">Demuestra tu conocimiento</div>
        ${state.examPassed ? '<div class="node-stars"><span>⭐</span><span>⭐</span><span>⭐</span></div>' : ''}
      </div>
    </div>`;

  const xpForNext = next ? next.minXP - state.xp : 0;
  const xpPct = next ? Math.min(100, ((state.xp - getLevel().minXP) / (next.minXP - getLevel().minXP)) * 100) : 100;

  app.innerHTML = `
    <div class="header-bar">
      <div class="logo">ScrumLingo</div>
      <div class="header-stats">
        ${renderStreak()}
        ${renderXP()}
        <div class="stat-item level"><span class="icon">${level.icon}</span>${level.name}</div>
      </div>
    </div>

    <div class="home-screen">
      <div style="padding:16px 0 8px;text-align:center">
        <div style="font-size:.75rem;color:var(--text-dim);font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">
          ${next ? `${xpForNext} XP para ${next.name}` : '¡Nivel máximo!'}
        </div>
        <div class="progress-bar-container" style="height:10px">
          <div class="progress-bar-fill" style="width:${xpPct}%;background:linear-gradient(90deg,var(--accent-purple),var(--accent-blue))"></div>
        </div>
      </div>

      <div class="map-container">
        <div class="map-path"></div>
        ${nodesHTML}
      </div>
    </div>

    <div class="bottom-nav">
      <div class="nav-item active" data-nav="home"><span class="nav-icon">🏠</span>Inicio</div>
      <div class="nav-item" data-nav="flashcards"><span class="nav-icon">🃏</span>Tarjetas</div>
      <div class="nav-item" data-nav="review"><span class="nav-icon">🔄</span>Repaso</div>
    </div>
    <div class="nav-spacer"></div>`;

  // Events
  app.querySelectorAll('.node-circle.available').forEach(n => {
    n.addEventListener('click', () => {
      const idx = n.dataset.index;
      if (idx !== undefined) navigate('lesson', { lessonIndex: parseInt(idx) });
    });
  });
  app.querySelectorAll('.node-circle.completed').forEach(n => {
    n.addEventListener('click', () => {
      const idx = n.dataset.index;
      if (idx !== undefined) navigate('lesson', { lessonIndex: parseInt(idx) });
    });
  });
  app.querySelector('[data-route="exam"].available, [data-route="exam"].completed')?.addEventListener('click', () => navigate('exam'));

  app.querySelectorAll('.nav-item').forEach(n => {
    n.addEventListener('click', () => {
      const route = n.dataset.nav;
      if (route === 'home') navigate('home');
      else if (route === 'flashcards') navigate('flashcards');
      else if (route === 'review') navigate('review');
    });
  });
}
