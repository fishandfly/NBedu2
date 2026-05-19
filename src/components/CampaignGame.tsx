import { useMemo } from 'react';
import type { QuestionOption, RouteLane } from '../domain/campaign';
import { buildResultBarrageLines, pickTeacherEncouragement } from '../data/resultDialogues';
import { useCountdown } from '../hooks/useCountdown';
import type { useGameController } from '../app/useGameController';
import { ArcadeFigure } from './ornaments/ArcadeFigure';
import { ArcadeChoiceIcon } from './ornaments/ArcadeChoiceIcon';
import { CampusBackdrop } from './ornaments/CampusBackdrop';

type Controller = ReturnType<typeof useGameController>;

export function CampaignGame({
  controller
}: {
  controller: Controller;
}) {
  const { state, level, levelRecord, currentQuestion, canContinue } = controller;
  const rounds = level.route;
  const currentRunNodeId = state.currentRun?.nodeId ?? null;
  const occupiedNodeId =
    currentRunNodeId ??
    (state.pendingRound === null && state.currentRound > 0
      ? findVisitedNodeAtRound(levelRecord, state.currentRound)
      : null);

  if (state.screen === 'cover') {
    return (
      <main className="scene-cover">
        <section className="scene-cover__panel arcade-shell arcade-shell--cover" aria-label="游戏封面">
          <div className="scene-cover__flash scene-cover__flash--left" aria-hidden="true" />
          <div className="scene-cover__flash scene-cover__flash--right" aria-hidden="true" />
          <div className="scene-cover__marquee" aria-hidden="true">
            <span>ROUTE</span>
            <span>DICE</span>
            <span>BOSS</span>
          </div>
          <div className="scene-cover__brick" aria-hidden="true" />
          <div className="scene-cover__crest" aria-hidden="true">
            <span className="scene-cover__crest-mini">升级</span>
          </div>
          <div className="scene-cover__figures" aria-hidden="true">
            <ArcadeFigure variant="teacher" className="scene-cover__figure scene-cover__figure--left" />
            <ArcadeFigure variant="boy" className="scene-cover__figure scene-cover__figure--right" />
          </div>
          <div className="scene-cover__titleWrap">
            <p className="scene-cover__eyebrow">教育委员会手机版 · 三十关路线挑战</p>
            <h1 className="scene-cover__title">教育委员会</h1>
            <p className="scene-cover__subtitle">从小学一路冲到博士后，掷骰走线，答题升级。</p>
            <p className="scene-cover__meta">每级 30 关，上下双路线，学习关 + Boss 关</p>
          </div>
          <div className="scene-cover__actions">
            <button type="button" onClick={controller.start}>
              开始挑战路线
            </button>
            {canContinue ? (
              <button type="button" onClick={controller.resume} className="scene-cover__secondary">
                继续上次进度
              </button>
            ) : null}
          </div>
          <p className="scene-cover__note">竖屏触屏操作，倒数 5 秒会红灯闪烁，过关后老师会给出鼓励评语。</p>
        </section>
      </main>
    );
  }

  if (state.screen === 'route' || state.screen === 'branch') {
    return (
      <main className="campaign-screen campaign-screen--route">
        <section className="arcade-shell">
          <header className="campaign-header">
            <span className="campaign-header__badge">{level.label}</span>
            <h1>{level.label}挑战路线</h1>
            <p>当前进度 {state.currentRound} / 30，累计答对 {levelRecord.totalCorrect} 题。</p>
          </header>

          <div className="campaign-stage">
            <CampusBackdrop className="campaign-stage__backdrop" />
            <div className="campaign-stage__hud">
              <span>1P 路线挑战</span>
              <span>LAST ROLL {state.lastRoll ?? '-'}</span>
              <span>BOSS @ 30</span>
            </div>
            <div className="campaign-stage__controls">
              <div className="campaign-stage__tip">
                <span className="campaign-stage__tipBadge">操作提示</span>
                <strong>先点下面这个大按钮掷骰子</strong>
              </div>
              <div className="campaign-stage__diceRow">
                <div className="dice-face" aria-hidden="true">
                  {state.lastRoll ?? '?'}
                </div>
                {state.screen === 'route' ? (
                  <button type="button" onClick={controller.rollDice} className="campaign-stage__rollButton">
                    点这里掷骰子
                  </button>
                ) : (
                  <div className="campaign-stage__pendingNote">已经掷出 {state.lastRoll ?? '-'} 点，直接点下方闪烁关卡选路线</div>
                )}
              </div>
            </div>
            <div className="campaign-stage__dialog">
              <p>老师：这一级共有 30 个关卡，上下两条路线，中间会交汇后再分叉。</p>
              <p>学生：我准备好了，掷到哪就闯哪，落点后我就直接点路线。</p>
            </div>
            <div className="campaign-route" aria-label="挑战路线">
              {rounds.map((round) => (
                <div key={round.index} className={round.index === state.currentRound ? 'campaign-route__round campaign-route__round--active' : 'campaign-route__round'}>
                  <div className="campaign-route__index">{round.index}</div>
                  <RouteNodeBadge
                    lane="upper"
                    node={round.upper}
                    result={round.upper ? levelRecord.nodeResults[round.upper.id] : undefined}
                    pending={state.pendingRound === round.index && state.pendingLanes?.includes('upper') === true}
                    occupied={occupiedNodeId === round.upper?.id}
                    onSelect={state.pendingRound === round.index && state.pendingLanes?.includes('upper') ? () => controller.chooseLane('upper') : undefined}
                  />
                  <RouteNodeBadge
                    lane="junction"
                    node={round.junction}
                    result={round.junction ? levelRecord.nodeResults[round.junction.id] : undefined}
                    pending={state.pendingRound === round.index && state.pendingLanes?.includes('junction') === true}
                    occupied={occupiedNodeId === round.junction?.id}
                    onSelect={state.pendingRound === round.index && state.pendingLanes?.includes('junction') ? () => controller.chooseLane('junction') : undefined}
                  />
                  <RouteNodeBadge
                    lane="lower"
                    node={round.lower}
                    result={round.lower ? levelRecord.nodeResults[round.lower.id] : undefined}
                    pending={state.pendingRound === round.index && state.pendingLanes?.includes('lower') === true}
                    occupied={occupiedNodeId === round.lower?.id}
                    onSelect={state.pendingRound === round.index && state.pendingLanes?.includes('lower') ? () => controller.chooseLane('lower') : undefined}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="campaign-panelRow">
            <section className="campaign-card">
              <h2>等级说明</h2>
              <p>小学 2 选，初中 3 选，高中及以上 4 选。每关 5-7 题，学习关只答 1 题。</p>
            </section>
            <section className="campaign-card campaign-card--dice">
              <h2>掷骰前进</h2>
              <div className="dice-face" aria-hidden="true">
                {state.lastRoll ?? '?'}
              </div>
              <p>学生图标会显示当前位置，完成关卡会留下等级章。</p>
            </section>
          </div>
        </section>
      </main>
    );
  }

  if (state.screen === 'nodeIntro' && state.currentRun) {
    return (
      <main className="campaign-screen">
        <section className="arcade-shell">
          <header className="campaign-header">
            <span className="campaign-header__badge">{level.label}</span>
            <h1>{state.currentRun.title}</h1>
            <p>{state.currentRun.subject} / 第 {state.currentRun.round} 关</p>
          </header>
          <div className="dialog-stage">
            <CampusBackdrop className="dialog-stage__backdrop" />
            <ArcadeFigure variant="teacher" className="dialog-stage__teacher" />
            <ArcadeFigure variant="boy" className="dialog-stage__student" flipped />
          </div>
          <div className="scene-dialog scene-dialog--story scene-dialog--full">
            <p>{state.currentRun.teacherIntro}</p>
            <p>{state.currentRun.studentReply}</p>
            <p>{state.currentRun.rewardLine}</p>
          </div>
          <button type="button" onClick={controller.continueScene}>
            {state.currentRun.kind === 'study' ? '先学一招' : '开始答题'}
          </button>
        </section>
      </main>
    );
  }

  if (state.screen === 'study' && state.currentRun) {
    return (
      <main className="campaign-screen">
        <section className="arcade-shell">
          <header className="campaign-header">
            <span className="campaign-header__badge">学习关</span>
            <h1>{state.currentRun.lessonTitle}</h1>
            <p>老师先讲 1 个知识点，再让你答 1 题。</p>
          </header>
          <div className="lesson-card">
            <h2>{state.currentRun.subject}</h2>
            <p>{state.currentRun.lessonBody}</p>
            <div className="lesson-card__figures" aria-hidden="true">
              <ArcadeFigure variant="teacher" className="lesson-card__figure" />
              <ArcadeFigure variant="girl" className="lesson-card__figure" />
            </div>
          </div>
          <button type="button" onClick={controller.continueScene}>
            听懂了，开始回答
          </button>
        </section>
      </main>
    );
  }

  if (state.screen === 'quiz' && state.currentRun && currentQuestion) {
    return (
      <QuizBattle
        levelLabel={level.label}
        runTitle={state.currentRun.title}
        question={currentQuestion}
        questionNumber={state.currentRun.questionIndex + 1}
        totalQuestions={state.currentRun.questions.length}
        onAnswer={controller.answer}
      />
    );
  }

  if (state.screen === 'nodeResult' && state.currentRun) {
    const result = levelRecord.nodeResults[state.currentRun.nodeId];
    const teacherMood = getTeacherMood(result?.grade ?? 'C', result?.passed ?? false);
    const teacherLine = pickTeacherEncouragement({
      subject: state.currentRun.subject,
      grade: result?.grade ?? 'C',
      passed: result?.passed ?? false,
      excellent: result?.excellent ?? false,
      kind: state.currentRun.kind,
      seed: state.currentRun.nodeId
    });
    const barrageLines = buildResultBarrageLines({
      subject: state.currentRun.subject,
      grade: result?.grade ?? 'C',
      passed: result?.passed ?? false,
      excellent: result?.excellent ?? false,
      seed: state.currentRun.nodeId
    });
    const barrageQueue = createBarrageQueue(barrageLines);
    const barrageTracks = createBarrageTracks(barrageQueue);

    return (
      <main className="campaign-screen">
        <section className="arcade-shell">
          <header className="campaign-header">
            <span className="campaign-header__badge">
              {result?.excellent ? '优秀过关' : result?.passed ? '顺利过关' : '需要补强'}
              <strong className="campaign-header__grade">{result?.grade ?? 'C'}</strong>
              <span className="campaign-header__score">答对 {result?.correct ?? 0} / {result?.total ?? 0} 题</span>
            </span>
            <h1>{state.currentRun.subject} 第{state.currentRun.round}关</h1>
            <p>本关成绩将累计进整条挑战路线。</p>
          </header>
          <div className="result-stage">
            <CampusBackdrop className="result-stage__backdrop" />
            <div className="result-stage__spotlight" aria-hidden="true" />
            <ArcadeFigure variant="teacher" className="result-stage__teacher" />
            <div className="result-stage__speech">
              <span className="result-stage__mood">{teacherMood}</span>
              <p>{decorateTeacherLine(teacherLine, result?.grade ?? 'C', result?.passed ?? false)}</p>
            </div>
          </div>
          <div className="barrage-board" aria-label="围观弹幕">
            <div className="barrage-board__title">同学围观弹幕</div>
            <div className="barrage-board__track">
              {barrageTracks.map((track, laneIndex) => (
                <div key={laneIndex} className="barrage-board__lane">
                  {track.map((line, index) => (
                    <span
                      key={`${line.text}-${laneIndex}-${index}`}
                      className={`barrage-board__item barrage-board__item--speed${line.speed} barrage-board__item--tone${line.tone}`}
                      style={{
                        animationDelay: `${line.delay}s`
                      }}
                    >
                      {line.text}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <button type="button" onClick={controller.continueScene}>
            {state.currentRun.kind === 'boss' ? '查看升级总评' : '返回路线'}
          </button>
        </section>
      </main>
    );
  }

  if (state.screen === 'levelResult') {
    const accuracy = levelRecord.totalQuestions === 0 ? 0 : Math.round((levelRecord.totalCorrect / levelRecord.totalQuestions) * 100);

    return (
      <main className="campaign-screen">
        <section className="arcade-shell">
          <header className="campaign-header">
            <span className="campaign-header__badge">{level.label}总评</span>
            <h1>{levelRecord.promotionGranted ? '升级许可发放' : 'Boss 未完全通过'}</h1>
            <p>路线总成绩 + Boss 结果共同决定是否升级。</p>
          </header>
          <div className="result-report" aria-label="挑战总评">
            <div className="result-report__seal">
              <span className="result-report__player">ROUTE</span>
              <strong>{accuracy}%</strong>
            </div>
            <div className="result-report__sheet">
              <div className="result-report__head">
                <span>项目</span>
                <span>评</span>
                <span>价</span>
              </div>
              <div className="result-report__rows">
                <div className="result-report__row result-report__row--active">
                  <span>关卡</span>
                  <span>{levelRecord.clearedNodes} / 30</span>
                </div>
                <div className="result-report__row">
                  <span>答题</span>
                  <span>{levelRecord.totalCorrect} / {levelRecord.totalQuestions}</span>
                </div>
                <div className="result-report__row">
                  <span>Boss</span>
                  <span>{levelRecord.bossPassed ? '通过' : '未过'}</span>
                </div>
              </div>
            </div>
            <div className="result-report__stamp" aria-hidden="true">
              <span>{levelRecord.promotionGranted ? '升级' : '重修'}</span>
            </div>
          </div>
          <div className="scene-dialog scene-dialog--story scene-dialog--full">
            {levelRecord.promotionGranted ? (
              <>
                <p>老师满脸笑意：“恭喜，你已经达到升级标准，可以进入更高等级。”</p>
                <p>学生兴奋回应：“下一阶段我还要继续冲！”</p>
              </>
            ) : (
              <>
                <p>老师仍然鼓励你：“这一级离升级只差一步，路线重跑一轮就有机会。”</p>
                <p>学生点头：“我再来，不会让 Boss 再得意。”</p>
              </>
            )}
          </div>
          <button type="button" onClick={controller.continueScene}>
            {levelRecord.promotionGranted ? '前往下一等级' : '重新挑战本等级'}
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="campaign-screen">
      <section className="arcade-shell">
        <header className="campaign-header">
          <span className="campaign-header__badge">全路线完成</span>
          <h1>博士后结业</h1>
          <p>你已经把所有等级都打通了。</p>
        </header>
        <div className="scene-dialog scene-dialog--story scene-dialog--full">
          <p>老师宣布：“从小学到博士后，你已经正式通关教育委员会。”</p>
          <p>学生抱着奖状和成绩单，准备开启下一轮传奇。</p>
        </div>
        <button type="button" onClick={controller.continueScene}>
          回到封面
        </button>
      </section>
    </main>
  );
}

function QuizBattle({
  levelLabel,
  runTitle,
  question,
  questionNumber,
  totalQuestions,
  onAnswer
}: {
  levelLabel: string;
  runTitle: string;
  question: QuestionOption;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (answerIndex: number | null) => void;
}) {
  const resetKey = `${question.id}-${questionNumber}`;
  const remaining = useCountdown(12, resetKey, () => onAnswer(null));
  const urgent = remaining <= 5;
  const optionMarkers = ['甲', '乙', '丙', '丁'];

  const blocks = useMemo(
    () => Array.from({ length: 12 }, (_, index) => index < remaining),
    [remaining]
  );

  return (
    <main className="campaign-screen campaign-screen--quiz">
      <section className="arcade-shell arcade-shell--quiz">
        <header className="campaign-header">
          <span className="campaign-header__badge">{levelLabel}</span>
          <h1>{runTitle}</h1>
          <p>{question.subject} / 第 {questionNumber} 题，共 {totalQuestions} 题</p>
        </header>
        <div className="scene-stage scene-stage--quiz">
          <CampusBackdrop className="scene-stage__campus" />
          <div className="scene-hud">
            <div className="scene-hud__score scene-hud__score--left">1P 355400</div>
            <div className="scene-hud__title">解答 {questionNumber} / {totalQuestions}</div>
            <div className="scene-hud__score scene-hud__score--right">2P 0</div>
          </div>
          <div className={urgent ? 'scene-stage__board scene-stage__board--quiz scene-stage__board--urgent' : 'scene-stage__board scene-stage__board--quiz'}>
            <span className="scene-stage__tab">限时测验</span>
            <span className={urgent ? 'scene-stage__lights scene-stage__lights--danger scene-stage__lights--blink' : 'scene-stage__lights scene-stage__lights--danger'} />
          </div>
          <ArcadeFigure variant="teacher" className="scene-stage__figure scene-stage__figure--teacher" />
        </div>
        <div className="quiz-frame" aria-label="答题状态">
          <div className="quiz-frame__top">
            <p className="quiz-frame__mode">标准问答 / {question.options.length} 选</p>
            <div className="quiz-hud">
              <div className="quiz-hud__row">
                <span className="quiz-hud__count">第 {questionNumber} / {totalQuestions} 题</span>
                <span className={urgent ? 'quiz-hud__timer quiz-hud__timer--urgent' : 'quiz-hud__timer'} aria-live="polite">
                  剩余 {remaining} 秒
                </span>
              </div>
              <div className="quiz-hud__meter" aria-hidden="true">
                <div className={urgent ? 'quiz-hud__fill quiz-hud__fill--urgent' : 'quiz-hud__fill'} style={{ width: `${(remaining / 12) * 100}%` }} />
              </div>
              <div className="quiz-hud__blocks" aria-hidden="true">
                {blocks.map((active, index) => (
                  <span key={index} className={active ? 'quiz-hud__block quiz-hud__block--active' : 'quiz-hud__block'} />
                ))}
              </div>
            </div>
          </div>
          <div className="quiz-prompt quiz-prompt--animated">
            <div className="quiz-prompt__icon" aria-hidden="true">
              解答
            </div>
            <p className="quiz-question">{question.prompt}</p>
          </div>
        </div>
        <div className="quiz-options quiz-options--animated">
          {question.options.map((option, index) => (
            <button key={option} type="button" onClick={() => onAnswer(index)} className="quiz-option">
              <span className="quiz-option__index" aria-hidden="true">
                {optionMarkers[index]}
              </span>
              <span>{option}</span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

function RouteNodeBadge({
  lane,
  node,
  result,
  pending,
  occupied,
  onSelect
}: {
  lane: RouteLane;
  node?: {
    id: string;
    shortLabel: string;
    title: string;
    kind: 'challenge' | 'study' | 'boss';
  };
  result?: {
    grade: 'A' | 'B' | 'C' | 'D';
    passed: boolean;
  };
  pending: boolean;
  occupied: boolean;
  onSelect?: () => void;
}) {
  if (!node) {
    return <span className="campaign-route__empty" aria-hidden="true" />;
  }

  const icon = node.kind === 'study' ? 'book' : node.kind === 'boss' ? 'upgrade' : lane === 'upper' ? 'arts' : 'science';
  const className = [
    'campaign-route__node',
    pending ? 'campaign-route__node--pending' : '',
    onSelect ? 'campaign-route__node--selectable' : '',
    result ? 'campaign-route__node--cleared' : '',
    occupied ? 'campaign-route__node--occupied' : ''
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {occupied ? (
        <span className="campaign-route__student" aria-label="学生当前位置">
          学生
        </span>
      ) : null}
      {result ? (
        <span className={result.passed ? 'campaign-route__stamp campaign-route__stamp--pass' : 'campaign-route__stamp campaign-route__stamp--retry'}>
          {result.grade}
        </span>
      ) : null}
      <span className="campaign-route__icon">
        <ArcadeChoiceIcon variant={icon} />
      </span>
      <span>{node.shortLabel}</span>
    </>
  );

  if (onSelect) {
    return (
      <button type="button" className={className} onClick={onSelect} aria-label={`选择${node.title}`}>
        {content}
      </button>
    );
  }

  return <span className={className}>{content}</span>;
}

function findVisitedNodeAtRound(
  levelRecord: Controller['levelRecord'],
  round: number
) {
  const result = Object.values(levelRecord.nodeResults).find((entry) => entry.round === round);
  return result?.nodeId ?? null;
}

function getTeacherMood(grade: 'A' | 'B' | 'C' | 'D', passed: boolean) {
  if (grade === 'A') {
    return '(*^▽^*)';
  }
  if (grade === 'B') {
    return '(￣▽￣)b';
  }
  if (passed) {
    return '(｀・ω・´)';
  }
  return '(;`皿´)';
}

function decorateTeacherLine(line: string, grade: 'A' | 'B' | 'C' | 'D', passed: boolean) {
  if (grade === 'A') {
    return `(${grade}) ${line} ✨👏`;
  }
  if (grade === 'B') {
    return `(${grade}) ${line} 😄👍`;
  }
  if (passed) {
    return `(${grade}) ${line} 🙂📚`;
  }
  return `(${grade}) ${line} 😤📝`;
}

function createBarrageQueue(
  lines: Array<{ tone: string; text: string }>
) {
  const baseDurations = [8.6, 7.4, 9.2];
  const laneOffsets = [0, 0, 0, 0, 0];
  const overlapRatio = 0.7;
  const minGap = 0.2;

  return lines.map((line, index) => {
    const lane = index % 5;
    const speed = index % 3;
    const duration = baseDurations[speed];
    const delay = laneOffsets[lane];
    laneOffsets[lane] += Math.max(duration * overlapRatio, duration - minGap);

    return {
      ...line,
      lane,
      speed,
      delay
    };
  });
}

function createBarrageTracks(
  lines: Array<{ tone: string; text: string; lane: number; speed: number; delay: number }>
) {
  return Array.from({ length: 5 }, (_, laneIndex) =>
    lines.filter((line) => line.lane === laneIndex)
  );
}
