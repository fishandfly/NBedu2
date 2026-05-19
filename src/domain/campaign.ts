export type LevelId =
  | 'primary'
  | 'junior'
  | 'senior'
  | 'college'
  | 'master'
  | 'doctor'
  | 'postdoc';

export type Subject = '语文' | '道法' | '英语' | '历史' | '综合';

export type RouteLane = 'upper' | 'lower' | 'junction';

export type NodeKind = 'challenge' | 'study' | 'boss';

export type CampaignScreen =
  | 'cover'
  | 'promotion'
  | 'route'
  | 'branch'
  | 'nodeIntro'
  | 'study'
  | 'quiz'
  | 'nodeResult'
  | 'levelResult'
  | 'ending';

export interface QuestionOption {
  id: string;
  subject: Subject;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface RouteNode {
  id: string;
  round: number;
  lane: RouteLane;
  kind: NodeKind;
  subject: Subject;
  title: string;
  shortLabel: string;
  teacherIntro: string;
  studentReply: string;
  lessonTitle?: string;
  lessonBody?: string;
  rewardLine?: string;
}

export interface RouteRound {
  index: number;
  upper?: RouteNode;
  lower?: RouteNode;
  junction?: RouteNode;
}

export interface LevelDefinition {
  id: LevelId;
  label: string;
  optionCount: number;
  routePassRate: number;
  bossPassRate: number;
  route: RouteRound[];
}

export interface CampaignDefinition {
  title: string;
  subtitle: string;
  levels: LevelDefinition[];
}

export interface NodeAnswerRecord {
  questionId: string;
  selectedIndex: number | null;
  isCorrect: boolean;
}

export interface NodeRun {
  levelId: LevelId;
  round: number;
  lane: RouteLane;
  nodeId: string;
  kind: NodeKind;
  subject: Subject;
  title: string;
  teacherIntro: string;
  studentReply: string;
  lessonTitle?: string;
  lessonBody?: string;
  rewardLine?: string;
  questions: QuestionOption[];
  questionIndex: number;
  answers: NodeAnswerRecord[];
  correctCount: number;
}

export interface NodeResultRecord {
  nodeId: string;
  round: number;
  lane: RouteLane;
  kind: NodeKind;
  subject: Subject;
  title: string;
  correct: number;
  total: number;
  passed: boolean;
  excellent: boolean;
  grade: 'A' | 'B' | 'C' | 'D';
  encouragement: string;
}

export interface LevelRecord {
  levelId: LevelId;
  nodeResults: Record<string, NodeResultRecord>;
  visitedNodeOrder: string[];
  totalCorrect: number;
  totalQuestions: number;
  clearedNodes: number;
  promotionGranted: boolean | null;
  bossPassed: boolean | null;
}

export interface CampaignState {
  screen: CampaignScreen;
  status: 'idle' | 'playing' | 'ended';
  currentLevelIndex: number;
  currentRound: number;
  lastRoll: number | null;
  pendingRound: number | null;
  pendingLanes: RouteLane[] | null;
  currentRun: NodeRun | null;
  levelRecords: Partial<Record<LevelId, LevelRecord>>;
  saveVersion: 1;
}
