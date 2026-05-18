import { expect, test } from 'vitest';
import { gameDefinition } from '../data/game';
import {
  applyChoice,
  continueScene,
  createInitialGameState,
  startNewGame,
  submitQuizAnswer
} from './gameEngine';
import { clearGameState, loadGameState, saveGameState } from './storage';

test('starts a new game at the primary intro scene', () => {
  const state = startNewGame(gameDefinition);
  expect(state.currentSceneId).toBe('primary-intro');
  expect(state.status).toBe('playing');
  expect(state.stageHistory).toEqual(['primary']);
});

test('finishes the primary quiz and moves to the primary result scene', () => {
  const started = startNewGame(gameDefinition);
  const quizState = continueScene(started, gameDefinition);
  const answered = submitQuizAnswer(quizState, gameDefinition, 1);

  expect(answered.currentSceneId).toBe('primary-result');
  expect(answered.quizResults['primary-quiz']).toEqual({ correct: 1, total: 1 });
});

test('records a branch selection and routes to the selected next scene', () => {
  const state = {
    ...createInitialGameState(gameDefinition),
    currentSceneId: 'senior-choice',
    status: 'playing' as const
  };
  const next = applyChoice(state, gameDefinition, 'science');

  expect(next.currentSceneId).toBe('senior-intro');
  expect(next.choices['senior-choice']).toBe('science');
});

test('persists and restores saved state', () => {
  const state = startNewGame(gameDefinition);
  saveGameState(state);

  expect(loadGameState()).toEqual(state);
});

test('returns null when saved state contains invalid json', () => {
  localStorage.setItem('minguo-education-committee-save', '{bad json');

  expect(loadGameState()).toBeNull();
});

test('returns null when saved state has invalid version or shape', () => {
  localStorage.setItem(
    'minguo-education-committee-save',
    JSON.stringify({
      currentSceneId: 'primary-intro',
      status: 'playing',
      currentQuiz: null,
      quizResults: {},
      choices: {},
      stageHistory: [],
      saveVersion: 2
    })
  );
  expect(loadGameState()).toBeNull();

  localStorage.setItem(
    'minguo-education-committee-save',
    JSON.stringify({
      currentSceneId: 'primary-intro',
      status: 'playing',
      currentQuiz: null,
      quizResults: 'bad-shape',
      choices: {},
      stageHistory: [],
      saveVersion: 1
    })
  );
  expect(loadGameState()).toBeNull();
});

test('submits answers using the current quiz scene when saved quiz progress is stale', () => {
  const state = {
    ...createInitialGameState(gameDefinition),
    currentSceneId: 'primary-quiz',
    status: 'playing' as const,
    currentQuiz: { sceneId: 'junior-quiz', index: 99 }
  };

  const answered = submitQuizAnswer(state, gameDefinition, 1);

  expect(answered.currentSceneId).toBe('primary-result');
  expect(answered.currentQuiz).toBeNull();
  expect(answered.quizResults['primary-quiz']).toEqual({ correct: 1, total: 1 });
});

test('throws a clear error when submitting an answer outside a quiz scene', () => {
  const state = {
    ...createInitialGameState(gameDefinition),
    currentSceneId: 'primary-intro',
    status: 'playing' as const
  };

  expect(() => submitQuizAnswer(state, gameDefinition, 1)).toThrow(
    'Scene "primary-intro" must be a quiz scene.'
  );
});

test('clearGameState removes the saved state', () => {
  const state = startNewGame(gameDefinition);
  saveGameState(state);
  clearGameState();

  expect(loadGameState()).toBeNull();
});
