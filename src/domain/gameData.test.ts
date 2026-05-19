import { expect, test } from 'vitest';
import { campaignDefinition } from '../data/campaign';

test('defines seven upgrade levels from primary school to postdoc', () => {
  expect(campaignDefinition.levels.map((level) => level.label)).toEqual([
    '小学',
    '初中',
    '高中',
    '大学',
    '研究生',
    '博士',
    '博士后'
  ]);
});

test('provides a 30-node route for each level', () => {
  expect(campaignDefinition.levels.every((level) => Array.isArray(level.route))).toBe(true);
  expect(campaignDefinition.levels.every((level) => level.route.length === 30)).toBe(true);
});

test('uses 2 choices for primary, 3 for junior and 4 for senior+', () => {
  expect(campaignDefinition.levels[0].optionCount).toBe(2);
  expect(campaignDefinition.levels[1].optionCount).toBe(3);
  expect(campaignDefinition.levels.slice(2).every((level) => level.optionCount === 4)).toBe(true);
});
