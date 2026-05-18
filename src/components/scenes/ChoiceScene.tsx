import { HandbookFrame } from '../layout/HandbookFrame';

interface ChoiceSceneProps {
  stageLabel: string;
  heading: string;
  body: string[];
  options: Array<{
    id: string;
    label: string;
    description: string;
  }>;
  onChoice: (optionId: string) => void;
}

export function ChoiceScene({
  stageLabel,
  heading,
  body,
  options,
  onChoice
}: ChoiceSceneProps) {
  return (
    <HandbookFrame stageLabel={stageLabel} heading={heading}>
      {body.map((line) => (
        <p key={line}>{line}</p>
      ))}
      {options.map((option) => (
        <button key={option.id} type="button" onClick={() => onChoice(option.id)}>
          {option.label}
        </button>
      ))}
    </HandbookFrame>
  );
}
