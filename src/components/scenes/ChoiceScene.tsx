import type { ChoiceOptionIcon } from '../../domain/types';
import { HandbookFrame } from '../layout/HandbookFrame';
import { ArcadeChoiceIcon } from '../ornaments/ArcadeChoiceIcon';
import { CampusBackdrop } from '../ornaments/CampusBackdrop';
import { ArcadeFigure } from '../ornaments/ArcadeFigure';

interface ChoiceSceneProps {
  stageLabel: string;
  heading: string;
  body: string[];
  layout?: 'cards' | 'board';
  boardTitle?: string;
  featuredOptionId?: string;
  options: Array<{
    id: string;
    label: string;
    description: string;
    icon?: ChoiceOptionIcon;
  }>;
  onChoice: (optionId: string) => void;
}

export function ChoiceScene({
  stageLabel,
  heading,
  body,
  layout = 'cards',
  boardTitle,
  featuredOptionId,
  options,
  onChoice
}: ChoiceSceneProps) {
  const isBoard = layout === 'board';
  const caption = isBoard ? `${stageLabel} / 关卡` : '大学 / 分流';
  const title = boardTitle ?? '路线分流';

  return (
    <HandbookFrame
      stageLabel={stageLabel}
      heading={heading}
      variant="choice"
      caption={caption}
      decor={
        <div className="scene-stage scene-stage--choice">
          <CampusBackdrop className="scene-stage__campus" />
          <div className="scene-stage__board scene-stage__board--choice">
            <span className="scene-stage__tab">{title}</span>
          </div>
          <ArcadeFigure variant="boy" className="scene-stage__figure scene-stage__figure--left" />
          <ArcadeFigure variant="teacher" className="scene-stage__figure scene-stage__figure--right" />
        </div>
      }
    >
      <div className="scene-dialog scene-dialog--story">
        {body.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      {isBoard ? (
        <div className="board-route" aria-label="关卡路线">
          <div className="board-route__track" aria-hidden="true" />
          <ArcadeFigure variant="girl" className="board-route__player" />
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onChoice(option.id)}
              className={
                option.id === featuredOptionId ? 'board-route__cell board-route__cell--featured' : 'board-route__cell'
              }
              aria-label={option.label}
            >
              <span className="board-route__icon" aria-hidden="true">
                <ArcadeChoiceIcon variant={option.icon ?? 'book'} />
              </span>
              <span className="board-route__label">{option.label}</span>
              <span className="board-route__desc">{option.description}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="choice-options">
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onChoice(option.id)}
              className="choice-option"
              aria-label={option.label}
            >
              <span className="choice-option__icon" aria-hidden="true">
                <ArcadeChoiceIcon variant={option.icon ?? (option.id === 'arts' ? 'arts' : 'science')} />
              </span>
              <strong className="choice-option__label">{option.label}</strong>
              <span className="choice-option__desc">{option.description}</span>
            </button>
          ))}
        </div>
      )}
    </HandbookFrame>
  );
}
