import type { GameState } from './gameEngine';

const STORAGE_KEY = 'minguo-education-committee-save';

export function saveGameState(state: GameState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function loadGameState(): GameState | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as GameState) : null;
}

export function clearGameState() {
  localStorage.removeItem(STORAGE_KEY);
}
