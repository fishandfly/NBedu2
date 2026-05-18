import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { QuizScene } from './QuizScene';

test('renders a timed quiz and submits a selected answer', async () => {
  const user = userEvent.setup();
  const onAnswer = vi.fn();

  render(
    <QuizScene
      stageLabel="高中"
      heading="高中测验"
      subheading="四选一"
      questionNumber={1}
      totalQuestions={1}
      timeLimitSeconds={8}
      question="下列何者属于自然科学？"
      options={['物理', '历史', '国文', '伦理']}
      onAnswer={onAnswer}
    />
  );

  await user.click(screen.getByRole('button', { name: '物理' }));
  expect(onAnswer).toHaveBeenCalledWith(0);
});

test('submits null when the timer expires', () => {
  vi.useFakeTimers();
  const onAnswer = vi.fn();

  render(
    <QuizScene
      stageLabel="国中"
      heading="国中测验"
      subheading="三选一"
      questionNumber={1}
      totalQuestions={1}
      timeLimitSeconds={3}
      question="中华民国国父通常指谁？"
      options={['孙中山', '蒋介石', '袁世凯']}
      onAnswer={onAnswer}
    />
  );

  act(() => {
    vi.advanceTimersByTime(3000);
  });

  expect(onAnswer).toHaveBeenCalledWith(null);
  vi.useRealTimers();
});
