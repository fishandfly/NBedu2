import { useCallback, useEffect, useState } from 'react';
import { useCountdown } from '../../hooks/useCountdown';
import { HandbookFrame } from '../layout/HandbookFrame';
import { CampusBackdrop } from '../ornaments/CampusBackdrop';
import { ArcadeFigure } from '../ornaments/ArcadeFigure';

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
    <HandbookFrame
      stageLabel={stageLabel}
      heading={heading}
      variant="quiz"
      caption="标准问答"
      decor={
        <div className="scene-stage scene-stage--quiz">
          <CampusBackdrop className="scene-stage__campus" />
          <div className="scene-hud">
            <div className="scene-hud__score scene-hud__score--left">1P 355400</div>
            <div className="scene-hud__title">解答 {questionNumber}{totalQuestions > 1 ? ` / ${totalQuestions}` : ''}</div>
            <div className="scene-hud__score scene-hud__score--right">2P 0</div>
          </div>
          <div className="scene-stage__board scene-stage__board--quiz">
            <span className="scene-stage__tab">限时测验</span>
            <span className="scene-stage__lights scene-stage__lights--danger" />
          </div>
          <ArcadeFigure variant="teacher" className="scene-stage__figure scene-stage__figure--teacher" />
        </div>
      }
    >
      <div className="quiz-frame" aria-label="答题状态">
        <div className="quiz-frame__top">
          <p className="quiz-frame__mode">{subheading}</p>
          <div className="quiz-hud">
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
            <div className="quiz-hud__blocks" aria-hidden="true">
              {Array.from({ length: 12 }, (_, index) => (
                <span key={index} className={index < Math.ceil((remainingPercent / 100) * 12) ? 'quiz-hud__block quiz-hud__block--active' : 'quiz-hud__block'} />
              ))}
            </div>
          </div>
        </div>
        <div className="quiz-prompt">
          <div className="quiz-prompt__icon" aria-hidden="true">
            解答
          </div>
          <p className="quiz-question">{question}</p>
        </div>
      </div>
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
