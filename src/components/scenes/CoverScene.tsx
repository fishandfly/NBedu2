import { ArcadeFigure } from '../ornaments/ArcadeFigure';

interface CoverSceneProps {
  title: string;
  subtitle: string;
  onStart: () => void;
  onContinue: () => void;
  canContinue: boolean;
}

export function CoverScene({
  title,
  subtitle,
  onStart,
  onContinue,
  canContinue
}: CoverSceneProps) {
  return (
    <main className="scene-cover">
      <section className="scene-cover__panel" aria-label="游戏封面">
        <div className="scene-cover__flash scene-cover__flash--left" aria-hidden="true" />
        <div className="scene-cover__flash scene-cover__flash--right" aria-hidden="true" />
        <div className="scene-cover__marquee" aria-hidden="true">
          <span>QUIZ</span>
          <span>CHANNEL</span>
          <span>QUESTION</span>
        </div>
        <div className="scene-cover__brick" aria-hidden="true" />
        <div className="scene-cover__crest" aria-hidden="true">
          <span className="scene-cover__crest-mini">问题</span>
        </div>
        <div className="scene-cover__figures" aria-hidden="true">
          <ArcadeFigure variant="girl" className="scene-cover__figure scene-cover__figure--left" />
          <ArcadeFigure variant="boy" className="scene-cover__figure scene-cover__figure--right" />
        </div>
        <div className="scene-cover__titleWrap">
          <p className="scene-cover__eyebrow">民国教育问答街机版</p>
          <h1 className="scene-cover__title">{title}</h1>
          <p className="scene-cover__subtitle">{subtitle}</p>
          <p className="scene-cover__meta">原味土味改版机台风格复刻</p>
        </div>
        <div className="scene-cover__actions">
          <button type="button" onClick={onStart}>
            开始新人生
          </button>
          {canContinue ? (
            <button type="button" onClick={onContinue} className="scene-cover__secondary">
              继续上次进度
            </button>
          ) : null}
        </div>
        <p className="scene-cover__note">竖屏触屏操作，请沿着学籍页一路升学、分流、就业到人生总评。</p>
      </section>
    </main>
  );
}
