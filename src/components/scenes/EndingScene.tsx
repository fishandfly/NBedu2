import { HandbookFrame } from '../layout/HandbookFrame';
import { CampusBackdrop } from '../ornaments/CampusBackdrop';
import { ArcadeFigure } from '../ornaments/ArcadeFigure';

interface EndingSceneProps {
  heading: string;
  body: string[];
  ctaLabel: string;
  onContinue: () => void;
}

export function EndingScene({ heading, body, ctaLabel, onContinue }: EndingSceneProps) {
  return (
    <HandbookFrame
      stageLabel="人生总评"
      heading={heading}
      variant="ending"
      caption="结业总鉴"
      decor={
        <div className="scene-stage scene-stage--ending">
          <CampusBackdrop className="scene-stage__campus" />
          <div className="scene-stage__board scene-stage__board--ending">
            <span className="scene-stage__tab">结业鉴定</span>
          </div>
          <ArcadeFigure variant="teacher" className="scene-stage__figure scene-stage__figure--teacher" />
          <ArcadeFigure variant="girl" className="scene-stage__figure scene-stage__figure--student" />
        </div>
      }
    >
      <div className="scene-dialog scene-dialog--story">
        {body.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <button type="button" onClick={onContinue}>
        {ctaLabel}
      </button>
    </HandbookFrame>
  );
}
