import type { QuizResult } from '../../lib/gameEngine';
import { HandbookFrame } from '../layout/HandbookFrame';

interface ResultSceneProps {
  stageLabel: string;
  heading: string;
  result: QuizResult;
  passThreshold: number;
  passBody: string[];
  failBody: string[];
  onContinue: () => void;
}

export function ResultScene({
  stageLabel,
  heading,
  result,
  passThreshold,
  passBody,
  failBody,
  onContinue
}: ResultSceneProps) {
  const passed = result.correct >= passThreshold;
  const body = passed ? passBody : failBody;

  return (
    <HandbookFrame stageLabel={stageLabel} heading={heading}>
      <p>
        答对 {result.correct} / {result.total}
      </p>
      {body.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <button type="button" onClick={onContinue}>
        继续
      </button>
    </HandbookFrame>
  );
}
