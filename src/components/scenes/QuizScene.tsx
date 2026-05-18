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

  const handleAnswer = (answerIndex: number) => {
    if (submitted) {
      return;
    }

    setSubmitted(true);
    onAnswer(answerIndex);
  };

  return (
    <HandbookFrame stageLabel={stageLabel} heading={heading}>
      <p>{subheading}</p>
      <p>
        第 {questionNumber} / {totalQuestions} 题
      </p>
      <p>剩余 {remaining} 秒</p>
      <p>{question}</p>
      {options.map((option, index) => (
        <button
          key={`${index}-${option}`}
          type="button"
          onClick={() => handleAnswer(index)}
          disabled={submitted}
        >
          {option}
        </button>
      ))}
    </HandbookFrame>
  );
}
