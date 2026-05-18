import type { GameState } from './gameEngine';

const STORAGE_KEY = 'minguo-education-committee-save';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isQuizResultRecord(value: unknown): value is GameState['quizResults'] {
  if (!isRecord(value)) {
    return false;
  }

  return Object.values(value).every((entry) => {
    if (!isRecord(entry)) {
      return false;
    }

    return typeof entry.correct === 'number' && typeof entry.total === 'number';
  });
}

function isStringRecord(value: unknown): value is Record<string, string> {
  if (!isRecord(value)) {
    return false;
  }

  return Object.values(value).every((entry) => typeof entry === 'string');
}

function isQuizProgress(value: unknown): value is NonNullable<GameState['currentQuiz']> {
  return (
    isRecord(value) &&
    typeof value.sceneId === 'string' &&
    typeof value.index === 'number'
  );
}

function isGameState(value: unknown): value is GameState {
  return (
    isRecord(value) &&
    typeof value.currentSceneId === 'string' &&
    (value.status === 'idle' || value.status === 'playing' || value.status === 'ended') &&
    (value.currentQuiz === null || isQuizProgress(value.currentQuiz)) &&
    isQuizResultRecord(value.quizResults) &&
    isStringRecord(value.choices) &&
    Array.isArray(value.stageHistory) &&
    value.stageHistory.every((entry) => typeof entry === 'string') &&
    value.saveVersion === 1
  );
}

export function saveGameState(state: GameState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function loadGameState(): GameState | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    return isGameState(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function clearGameState() {
  localStorage.removeItem(STORAGE_KEY);
}
