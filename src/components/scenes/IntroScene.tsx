import { HandbookFrame } from '../layout/HandbookFrame';
import { CampusBackdrop } from '../ornaments/CampusBackdrop';
import { ArcadeFigure } from '../ornaments/ArcadeFigure';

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
    <HandbookFrame
      stageLabel={stageLabel}
      heading={heading}
      variant="intro"
      caption="校园通知"
      decor={
        <div className="scene-stage scene-stage--intro">
          <CampusBackdrop className="scene-stage__campus" />
          <div className="scene-stage__board">
            <span className="scene-stage__tab">学段通知</span>
            <span className="scene-stage__lights" />
          </div>
          <ArcadeFigure variant="teacher" className="scene-stage__figure scene-stage__figure--teacher" />
          <ArcadeFigure variant="boy" className="scene-stage__figure scene-stage__figure--student" flipped />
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
