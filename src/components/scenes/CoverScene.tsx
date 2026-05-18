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
    <main>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <button type="button" onClick={onStart}>
        开始新人生
      </button>
      {canContinue ? (
        <button type="button" onClick={onContinue}>
          继续上次进度
        </button>
      ) : null}
    </main>
  );
}
