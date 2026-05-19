import { HandbookFrame } from '../layout/HandbookFrame';
import { CampusBackdrop } from '../ornaments/CampusBackdrop';
import { ArcadeFigure } from '../ornaments/ArcadeFigure';

interface EventSceneProps {
  stageLabel: string;
  heading: string;
  body: string[];
  ctaLabel: string;
  onContinue: () => void;
}

export function EventScene({
  stageLabel,
  heading,
  body,
  ctaLabel,
  onContinue
}: EventSceneProps) {
  const isAward = /优等生|奖状|奖学金|pts|奖励/.test(heading);
  const isPass = /合格|升入|毕业/.test(heading);

  return (
    <HandbookFrame
      stageLabel={stageLabel}
      heading={heading}
      variant="event"
      caption={isAward ? '奖励发表' : '过关发表'}
      decor={
        <div className={isAward ? 'scene-stage scene-stage--event scene-stage--award' : 'scene-stage scene-stage--event'}>
          <CampusBackdrop className="scene-stage__campus" />
          <div className="scene-hud">
            <div className="scene-hud__score scene-hud__score--left">1P 565800</div>
            <div className="scene-hud__title">{isAward ? '奖励发表' : '晋级发表'}</div>
            <div className="scene-hud__score scene-hud__score--right">{isAward ? 'BONUS' : 'PASS'}</div>
          </div>
          <div className="scene-stage__board scene-stage__board--event">
            <span className="scene-stage__tab">{isAward ? '奖 励' : isPass ? '合 格' : '发 表'}</span>
            <span className="scene-stage__lights" />
          </div>
          <div className="event-burst" aria-hidden="true">
            <span className="event-burst__core">{isAward ? '1800' : 'PASS'}</span>
          </div>
          <ArcadeFigure variant={isAward ? 'girl' : 'teacher'} className="scene-stage__figure scene-stage__figure--teacher" />
          <ArcadeFigure variant="boy" className="scene-stage__figure scene-stage__figure--student" flipped />
        </div>
      }
    >
      <div className="event-billboard">
        <div className="event-billboard__title">{heading}</div>
        <div className="event-billboard__sub">{isAward ? '由於成績優秀，所以獲得獎勵。' : '老师与学生一起庆祝过关。'}</div>
      </div>
      <div className="scene-dialog scene-dialog--story scene-dialog--full">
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
