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
      <div className="choice-options">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onChoice(option.id)}
            className="choice-option"
            aria-label={option.label}
          >
            <strong className="choice-option__label">{option.label}</strong>
            <span className="choice-option__desc">{option.description}</span>
          </button>
        ))}
      </div>
    </HandbookFrame>
  );
}
