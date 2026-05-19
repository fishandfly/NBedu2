import { useEffect, useMemo, useRef } from 'react';
import type { ReactNode } from 'react';
import type {
  LevelRecord,
  QuestionOption,
  RouteRound,
  RouteLane,
  Subject
} from '../domain/campaign';
import type { ChoiceOptionIcon } from '../domain/types';
import { buildResultBarrageLines, pickTeacherEncouragement } from '../data/resultDialogues';
import { useCountdown } from '../hooks/useCountdown';
import type { useGameController } from '../app/useGameController';
import { ArcadeFigure } from './ornaments/ArcadeFigure';
import { ArcadeChoiceIcon } from './ornaments/ArcadeChoiceIcon';
import { CampusBackdrop } from './ornaments/CampusBackdrop';
import routeBoardBg from '../assets/route-board-bg.png';
import storyPoster from '../assets/story-poster.png';
import rewardSticker from '../assets/reward-sticker.png';

type Controller = ReturnType<typeof useGameController>;
type ArcadeAudio = Controller['audio'];

const levelLabels = ['小学', '初中', '高中', '大学', '研究生', '博士', '博士后'] as const;

const routeSubjectIconMap = {
  语文: 'language',
  道法: 'ethics',
  英语: 'english',
  历史: 'history',
  综合: 'book'
} as const satisfies Record<Subject, ChoiceOptionIcon>;

const routeSubjectClassMap = {
  语文: 'campaign-route__icon--language',
  道法: 'campaign-route__icon--ethics',
  英语: 'campaign-route__icon--english',
  历史: 'campaign-route__icon--history',
  综合: 'campaign-route__icon--general'
} as const satisfies Record<Subject, string>;

const gradePointMap = {
  A: 4,
  B: 3,
  C: 2,
  D: 1
} as const;

export function CampaignGame({
  controller
}: {
  controller: Controller;
}) {
  const { state, level, levelRecord, currentQuestion, canContinue, audio } = controller;
  const rounds = level.route;
  const snakeTiles = useMemo(() => buildSnakeRouteTiles(rounds), [rounds]);
  const snakePathPoints = useMemo(() => buildSnakePathPoints(rounds.length), [rounds.length]);
  const currentRunNodeId = state.currentRun?.nodeId ?? null;
  const occupiedNodeId =
    currentRunNodeId ??
    (state.pendingRound === null && state.currentRound > 0
      ? findVisitedNodeAtRound(levelRecord, state.currentRound)
      : null);
  const lastCueRef = useRef('');

  useEffect(() => {
    const cueKey = [
      state.screen,
      state.currentLevelIndex,
      state.currentRun?.nodeId ?? '-',
      state.currentRound,
      state.pendingRound ?? '-',
      state.lastRoll ?? '-',
      levelRecord.promotionGranted ?? '-'
    ].join(':');

    if (lastCueRef.current === cueKey) {
      return;
    }
    lastCueRef.current = cueKey;

    if (state.screen === 'promotion') {
      audio.playUpgrade();
      audio.announce(`${level.label}学业进阶，点击当前学段，进入挑战路线。`, cueKey);
      return;
    }

    if (state.screen === 'nodeIntro' && state.currentRun) {
      audio.announce(
        `${state.currentRun.subject}第${state.currentRun.round}关，${state.currentRun.kind === 'study' ? '先学后答。' : '准备开战。'}`,
        cueKey
      );
      return;
    }

    if (state.screen === 'nodeResult' && state.currentRun) {
      const result = levelRecord.nodeResults[state.currentRun.nodeId];
      if (result?.passed) {
        audio.playSuccess();
        audio.announce(`老师宣布，${state.currentRun.subject}这一关过了，评级${result.grade}。`, cueKey);
      } else {
        audio.playFail();
        audio.announce(`老师提醒，${state.currentRun.subject}这关还要补强，评级${result?.grade ?? 'D'}。`, cueKey);
      }
      return;
    }

    if (state.screen === 'levelResult') {
      if (levelRecord.promotionGranted) {
        audio.playUpgrade();
        audio.announce(`升级许可发放，恭喜升入下一学段。`, cueKey);
      } else {
        audio.playFail();
        audio.announce(`这一级还差一点，请重整旗鼓再战。`, cueKey);
      }
    }
  }, [audio, level.label, levelRecord, state]);

  const routeCoachLead =
    state.screen === 'route'
      ? '老师：先掷骰子，再点发光关卡，别急着乱冲。'
      : `老师：你掷出了 ${state.lastRoll ?? '-'} 点，发光格子就是这步能走的路线。`;
  const routeCoachReply =
    state.screen === 'route'
      ? '学生：明白，我先把前几关的 A 章刷出来。'
      : '学生：收到，我直接在地图上点路线，不看下方按钮了。';
  const routePrompt =
    state.screen === 'route'
      ? '当前任务：按下骰子，决定这一步闯到哪一格。'
      : `当前任务：前进 ${state.lastRoll ?? '-'} 步，点击闪光关卡立刻开战。`;

  if (state.screen === 'cover') {
    return (
      <GameCabinet
        tone="cover"
        footer="竖屏触屏操作，带提示音与老师语音，成长轨迹会贯穿整局。"
      >
        <section className="cover-stage" aria-label="游戏封面">
          <div className="cover-stage__lights" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="cover-stage__poster">
            <div className="cover-stage__burst cover-stage__burst--left" aria-hidden="true" />
            <div className="cover-stage__burst cover-stage__burst--right" aria-hidden="true" />
            <div className="cover-stage__badgeRow" aria-hidden="true">
              <span>爆笑题目</span>
              <span>路线闯关</span>
              <span>老师夸夸</span>
            </div>
            <div className="cover-stage__figures" aria-hidden="true">
              <ArcadeFigure variant="teacher" pose="lecture" className="cover-stage__figure cover-stage__figure--teacher" />
              <ArcadeFigure variant="boy" pose="cheer" className="cover-stage__figure cover-stage__figure--student" />
            </div>
            <div className="cover-stage__titleWrap">
              <p className="cover-stage__eyebrow">民国教育委员会手机版 · 土味街机升级版</p>
              <h1 className="cover-stage__title">教育委员会</h1>
              <p className="cover-stage__subtitle">掷骰子，走路线，答题冲关，从小学一路读到博士后。</p>
              <div className="cover-stage__slogans">
                <span>老师在线夸你</span>
                <span>同学弹幕围观</span>
                <span>每级 30 关超快升级</span>
              </div>
            </div>
          </div>

          <div className="cover-stage__actions">
            <button
              type="button"
              onClick={() => {
                audio.playTap();
                controller.start();
              }}
            >
              开始挑战路线
            </button>
            {canContinue ? (
              <button
                type="button"
                className="cover-stage__secondary"
                onClick={() => {
                  audio.playTap();
                  controller.resume();
                }}
              >
                继续上次进度
              </button>
            ) : null}
          </div>

          <div className="cover-stage__cardGrid" aria-hidden="true">
            <div className="cover-stage__card">
              <strong>玩法</strong>
              <span>掷骰 + 分路 + 5-7 题闯关</span>
            </div>
            <div className="cover-stage__card">
              <strong>风格</strong>
              <span>土味街机 + 老师夸夸 + 成长升级</span>
            </div>
            <div className="cover-stage__card">
              <strong>音效</strong>
              <span>提示音 / 过关音 / 老师语音已接入</span>
            </div>
          </div>
        </section>
      </GameCabinet>
    );
  }

  if (state.screen === 'promotion') {
    return (
      <GameCabinet
        tone="promotion"
        footer="点击当前学段卡，正式进入路线挑战。"
      >
        <header className="campaign-header campaign-header--game">
          <span className="campaign-header__badge">学业升级</span>
          <h1>{level.label}学业进阶</h1>
          <p>学生将一步步升上更高学段，再进入该等级挑战路线。</p>
        </header>

        <section className="promotion-scene">
          <div className="promotion-scene__stage">
            <CampusBackdrop className="promotion-scene__backdrop" />
            <div className="promotion-scene__banner" aria-hidden="true">
              <span>UPGRADE</span>
              <span>{level.label}</span>
              <span>成长中</span>
            </div>
            <div className="promotion-scene__characters">
              <ArcadeFigure variant="teacher" pose="lecture" className="promotion-scene__teacher" />
              <ArcadeFigure variant="boy" pose="march" className="promotion-scene__student" />
            </div>
            <div className="promotion-scene__speech">
              <p>老师宣布：“本阶段档案已更新，现在正式升入{level.label}，继续冲关！”</p>
              <p>学生握拳：“我不只要过关，我还要一路升级到最高学位！”</p>
            </div>
          </div>

          <div className="promotion-journey" aria-label="学业升级路线">
            {levelLabels.map((label, index) => {
              const passed = index < state.currentLevelIndex;
              const active = index === state.currentLevelIndex;

              if (active) {
                return (
                  <button
                    key={label}
                    type="button"
                    className="promotion-journey__step promotion-journey__step--active"
                    onClick={() => {
                      audio.playTap();
                      controller.continueScene();
                    }}
                    aria-label={`进入${label}挑战路线`}
                  >
                    <span className="promotion-journey__status">当前学段</span>
                    <strong>{label}</strong>
                    <span>点击进入{label}挑战路线</span>
                  </button>
                );
              }

              return (
                <div
                  key={label}
                  className={passed ? 'promotion-journey__step promotion-journey__step--passed' : 'promotion-journey__step'}
                >
                  <span className="promotion-journey__status">{passed ? '已升' : '待升'}</span>
                  <strong>{label}</strong>
                  <span>{passed ? '已完成该学段挑战' : '后续目标学段'}</span>
                </div>
              );
            })}
          </div>
        </section>
      </GameCabinet>
    );
  }

  if (state.screen === 'route' || state.screen === 'branch') {
    return (
      <GameCabinet
        tone="route"
        footer={state.screen === 'route' ? '先掷骰子，再点击地图里的关卡。' : '已经掷出点数，直接点击发光关卡选路线。'}
      >
        <section className="route-stage">
          <header className="route-hud">
            <div className="route-hud__teacherCard">
              <div className="route-hud__teacherWrap" aria-hidden="true">
                <ArcadeFigure variant="teacher" pose="lecture" className="route-hud__teacherFigure" />
              </div>
                <div className="route-hud__copy">
                  <div className="route-hud__titleRow">
                    <span className="route-hud__badge">{level.label}</span>
                    <h1>{level.label}挑战路线</h1>
                </div>
                <p className="route-hud__lead">{routeCoachLead}</p>
                <p className="route-hud__sub">{routeCoachReply}</p>
              </div>
            </div>

            <div className="route-hud__controlRow">
              <section className="route-hud__diceCard">
                <div className="dice-face dice-face--arcade" aria-hidden="true">
                  {state.lastRoll ?? '?'}
                </div>
                <div className="route-hud__diceMeta">
                  <span className="route-hud__tip">{routePrompt}</span>
                  {state.screen === 'route' ? (
                    <button
                      type="button"
                      className="route-hud__rollButton"
                      onClick={() => {
                        audio.playRoll();
                        controller.rollDice();
                      }}
                    >
                      点这里掷骰子
                    </button>
                  ) : (
                    <div className="route-hud__pending">
                      已掷出 {state.lastRoll ?? '-'} 点，直接点地图里发光格子
                    </div>
                  )}
                </div>
              </section>
            </div>
          </header>

          <section className="route-mapBoard route-mapBoard--snake">
            <img className="route-mapBoard__art" src={routeBoardBg} alt="" aria-hidden="true" />
            <div className="route-mapBoard__corner route-mapBoard__corner--start">
              <strong>起点</strong>
              <span>从第 1 关出发</span>
            </div>
            <div className="route-mapBoard__corner route-mapBoard__corner--goal">
              <strong>终点</strong>
              <span>第 30 关 Boss</span>
            </div>
            <div className="route-mapBoard__rail">
              <svg className="campaign-route__pathSvg" viewBox="0 0 500 660" preserveAspectRatio="none" aria-hidden="true">
                <polyline points={snakePathPoints} className="campaign-route__pathLine campaign-route__pathLine--shadow" />
                <polyline points={snakePathPoints} className="campaign-route__pathLine" />
              </svg>

              <div className="campaign-route campaign-route--snake" aria-label="挑战路线">
                {snakeTiles.map(({ round, rowIndex, columnIndex }) => {
                  const routeNodes = [round.upper, round.junction, round.lower].filter(
                    (node): node is NonNullable<typeof node> => Boolean(node)
                  );
                  const pendingLanes = state.pendingRound === round.index ? state.pendingLanes ?? [] : [];
                  const pendingNodes = pendingLanes
                    .map((lane) => getNodeByLane(round, lane))
                    .filter(Boolean) as Array<NonNullable<ReturnType<typeof getNodeByLane>>>;
                  const occupiedNode = routeNodes.find((node) => occupiedNodeId === node.id);
                  const visitedNode =
                    occupiedNode ??
                    routeNodes.find((node) => levelRecord.nodeResults[node.id]) ??
                    round.upper ??
                    round.junction ??
                    round.lower;
                  const previewNode =
                    state.pendingRound === round.index
                      ? pendingNodes[0] ?? visitedNode
                      : visitedNode;
                  const completed = [
                    round.upper ? levelRecord.nodeResults[round.upper.id] : undefined,
                    round.junction ? levelRecord.nodeResults[round.junction.id] : undefined,
                    round.lower ? levelRecord.nodeResults[round.lower.id] : undefined
                  ].some(Boolean);

                  return (
                    <article
                      key={round.index}
                      className={[
                        'campaign-route__tile',
                        round.index === state.currentRound ? 'campaign-route__tile--active' : '',
                        state.pendingRound === round.index ? 'campaign-route__tile--pending' : '',
                        round.upper?.kind === 'boss' ? 'campaign-route__tile--boss' : '',
                        completed ? 'campaign-route__tile--completed' : ''
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      style={{
                        gridColumn: columnIndex + 1,
                        gridRow: rowIndex + 1
                      }}
                    >
                      <div className="campaign-route__tileTop">
                        <span className="campaign-route__tileIndex">{round.index} 关</span>
                        {round.upper?.kind === 'boss' ? (
                          <span className="campaign-route__tileBoss">Boss</span>
                        ) : null}
                      </div>
                      <div className="campaign-route__laneStack">
                        {previewNode ? (
                          <RouteNodeBadge
                            lane={previewNode.lane}
                            node={previewNode}
                            result={levelRecord.nodeResults[previewNode.id]}
                            pending={state.pendingRound === round.index}
                            occupied={occupiedNodeId === previewNode.id}
                          />
                        ) : null}
                        {state.pendingRound === round.index && pendingNodes.length > 1 ? (
                          <div className="campaign-route__branchMenu" aria-label={`第${round.index}关路线选择`}>
                            {pendingNodes.map((node) => (
                              <RouteNodeBadge
                                key={node.id}
                                lane={node.lane}
                                node={node}
                                result={levelRecord.nodeResults[node.id]}
                                pending
                                occupied={occupiedNodeId === node.id}
                                onSelect={() => {
                                  audio.playTap();
                                  controller.chooseLane(node.lane);
                                }}
                              />
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        </section>
      </GameCabinet>
    );
  }

  if (state.screen === 'nodeIntro' && state.currentRun) {
    return (
      <GameCabinet
        tone="story"
        footer={state.currentRun.kind === 'study' ? '这是一关缓冲学习关，先学一招再答题。' : '老师发话了，准备好开始本关答题。'}
      >
        <header className="campaign-header campaign-header--game">
          <span className="campaign-header__badge">{level.label}</span>
          <h1>{state.currentRun.title}</h1>
          <p>{state.currentRun.subject} / 第 {state.currentRun.round} 关</p>
        </header>
        <section className="story-scene">
          <div className="story-scene__stage">
            <img className="story-scene__poster" src={storyPoster} alt="" aria-hidden="true" />
            <div className="story-scene__headline">
              <span className="story-scene__headlineTag">{state.currentRun.subject}</span>
              <strong>{state.currentRun.kind === 'study' ? '学习缓冲关' : '老师点名开战'}</strong>
            </div>
            <div className="story-scene__slogan">
              <span>{state.currentRun.kind === 'study' ? '先学一招再出手' : '路线成绩将直接记入总评'}</span>
            </div>
          </div>
          <div className="story-scene__dialog">
            <p>{state.currentRun.teacherIntro}</p>
            <p>{state.currentRun.studentReply}</p>
            <p>{state.currentRun.rewardLine}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              audio.playTap();
              controller.continueScene();
            }}
          >
            {state.currentRun.kind === 'study' ? '先学一招' : '开始答题'}
          </button>
        </section>
      </GameCabinet>
    );
  }

  if (state.screen === 'study' && state.currentRun) {
    return (
      <GameCabinet
        tone="study"
        footer="学习关先讲知识点，再做 1 题缓解压力。"
      >
        <header className="campaign-header campaign-header--game">
          <span className="campaign-header__badge">学习关</span>
          <h1>{state.currentRun.lessonTitle}</h1>
          <p>老师先讲 1 个知识点，再让你答 1 题。</p>
        </header>
        <section className="study-scene">
          <div className="study-scene__card">
            <div className="study-scene__titleRow">
              <span className="study-scene__stamp">{state.currentRun.subject}</span>
              <strong>老师小灶开讲</strong>
            </div>
            <p>{state.currentRun.lessonBody}</p>
            <div className="study-scene__figures" aria-hidden="true">
              <ArcadeFigure variant="teacher" pose="lecture" className="study-scene__figure" />
              <ArcadeFigure variant="girl" pose="cheer" className="study-scene__figure" />
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              audio.playTap();
              controller.continueScene();
            }}
          >
            听懂了，开始回答
          </button>
        </section>
      </GameCabinet>
    );
  }

  if (state.screen === 'quiz' && state.currentRun && currentQuestion) {
    return (
      <QuizBattle
        audio={audio}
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
      <GameCabinet
        tone="result"
        footer={result?.passed ? '老师已经给出鼓励，继续回路线冲更多高分。' : '这一关还能再补，回路线继续努力。'}
      >
        <header className="campaign-header campaign-header--game">
          <span className="campaign-header__badge">
            {result?.excellent ? '优秀过关' : result?.passed ? '顺利过关' : '需要补强'}
            <strong className="campaign-header__grade">{result?.grade ?? 'C'}</strong>
            <span className="campaign-header__score">
              答对 {result?.correct ?? 0} / {result?.total ?? 0} 题
            </span>
          </span>
          <h1>{state.currentRun.subject} 第{state.currentRun.round}关</h1>
          <p>本关成绩将累计进整条挑战路线。</p>
        </header>
        <section className="result-scene">
          <div className="result-scene__stage">
            <CampusBackdrop className="result-scene__backdrop" />
            <div className="result-scene__spotlight" aria-hidden="true" />
            <div className="result-scene__burst result-scene__burst--left" aria-hidden="true" />
            <div className="result-scene__burst result-scene__burst--right" aria-hidden="true" />
            {result?.passed ? (
              <img
                className="result-scene__sticker"
                src={rewardSticker}
                alt={result?.excellent ? '夸夸奖贴纸' : '过关奖励贴纸'}
              />
            ) : null}
            <div className="result-scene__reward">
              <span className="result-scene__rewardTag">{result?.excellent ? '奖励' : '记录'}</span>
              <strong>{result?.excellent ? '老师小红花' : result?.passed ? '过关奖章' : '补强清单'}</strong>
              <p>
                {result?.excellent
                  ? '优秀表现已登记，后续总评更容易冲到升级线。'
                  : result?.passed
                    ? '这一格成绩已经入账，继续回路线刷更高评级。'
                    : '别灰心，后面还有学习关和其他路线可以拉回总评。'}
              </p>
            </div>
            <ArcadeFigure
              variant="teacher"
              pose={result?.passed ? 'cheer' : 'lecture'}
              className="result-scene__teacher"
            />
            <ArcadeFigure
              variant="boy"
              pose={result?.passed ? 'cheer' : 'march'}
              className="result-scene__student"
            />
            <div className="result-scene__speech">
              <span className="result-scene__mood">{teacherMood}</span>
              <p>{decorateTeacherLine(teacherLine, result?.grade ?? 'C', result?.passed ?? false)}</p>
              <div className="result-scene__meta">
                <span>{state.currentRun.subject} 第{state.currentRun.round}关</span>
                <span>{result?.grade ?? 'C'}级</span>
                <span>
                  答对 {result?.correct ?? 0}/{result?.total ?? 0}
                </span>
              </div>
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
          <button
            type="button"
            onClick={() => {
              audio.playTap();
              controller.continueScene();
            }}
          >
            {state.currentRun.kind === 'boss' ? '查看升级总评' : '返回路线'}
          </button>
        </section>
      </GameCabinet>
    );
  }

  if (state.screen === 'levelResult') {
    const accuracy =
      levelRecord.totalQuestions === 0
        ? 0
        : Math.round((levelRecord.totalCorrect / levelRecord.totalQuestions) * 100);

    return (
      <GameCabinet
        tone="level"
        footer={levelRecord.promotionGranted ? 'Boss 已通过，成绩达标，可以进入下一学段。' : 'Boss 或总评还差一点，重跑本级也能快速升级。'}
      >
        <header className="campaign-header campaign-header--game">
          <span className="campaign-header__badge">{level.label}总评</span>
          <h1>{levelRecord.promotionGranted ? '升级许可发放' : 'Boss 未完全通过'}</h1>
          <p>路线总成绩 + Boss 结果共同决定是否升级。</p>
        </header>
        <section className="level-report">
          <div className="level-report__hero">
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
                    <span>
                      {levelRecord.totalCorrect} / {levelRecord.totalQuestions}
                    </span>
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
            <div className="level-report__speech">
              <ArcadeFigure
                variant="teacher"
                pose={levelRecord.promotionGranted ? 'cheer' : 'lecture'}
                className="level-report__teacher"
              />
              <div className="story-scene__dialog">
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
            </div>
          </div>
          <SubjectReport summary={buildSubjectSummary(levelRecord)} detailed />
          <button
            type="button"
            onClick={() => {
              audio.playTap();
              controller.continueScene();
            }}
          >
            {levelRecord.promotionGranted ? '前往下一等级' : '重新挑战本等级'}
          </button>
        </section>
      </GameCabinet>
    );
  }

  return (
    <GameCabinet
      tone="ending"
      footer="博士后也打通了，这回真是学业封神。"
    >
      <header className="campaign-header campaign-header--game">
        <span className="campaign-header__badge">全路线完成</span>
        <h1>博士后结业</h1>
        <p>你已经把所有等级都打通了。</p>
      </header>
      <section className="ending-scene">
        <div className="ending-scene__stage">
          <CampusBackdrop className="ending-scene__backdrop" />
          <div className="ending-scene__confetti" aria-hidden="true" />
          <ArcadeFigure variant="teacher" pose="cheer" className="ending-scene__teacher" />
          <ArcadeFigure variant="boy" pose="cheer" className="ending-scene__student" />
        </div>
        <div className="story-scene__dialog">
          <p>老师宣布：“从小学到博士后，你已经正式通关教育委员会。”</p>
          <p>学生抱着奖状和成绩单，准备开启下一轮传奇。</p>
        </div>
        <button
          type="button"
          onClick={() => {
            audio.playTap();
            controller.continueScene();
          }}
        >
          回到封面
        </button>
      </section>
    </GameCabinet>
  );
}

function GameCabinet({
  tone,
  footer,
  children,
}: {
  tone: 'cover' | 'promotion' | 'route' | 'story' | 'study' | 'result' | 'level' | 'ending' | 'quiz';
  footer: string;
  children: ReactNode;
}) {
  return (
    <main className={`game-shell game-shell--${tone}`}>
      <div className="game-shell__glow game-shell__glow--left" aria-hidden="true" />
      <div className="game-shell__glow game-shell__glow--right" aria-hidden="true" />
      <section className="game-cabinet arcade-shell">
        <div className="game-cabinet__frame" aria-hidden="true" />
        <div className="game-cabinet__screen">{children}</div>
        <div className="game-cabinet__footer">{footer}</div>
      </section>
    </main>
  );
}

function SubjectReport({
  summary,
  detailed = false
}: {
  summary: Array<{ subject: Subject; grade: 'A' | 'B' | 'C' | 'D' | '-'; accuracy: number; nodes: number }>;
  detailed?: boolean;
}) {
  return (
    <section className={detailed ? 'subject-report subject-report--detailed' : 'subject-report'}>
      <div className="subject-report__head">
        <span className="subject-report__tag">成绩单</span>
        <h2>各科学业记录</h2>
      </div>
      <div className="subject-report__grid">
        {summary.map((entry) => (
          <div key={entry.subject} className="subject-report__card">
            <div className="subject-report__top">
              <span className={['campaign-route__icon', routeSubjectClassMap[entry.subject]].join(' ')}>
                <ArcadeChoiceIcon variant={routeSubjectIconMap[entry.subject]} />
              </span>
              <strong>{entry.subject}</strong>
            </div>
            <div className="subject-report__grade">{entry.grade}</div>
            <p>
              挑战 {entry.nodes} 关 · 准确率 {entry.accuracy}%
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function QuizBattle({
  audio,
  question,
  questionNumber,
  totalQuestions,
  onAnswer
}: {
  audio: ArcadeAudio;
  question: QuestionOption;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (answerIndex: number | null) => void;
}) {
  const resetKey = `${question.id}-${questionNumber}`;
  const remaining = useCountdown(12, resetKey, () => onAnswer(null));
  const urgent = remaining <= 5;
  const optionMarkers = ['甲', '乙', '丙', '丁'];
  const lastTickRef = useRef<number | null>(null);

  const blocks = useMemo(
    () => Array.from({ length: 12 }, (_, index) => index < remaining),
    [remaining]
  );

  useEffect(() => {
    if (remaining <= 5 && remaining > 0 && lastTickRef.current !== remaining) {
      lastTickRef.current = remaining;
      audio.playTick();
      audio.playCountdown();
      if (remaining === 5) {
        audio.playFail();
      }
    }
  }, [audio, remaining, resetKey]);

  return (
    <GameCabinet
      tone="quiz"
      footer="倒计时最后 5 秒会变红闪烁，先审题，再出手。"
    >
      <section className="quiz-scene">
        <div className="quiz-scene__stage">
          <CampusBackdrop className="quiz-scene__backdrop" />
          <div className="quiz-scene__hud">
            <div className="quiz-scene__score">1P 355400</div>
            <div className="quiz-scene__title">
              解答 {questionNumber} / {totalQuestions}
            </div>
            <div className="quiz-scene__score quiz-scene__score--right">2P 0</div>
          </div>
          <div className={urgent ? 'quiz-scene__board quiz-scene__board--urgent' : 'quiz-scene__board'}>
            <span className="quiz-scene__boardLabel">限时测验</span>
            <span className={urgent ? 'quiz-scene__lights quiz-scene__lights--blink' : 'quiz-scene__lights'} />
          </div>
          <div className="quiz-scene__versus">
            <div className="quiz-scene__fighter">
              <ArcadeFigure variant={urgent ? 'girl' : 'boy'} pose={urgent ? 'march' : 'cheer'} className="quiz-scene__student" />
              <span>学生冲刺</span>
            </div>
            <div className="quiz-scene__duel">
              <span className="quiz-scene__duelBar" aria-hidden="true" />
              <strong>{question.subject}答题对决</strong>
              <span className="quiz-scene__duelBar quiz-scene__duelBar--reverse" aria-hidden="true" />
            </div>
            <div className="quiz-scene__fighter quiz-scene__fighter--teacher">
              <ArcadeFigure variant="teacher" pose="lecture" className="quiz-scene__teacher" />
              <span>老师出题</span>
            </div>
          </div>
        </div>

        <div className="quiz-frame" aria-label="答题状态">
          <div className="quiz-frame__top">
            <p className="quiz-frame__mode">标准问答 / {question.options.length} 选</p>
            <div className="quiz-hud">
              <div className="quiz-hud__row">
                <span className="quiz-hud__count">
                  第 {questionNumber} / {totalQuestions} 题
                </span>
                <span
                  className={urgent ? 'quiz-hud__timer quiz-hud__timer--urgent' : 'quiz-hud__timer'}
                  aria-live="polite"
                >
                  剩余 {remaining} 秒
                </span>
              </div>
              <div className="quiz-hud__meter" aria-hidden="true">
                <div
                  className={urgent ? 'quiz-hud__fill quiz-hud__fill--urgent' : 'quiz-hud__fill'}
                  style={{ width: `${(remaining / 12) * 100}%` }}
                />
              </div>
              <div className="quiz-hud__blocks" aria-hidden="true">
                {blocks.map((active, index) => (
                  <span
                    key={index}
                    className={active ? 'quiz-hud__block quiz-hud__block--active' : 'quiz-hud__block'}
                  />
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
            <button
              key={option}
              type="button"
              onClick={() => {
                audio.playTap();
                onAnswer(index);
              }}
              className="quiz-option"
            >
              <span className="quiz-option__index" aria-hidden="true">
                {optionMarkers[index]}
              </span>
              <span>{option}</span>
            </button>
          ))}
        </div>
      </section>
    </GameCabinet>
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
    subject: Subject;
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

  const icon = routeSubjectIconMap[node.subject];
  const iconClassName = ['campaign-route__icon', routeSubjectClassMap[node.subject]].join(' ');
  const className = [
    'campaign-route__node',
    `campaign-route__node--${lane}`,
    `campaign-route__node--${node.kind}`,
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
          <ArcadeFigure variant="boy" pose="march" className="campaign-route__studentFigure" />
          <em>你</em>
        </span>
      ) : null}
      {result ? (
        <span
          className={
            result.passed
              ? 'campaign-route__stamp campaign-route__stamp--pass'
              : 'campaign-route__stamp campaign-route__stamp--retry'
          }
        >
          {result.grade}
        </span>
      ) : null}
      {node.kind !== 'challenge' ? (
        <span
          className={
            node.kind === 'boss'
              ? 'campaign-route__kindBadge campaign-route__kindBadge--boss'
              : 'campaign-route__kindBadge campaign-route__kindBadge--study'
          }
        >
          {node.kind === 'boss' ? 'Boss' : '学习'}
        </span>
      ) : null}
      <span className={iconClassName}>
        <ArcadeChoiceIcon variant={icon} />
      </span>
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

function findVisitedNodeAtRound(levelRecord: Controller['levelRecord'], round: number) {
  const result = Object.values(levelRecord.nodeResults).find((entry) => entry.round === round);
  return result?.nodeId ?? null;
}

function getNodeByLane(round: RouteRound, lane: RouteLane) {
  if (lane === 'upper') {
    return round.upper;
  }
  if (lane === 'junction') {
    return round.junction;
  }
  return round.lower;
}

function buildSnakeRouteTiles(rounds: RouteRound[]) {
  return rounds.map((round, index) => {
    const rowIndex = Math.floor(index / 5);
    const rowOffset = index % 5;
    const columnIndex = rowIndex % 2 === 0 ? rowOffset : 4 - rowOffset;

    return {
      round,
      rowIndex,
      columnIndex
    };
  });
}

function buildSnakePathPoints(count: number) {
  const points = Array.from({ length: count }, (_, index) => {
    const rowIndex = Math.floor(index / 5);
    const rowOffset = index % 5;
    const columnIndex = rowIndex % 2 === 0 ? rowOffset : 4 - rowOffset;
    const x = 50 + columnIndex * 100;
    const y = 55 + rowIndex * 110;

    return `${x},${y}`;
  });

  return points.join(' ');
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

function createBarrageQueue(lines: Array<{ tone: string; text: string }>) {
  const baseDurations = [12.4, 10.8, 13.6];
  const laneOffsets = [-2.2, -1.7, -1.15, -0.6, -0.1];
  const handoffRatio = 0.52;

  return lines.map((line, index) => {
    const lane = index % 5;
    const speed = index % 3;
    const duration = baseDurations[speed];
    const delay = laneOffsets[lane];
    laneOffsets[lane] += duration * handoffRatio;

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

function buildSubjectSummary(levelRecord: LevelRecord) {
  const base = new Map<Subject, { nodes: number; correct: number; total: number; points: number }>();

  (['语文', '道法', '英语', '历史'] as Subject[]).forEach((subject) => {
    base.set(subject, { nodes: 0, correct: 0, total: 0, points: 0 });
  });

  Object.values(levelRecord.nodeResults).forEach((result) => {
    if (result.subject === '综合') {
      return;
    }
    const entry = base.get(result.subject);
    if (!entry) {
      return;
    }
    entry.nodes += 1;
    entry.correct += result.correct;
    entry.total += result.total;
    entry.points += gradePointMap[result.grade];
  });

  return (['语文', '道法', '英语', '历史'] as Subject[]).map((subject) => {
    const entry = base.get(subject)!;
    if (entry.nodes === 0 || entry.total === 0) {
      return {
        subject,
        grade: '-' as const,
        accuracy: 0,
        nodes: 0
      };
    }

    const accuracy = Math.round((entry.correct / entry.total) * 100);
    const averagePoint = entry.points / entry.nodes;

    return {
      subject,
      grade: pointToGrade(averagePoint),
      accuracy,
      nodes: entry.nodes
    };
  });
}

function pointToGrade(point: number): 'A' | 'B' | 'C' | 'D' {
  if (point >= 3.6) {
    return 'A';
  }
  if (point >= 2.8) {
    return 'B';
  }
  if (point >= 1.8) {
    return 'C';
  }
  return 'D';
}
