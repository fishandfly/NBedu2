import { useCallback, useEffect, useState } from 'react';
import { useCountdown } from '../../hooks/useCountdown';
import { HandbookFrame } from '../layout/HandbookFrame';

interface QuizSceneProps {
  stageLabel: string;
  heading: string;
  subheading: string;
  questionNumber: number;
  totalQuestions: number;
  timeLimitSeconds: number;
  question: string;
  options: string[];
  onAnswer: (answerIndex: number | null) => void;
}

export function QuizScene({
  stageLabel,
  heading,
  subheading,
  questionNumber,
  totalQuestions,
  timeLimitSeconds,
  question,
  options,
  onAnswer
}: QuizSceneProps) {
  const [submitted, setSubmitted] = useState(false);
  const questionKey = `${questionNumber}-${question}`;

  useEffect(() => {
    setSubmitted(false);
  }, [questionKey]);

  const handleExpire = useCallback(() => {
    setSubmitted((current) => {
      if (current) {
        return current;
      }

      onAnswer(null);
      return true;
    });
  }, [onAnswer]);

  const remaining = useCountdown(timeLimitSeconds, questionKey, handleExpire);
  const remainingPercent = Math.max(0, (remaining / timeLimitSeconds) * 100);
  const optionLabels = ['甲', '乙', '丙', '丁'];

  const handleAnswer = (answerIndex: number) => {
    if (submitted) {
      return;
    }

    setSubmitted(true);
    onAnswer(answerIndex);
  };

  return (
    <HandbookFrame stageLabel={stageLabel} heading={heading}>
      <div className="quiz-hud" aria-label="答题状态">
        <p>{subheading}</p>
        <div className="quiz-hud__row">
          <span className="quiz-hud__count">
            第 {questionNumber} / {totalQuestions} 题
          </span>
          <span className="quiz-hud__timer" aria-live="polite">
            剩余 {remaining} 秒
          </span>
        </div>
        <div className="quiz-hud__meter" aria-hidden="true">
          <div className="quiz-hud__fill" style={{ width: `${remainingPercent}%` }} />
        </div>
      </div>
      <p className="quiz-question">{question}</p>
      <div className="quiz-options">
        {options.map((option, index) => (
          <button
            key={`${index}-${option}`}
            type="button"
            onClick={() => handleAnswer(index)}
            disabled={submitted}
            className="quiz-option"
            aria-label={option}
          >
            <span className="quiz-option__index" aria-hidden="true">
              {optionLabels[index] ?? index + 1}
            </span>
            <span>{option}</span>
          </button>
        ))}
      </div>
    </HandbookFrame>
  );
}
