import type { CampaignState } from './gameEngine';

const STORAGE_KEY = 'minguo-education-committee-save';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isCampaignState(value: unknown): value is CampaignState {
  return (
    isRecord(value) &&
    typeof value.screen === 'string' &&
    (value.status === 'idle' || value.status === 'playing' || value.status === 'ended') &&
    typeof value.currentLevelIndex === 'number' &&
    typeof value.currentRound === 'number' &&
    (typeof value.lastRoll === 'number' || value.lastRoll === null) &&
    (typeof value.pendingRound === 'number' || value.pendingRound === null) &&
    (Array.isArray(value.pendingLanes) || value.pendingLanes === null) &&
    isRecord(value.levelRecords) &&
    value.saveVersion === 1
  );
}

export function saveGameState(state: CampaignState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function loadGameState(): CampaignState | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    return isCampaignState(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function clearGameState() {
  localStorage.removeItem(STORAGE_KEY);
}
