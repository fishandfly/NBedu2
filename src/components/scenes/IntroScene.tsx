import { HandbookFrame } from '../layout/HandbookFrame';

interface IntroSceneProps {
  stageLabel: string;
  heading: string;
  body: string[];
  ctaLabel: string;
  onContinue: () => void;
}

export function IntroScene({
  stageLabel,
  heading,
  body,
  ctaLabel,
  onContinue
}: IntroSceneProps) {
  return (
    <HandbookFrame stageLabel={stageLabel} heading={heading}>
      {body.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <button type="button" onClick={onContinue}>
        {ctaLabel}
      </button>
    </HandbookFrame>
  );
}
