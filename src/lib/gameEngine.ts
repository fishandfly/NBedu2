import { campaignDefinition, buildQuestionsForNode } from '../data/campaign';
import { pickTeacherEncouragement } from '../data/resultDialogues';
import type {
  CampaignDefinition,
  CampaignState,
  LevelDefinition,
  LevelId,
  LevelRecord,
  NodeResultRecord,
  RouteLane,
  RouteNode
} from '../domain/campaign';

export type { CampaignState } from '../domain/campaign';

export function createInitialGameState(): CampaignState {
  return {
    screen: 'cover',
    status: 'idle',
    currentLevelIndex: 0,
    currentRound: 0,
    lastRoll: null,
    pendingRound: null,
    pendingLanes: null,
    currentRun: null,
    levelRecords: {},
    saveVersion: 1
  };
}

export function startNewGame(definition: CampaignDefinition = campaignDefinition): CampaignState {
  const firstLevel = definition.levels[0];

  return {
    ...createInitialGameState(),
    status: 'playing',
    screen: 'promotion',
    levelRecords: {
      [firstLevel.id]: createLevelRecord(firstLevel.id)
    }
  };
}

export function rollDice(
  state: CampaignState,
  definition: CampaignDefinition = campaignDefinition,
  forcedRoll?: number
): CampaignState {
  if (state.screen !== 'route') {
    return state;
  }

  const level = getCurrentLevel(definition, state);
  const roll = forcedRoll ?? Math.floor(Math.random() * 6) + 1;
  const pendingRound = Math.min(level.route.length, state.currentRound + roll);
  const round = level.route[pendingRound - 1];
  const pendingLanes = collectAvailableLanes(round);

  if (pendingLanes.length === 1) {
    const node = getNodeFromRound(round, pendingLanes[0]);
    if (node) {
      return {
        ...createNodeRunState(
          {
            ...state,
            lastRoll: roll
          },
          level,
          node
        )
      };
    }
  }

  return {
    ...state,
    lastRoll: roll,
    pendingRound,
    pendingLanes,
    screen: pendingLanes.length > 1 ? 'branch' : 'nodeIntro'
  };
}

export function chooseLane(
  state: CampaignState,
  lane: RouteLane,
  definition: CampaignDefinition = campaignDefinition
): CampaignState {
  if (!state.pendingRound) {
    return state;
  }

  const level = getCurrentLevel(definition, state);
  const node = getNodeFromRound(level.route[state.pendingRound - 1], lane);
  if (!node) {
    return state;
  }

  return createNodeRunState(state, level, node);
}

export function continueScene(
  state: CampaignState,
  definition: CampaignDefinition = campaignDefinition
): CampaignState {
  switch (state.screen) {
    case 'cover':
      return startNewGame(definition);
    case 'promotion':
      return { ...state, screen: 'route' };
    case 'nodeIntro':
      return state.currentRun?.kind === 'study' ? { ...state, screen: 'study' } : { ...state, screen: 'quiz' };
    case 'study':
      return { ...state, screen: 'quiz' };
    case 'nodeResult':
      return returnFromNodeResult(state);
    case 'levelResult':
      return continueFromLevelResult(state, definition);
    case 'ending':
      return createInitialGameState();
    default:
      return state;
  }
}

export function submitQuizAnswer(
  state: CampaignState,
  answerIndex: number | null,
  definition: CampaignDefinition = campaignDefinition
): CampaignState {
  if (state.screen !== 'quiz' || !state.currentRun) {
    return state;
  }

  const run = state.currentRun;
  const currentQuestion = run.questions[run.questionIndex];
  const nextAnswers = [
    ...run.answers,
    {
      questionId: currentQuestion.id,
      selectedIndex: answerIndex,
      isCorrect: answerIndex === currentQuestion.correctIndex
    }
  ];
  const nextCorrect = nextAnswers.filter((answer) => answer.isCorrect).length;
  const nextIndex = run.questionIndex + 1;

  if (nextIndex < run.questions.length) {
    return {
      ...state,
      currentRun: {
        ...run,
        questionIndex: nextIndex,
        answers: nextAnswers,
        correctCount: nextCorrect
      }
    };
  }

  return finalizeNodeRun(
    {
      ...state,
      currentRun: {
        ...run,
        questionIndex: nextIndex - 1,
        answers: nextAnswers,
        correctCount: nextCorrect
      }
    },
    definition
  );
}

export function getCurrentLevel(definition: CampaignDefinition, state: CampaignState) {
  return definition.levels[state.currentLevelIndex];
}

export function getCurrentQuestion(state: CampaignState) {
  if (!state.currentRun) {
    return null;
  }

  return state.currentRun.questions[state.currentRun.questionIndex] ?? null;
}

export function getCurrentLevelRecord(state: CampaignState, levelId: LevelId) {
  return state.levelRecords[levelId] ?? createLevelRecord(levelId);
}

function createNodeRunState(
  state: CampaignState,
  level: LevelDefinition,
  node: RouteNode
): CampaignState {
  return {
    ...state,
    screen: 'nodeIntro',
    currentRound: node.round,
    pendingRound: null,
    pendingLanes: null,
    currentRun: {
      levelId: level.id,
      round: node.round,
      lane: node.lane,
      nodeId: node.id,
      kind: node.kind,
      subject: node.subject,
      title: node.title,
      teacherIntro: node.teacherIntro,
      studentReply: node.studentReply,
      lessonTitle: node.lessonTitle,
      lessonBody: node.lessonBody,
      rewardLine: node.rewardLine,
      questions: buildQuestionsForNode(node, level.optionCount),
      questionIndex: 0,
      answers: [],
      correctCount: 0
    }
  };
}

function finalizeNodeRun(
  state: CampaignState,
  definition: CampaignDefinition
): CampaignState {
  const run = state.currentRun;
  if (!run) {
    return state;
  }

  const level = getCurrentLevel(definition, state);
  const total = run.questions.length;
  const passed = run.correctCount / total >= (run.kind === 'boss' ? level.bossPassRate : 0.6);
  const excellent = run.correctCount / total >= 0.85;
  const record = getCurrentLevelRecord(state, run.levelId);
  const grade = getGrade(run.correctCount, total);
  const result: NodeResultRecord = {
    nodeId: run.nodeId,
    round: run.round,
    lane: run.lane,
    kind: run.kind,
    subject: run.subject,
    title: run.title,
    correct: run.correctCount,
    total,
    passed,
    excellent,
    grade,
    encouragement: pickTeacherEncouragement({
      subject: run.subject,
      grade,
      passed,
      excellent,
      kind: run.kind,
      seed: run.nodeId
    })
  };

  const nextRecord: LevelRecord = {
    ...record,
    nodeResults: {
      ...record.nodeResults,
      [result.nodeId]: result
    },
    visitedNodeOrder: record.visitedNodeOrder.includes(result.nodeId)
      ? record.visitedNodeOrder
      : [...record.visitedNodeOrder, result.nodeId],
    totalCorrect: record.totalCorrect + result.correct,
    totalQuestions: record.totalQuestions + result.total,
    clearedNodes: record.clearedNodes + 1,
    bossPassed: run.kind === 'boss' ? passed : record.bossPassed,
    promotionGranted:
      run.kind === 'boss' ? passed && record.totalCorrect + result.correct >= Math.ceil((record.totalQuestions + result.total) * level.routePassRate) : record.promotionGranted
  };

  return {
    ...state,
    currentRun: {
      ...run
    },
    levelRecords: {
      ...state.levelRecords,
      [run.levelId]: nextRecord
    },
    screen: 'nodeResult'
  };
}

function returnFromNodeResult(
  state: CampaignState
): CampaignState {
  const run = state.currentRun;
  if (!run) {
    return state;
  }

  if (run.kind === 'boss') {
    return {
      ...state,
      screen: 'levelResult'
    };
  }

  return {
    ...state,
    currentRun: null,
    screen: 'route'
  };
}

function continueFromLevelResult(
  state: CampaignState,
  definition: CampaignDefinition
): CampaignState {
  const level = getCurrentLevel(definition, state);
  const record = getCurrentLevelRecord(state, level.id);

  if (!record.promotionGranted) {
    return {
      ...state,
      currentRound: 0,
      lastRoll: null,
      pendingRound: null,
      pendingLanes: null,
      currentRun: null,
      screen: 'promotion',
      levelRecords: {
        ...state.levelRecords,
        [level.id]: createLevelRecord(level.id)
      }
    };
  }

  const nextLevel = definition.levels[state.currentLevelIndex + 1];
  if (!nextLevel) {
    return {
      ...state,
      screen: 'ending',
      status: 'ended',
      currentRun: null
    };
  }

  return {
    ...state,
    currentLevelIndex: state.currentLevelIndex + 1,
    currentRound: 0,
    lastRoll: null,
    pendingRound: null,
    pendingLanes: null,
    currentRun: null,
    screen: 'promotion',
    levelRecords: {
      ...state.levelRecords,
      [nextLevel.id]: state.levelRecords[nextLevel.id] ?? createLevelRecord(nextLevel.id)
    }
  };
}

function createLevelRecord(levelId: LevelId): LevelRecord {
  return {
    levelId,
    nodeResults: {},
    visitedNodeOrder: [],
    totalCorrect: 0,
    totalQuestions: 0,
    clearedNodes: 0,
    promotionGranted: null,
    bossPassed: null
  };
}

function collectAvailableLanes(round: LevelDefinition['route'][number]) {
  const lanes: RouteLane[] = [];
  if (round.upper) {
    lanes.push('upper');
  }
  if (round.junction) {
    lanes.push('junction');
  }
  if (round.lower) {
    lanes.push('lower');
  }
  return lanes;
}

function getNodeFromRound(round: RouteRoundLike, lane: RouteLane) {
  if (lane === 'upper') {
    return round.upper ?? null;
  }
  if (lane === 'lower') {
    return round.lower ?? null;
  }
  return round.junction ?? null;
}

type RouteRoundLike = LevelDefinition['route'][number];

function getGrade(correct: number, total: number): 'A' | 'B' | 'C' | 'D' {
  const rate = total === 0 ? 0 : correct / total;
  if (rate >= 0.9) {
    return 'A';
  }
  if (rate >= 0.75) {
    return 'B';
  }
  if (rate >= 0.6) {
    return 'C';
  }
  return 'D';
}
