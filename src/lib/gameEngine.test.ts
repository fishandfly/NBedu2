import { expect, test } from 'vitest';
import { gameDefinition } from '../data/game';
import {
  applyChoice,
  continueScene,
  createInitialGameState,
  startNewGame,
  submitQuizAnswer
} from './gameEngine';
import { loadGameState, saveGameState } from './storage';

test('starts a new game at the primary intro scene', () => {
  const state = startNewGame(gameDefinition);
  expect(state.currentSceneId).toBe('primary-intro');
  expect(state.status).toBe('playing');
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
