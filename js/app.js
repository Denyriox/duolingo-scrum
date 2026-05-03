import { renderHome } from './screens/home.js';
import { renderLesson } from './screens/lesson.js';
import { renderReview } from './screens/review.js';
import { renderExam } from './screens/exam.js';
import { renderFlashcards } from './screens/flashcards.js';
import { updateStreak } from './state.js';

// ===== ROUTER =====
const app = document.getElementById('app');

export function navigate(route, params = {}) {
  window._routeParams = params;
  window.location.hash = route;
}

function handleRoute() {
  const hash = window.location.hash.slice(1) || 'home';
  const params = window._routeParams || {};
  app.innerHTML = '';
  app.scrollTop = 0;
  window.scrollTo(0, 0);

  switch (hash) {
    case 'home': renderHome(app); break;
    case 'lesson': renderLesson(app, params.lessonIndex ?? 0); break;
    case 'review': renderReview(app); break;
    case 'exam': renderExam(app); break;
    case 'flashcards': renderFlashcards(app); break;
    default: renderHome(app);
  }
}

window.addEventListener('hashchange', handleRoute);

// ===== CONFETTI =====
export function fireConfetti() {
  const container = document.getElementById('confetti-container');
  const colors = ['#58CC02','#1CB0F6','#FFC800','#CE82FF','#FF9600','#FF4B4B'];
  for (let i = 0; i < 60; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (6 + Math.random() * 8) + 'px';
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    piece.style.animationDuration = (2 + Math.random() * 2) + 's';
    piece.style.animationDelay = Math.random() * 0.5 + 's';
    container.appendChild(piece);
  }
  setTimeout(() => { container.innerHTML = ''; }, 4000);
}

// ===== INIT =====
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
updateStreak();
handleRoute();
