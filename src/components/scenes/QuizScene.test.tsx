import { act, cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import { QuizScene } from './QuizScene';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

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

test('resets submission state when moving to the next question', async () => {
  const user = userEvent.setup();
  const onAnswer = vi.fn();
  const { rerender, container } = render(
    <QuizScene
      stageLabel="高中"
      heading="高中测验"
      subheading="四选一"
      questionNumber={1}
      totalQuestions={2}
      timeLimitSeconds={8}
      question="下列何者属于自然科学？"
      options={['物理', '历史', '国文', '伦理']}
      onAnswer={onAnswer}
    />
  );

  await user.click(within(container).getByRole('button', { name: '物理' }));
  expect(onAnswer).toHaveBeenCalledWith(0);

  rerender(
    <QuizScene
      stageLabel="高中"
      heading="高中测验"
      subheading="四选一"
      questionNumber={2}
      totalQuestions={2}
      timeLimitSeconds={8}
      question="下列何者属于人文学科？"
      options={['化学', '物理', '历史', '生物']}
      onAnswer={onAnswer}
    />
  );

  const nextQuestionOption = within(container).getByRole('button', { name: '历史' });
  expect(nextQuestionOption).not.toBeDisabled();

  await user.click(nextQuestionOption);
  expect(onAnswer).toHaveBeenLastCalledWith(2);
  expect(onAnswer).toHaveBeenCalledTimes(2);
});

test('does not reset countdown when only onAnswer changes', () => {
  vi.useFakeTimers();

  const firstOnAnswer = vi.fn();
  const secondOnAnswer = vi.fn();
  const { rerender, container } = render(
    <QuizScene
      stageLabel="高中"
      heading="高中测验"
      subheading="四选一"
      questionNumber={1}
      totalQuestions={1}
      timeLimitSeconds={3}
      question="下列何者属于自然科学？"
      options={['物理', '历史', '国文', '伦理']}
      onAnswer={firstOnAnswer}
    />
  );

  act(() => {
    vi.advanceTimersByTime(1000);
  });
  expect(container).toHaveTextContent('剩余 2 秒');

  rerender(
    <QuizScene
      stageLabel="高中"
      heading="高中测验"
      subheading="四选一"
      questionNumber={1}
      totalQuestions={1}
      timeLimitSeconds={3}
      question="下列何者属于自然科学？"
      options={['物理', '历史', '国文', '伦理']}
      onAnswer={secondOnAnswer}
    />
  );

  expect(container).toHaveTextContent('剩余 2 秒');

  act(() => {
    vi.advanceTimersByTime(2000);
  });

  expect(firstOnAnswer).not.toHaveBeenCalled();
  expect(secondOnAnswer).toHaveBeenCalledWith(null);
  expect(secondOnAnswer).toHaveBeenCalledTimes(1);
});

test('submits timeout only once', () => {
  vi.useFakeTimers();
  const onAnswer = vi.fn();

  render(
    <QuizScene
      stageLabel="国中"
      heading="国中测验"
      subheading="三选一"
      questionNumber={1}
      totalQuestions={1}
      timeLimitSeconds={1}
      question="中华民国国父通常指谁？"
      options={['孙中山', '蒋介石', '袁世凯']}
      onAnswer={onAnswer}
    />
  );

  act(() => {
    vi.advanceTimersByTime(3000);
  });

  expect(onAnswer).toHaveBeenCalledTimes(1);
  expect(onAnswer).toHaveBeenCalledWith(null);
});
