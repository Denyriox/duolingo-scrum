import { LESSONS, LEVELS } from './data.js';
import { showToast } from './components/toast.js';

const DEFAULT_STATE = {
  xp: 0,
  streak: 0,
  lastStudyDate: null,
  lessonProgress: {},   // { lessonId: { completed:bool, stars:0-3, bestScore:0 } }
  wrongAnswers: [],      // [{ lessonId, question }]
  flashcardStatus: {},   // { index: 'know'|'study' }
  examBestScore: 0,
  examPassed: false
};

let state = loadState();

function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem('scrumlingo_state'));
    return s ? { ...DEFAULT_STATE, ...s } : { ...DEFAULT_STATE };
  } catch { return { ...DEFAULT_STATE }; }
}

export function saveState() {
  localStorage.setItem('scrumlingo_state', JSON.stringify(state));
}

export function getState() { return state; }

export function addXP(amount) {
  state.xp += amount;
  saveState();
  showToast(`+${amount} XP`, 'xp');
}

export function getLevel() {
  let lvl = LEVELS[0];
  for (const l of LEVELS) {
    if (state.xp >= l.minXP) lvl = l;
  }
  return lvl;
}

export function getNextLevel() {
  const cur = getLevel();
  const idx = LEVELS.indexOf(cur);
  return idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
}

export function updateStreak() {
  const today = new Date().toDateString();
  if (state.lastStudyDate === today) return;
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  state.streak = state.lastStudyDate === yesterday ? state.streak + 1 : 1;
  state.lastStudyDate = today;
  saveState();
}

export function isLessonUnlocked(index) {
  if (index === 0) return true;
  const prevId = LESSONS[index - 1].id;
  return state.lessonProgress[prevId]?.completed === true;
}

export function completeLessonProgress(lessonId, stars, score) {
  const prev = state.lessonProgress[lessonId];
  state.lessonProgress[lessonId] = {
    completed: true,
    stars: Math.max(stars, prev?.stars || 0),
    bestScore: Math.max(score, prev?.bestScore || 0)
  };
  saveState();
}

export function addWrongAnswer(lessonId, question) {
  const exists = state.wrongAnswers.find(w => w.q === question.q);
  if (!exists) {
    state.wrongAnswers.push({ lessonId, ...question });
    saveState();
  }
}

export function removeWrongAnswer(q) {
  state.wrongAnswers = state.wrongAnswers.filter(w => w.q !== q);
  saveState();
}
