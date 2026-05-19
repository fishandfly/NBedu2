import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { App } from './App';

test('renders the game cover title and start button', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: '教育委员会' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '开始挑战路线' })).toBeInTheDocument();
});
