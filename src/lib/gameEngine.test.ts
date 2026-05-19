import { expect, test } from 'vitest';
import { campaignDefinition } from '../data/campaign';
import type { RouteLane } from '../domain/campaign';
import {
  chooseLane,
  continueScene,
  createInitialGameState,
  getCurrentQuestion,
  rollDice,
  startNewGame,
  submitQuizAnswer
} from './gameEngine';

test('starts a new game at the primary promotion screen', () => {
  const state = startNewGame(campaignDefinition);

  expect(state.screen).toBe('promotion');
  expect(state.status).toBe('playing');
  expect(state.currentLevelIndex).toBe(0);
});

test('rolling dice can land on a branch and choose a lane', () => {
  let started = startNewGame(campaignDefinition);
  started = continueScene(started, campaignDefinition);
  const rolled = rollDice(started, campaignDefinition, 1);

  expect(['branch', 'nodeIntro']).toContain(rolled.screen);

  if (rolled.screen === 'branch') {
    const chosen = chooseLane(rolled, 'upper', campaignDefinition);
    expect(chosen.screen).toBe('nodeIntro');
    expect(chosen.currentRun?.lane).toBe('upper');
  }
});

test('branch choice opens the selected node directly after rolling', () => {
  let started = startNewGame(campaignDefinition);
  started = continueScene(started, campaignDefinition);
  const rolled = rollDice(started, campaignDefinition, 5);

  expect(rolled.screen).toBe('branch');

  const chosen = chooseLane(rolled, 'junction', campaignDefinition);
  expect(chosen.screen).toBe('nodeIntro');
  expect(chosen.currentRun?.lane).toBe('junction');
});

test('study node goes from intro to study to quiz', () => {
  let started = startNewGame(campaignDefinition);
  started = continueScene(started, campaignDefinition);
  const branchState = {
    ...started,
    screen: 'branch' as const,
    pendingRound: 5,
    pendingLanes: ['junction'] as RouteLane[]
  };
  const chosen = chooseLane(branchState, 'junction', campaignDefinition);
  const study = continueScene(chosen, campaignDefinition);
  const quiz = continueScene(study, campaignDefinition);

  expect(chosen.currentRun?.kind).toBe('study');
  expect(study.screen).toBe('study');
  expect(quiz.screen).toBe('quiz');
});

test('submitting a whole node quiz records node result and returns to node result screen', () => {
  let state = startNewGame(campaignDefinition);
  state = continueScene(state, campaignDefinition);
  state = rollDice(state, campaignDefinition, 1);
  if (state.screen === 'branch') {
    state = chooseLane(state, 'upper', campaignDefinition);
  }
  state = continueScene(state, campaignDefinition);
  if (state.screen === 'study') {
    state = continueScene(state, campaignDefinition);
  }

  const total = state.currentRun?.questions.length ?? 0;
  for (let index = 0; index < total; index += 1) {
    const question = getCurrentQuestion(state);
    state = submitQuizAnswer(state, question?.correctIndex ?? 0, campaignDefinition);
  }

  expect(state.screen).toBe('nodeResult');
  expect(state.currentRun).not.toBeNull();
  expect(
    state.levelRecords[state.currentRun!.levelId]?.nodeResults[state.currentRun!.nodeId]?.excellent
  ).toBe(true);
});

test('promotion screen continues into route screen', () => {
  const started = startNewGame(campaignDefinition);
  const route = continueScene(started, campaignDefinition);

  expect(started.screen).toBe('promotion');
  expect(route.screen).toBe('route');
});

test('createInitialGameState returns an idle cover state', () => {
  const state = createInitialGameState();

  expect(state.screen).toBe('cover');
  expect(state.status).toBe('idle');
});
