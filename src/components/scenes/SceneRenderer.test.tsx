import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { gameDefinition } from '../../data/game';
import { createInitialGameState } from '../../lib/gameEngine';
import { SceneRenderer } from './SceneRenderer';

test('renders the cover scene and starts from the cover button', async () => {
  const user = userEvent.setup();
  const onStart = vi.fn();

  render(
    <SceneRenderer
      scene={gameDefinition.scenes.cover}
      state={createInitialGameState(gameDefinition)}
      definition={gameDefinition}
      onStart={onStart}
      onContinue={vi.fn()}
      onAnswer={vi.fn()}
      onChoice={vi.fn()}
      canContinue={false}
    />
  );

  await user.click(screen.getByRole('button', { name: '开始新人生' }));
  expect(onStart).toHaveBeenCalledTimes(1);
});

test('renders the senior choice scene and forwards the selected branch', async () => {
  const user = userEvent.setup();
  const onChoice = vi.fn();

  render(
    <SceneRenderer
      scene={gameDefinition.scenes['senior-choice']}
      state={{
        ...createInitialGameState(gameDefinition),
        status: 'playing',
        currentSceneId: 'senior-choice'
      }}
      definition={gameDefinition}
      onStart={vi.fn()}
      onContinue={vi.fn()}
      onAnswer={vi.fn()}
      onChoice={onChoice}
      canContinue={false}
    />
  );

  await user.click(screen.getByRole('button', { name: '理组' }));
  expect(onChoice).toHaveBeenCalledWith('science');
});
