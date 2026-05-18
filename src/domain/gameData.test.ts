import { expect, test } from 'vitest';
import { gameDefinition } from '../data/game';

test('defines the full stage order from primary school to ending', () => {
  expect(gameDefinition.stageOrder).toEqual([
    'primary',
    'junior',
    'senior',
    'college',
    'work',
    'ending'
  ]);
  expect(gameDefinition.initialSceneId).toBe('cover');
  expect(gameDefinition.stages.primary.entrySceneId).toBe('primary-intro');
  expect(gameDefinition.stages.senior.entrySceneId).toBe('senior-choice');
  expect(gameDefinition.scenes['ending-final'].type).toBe('ending');
});

test('provides questions with 2, 3 and 4 options for mobile answer layouts', () => {
  expect(gameDefinition.questions['primary-q1'].options).toHaveLength(2);
  expect(gameDefinition.questions['junior-q1'].options).toHaveLength(3);
  expect(gameDefinition.questions['senior-q1'].options).toHaveLength(4);
});
