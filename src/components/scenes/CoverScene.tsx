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
        <div className="scene-cover__stamp" aria-hidden="true">
          学籍
        </div>
        <p className="scene-cover__eyebrow">教育委员会档案</p>
        <h1 className="scene-cover__title">{title}</h1>
        <p className="scene-cover__subtitle">{subtitle}</p>
        <p className="scene-cover__meta">民国学籍册式问答人生模拟</p>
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
        <p className="scene-cover__note">竖屏触屏操作，请沿着学籍页一路升学至人生总评。</p>
      </section>
    </main>
  );
}
