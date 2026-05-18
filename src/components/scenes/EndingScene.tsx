import { HandbookFrame } from '../layout/HandbookFrame';

interface EndingSceneProps {
  heading: string;
  body: string[];
  ctaLabel: string;
  onContinue: () => void;
}

export function EndingScene({ heading, body, ctaLabel, onContinue }: EndingSceneProps) {
  return (
    <HandbookFrame stageLabel="人生总评" heading={heading}>
      {body.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <button type="button" onClick={onContinue}>
        {ctaLabel}
      </button>
    </HandbookFrame>
  );
}
