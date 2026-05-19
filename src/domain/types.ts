export type StageId = 'primary' | 'junior' | 'senior' | 'college' | 'work' | 'ending';

export type SceneType = 'cover' | 'intro' | 'quiz' | 'event' | 'result' | 'choice' | 'ending';

export type ChoiceOptionIcon =
  | 'book'
  | 'flask'
  | 'note'
  | 'exam'
  | 'heart'
  | 'job'
  | 'letter'
  | 'language'
  | 'ethics'
  | 'english'
  | 'history'
  | 'arts'
  | 'science'
  | 'upgrade';

export interface Question {
  id: string;
  stage: StageId;
  subject?: string;
  question: string;
  options: string[];
  correctIndex: number;
  source: 'placeholder' | 'video' | 'web';
  isOriginalRecovered: boolean;
}

export interface QuizAnswerRecord {
  questionId: string;
  subject?: string;
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
}

export interface CoverScene {
  id: 'cover';
  type: 'cover';
  title: string;
  subtitle: string;
  startSceneId: string;
}

export interface IntroScene {
  id: string;
  type: 'intro' | 'event';
  stage: StageId;
  heading: string;
  body: string[];
  ctaLabel: string;
  nextSceneId: string;
}

export interface QuizScene {
  id: string;
  type: 'quiz';
  stage: StageId;
  heading: string;
  subheading: string;
  timeLimitSeconds: number;
  questionIds: string[];
  nextSceneId: string;
}

export interface ResultScene {
  id: string;
  type: 'result';
  stage: StageId;
  heading: string;
  sourceQuizSceneId: string;
  passThreshold: number;
  excellentThreshold?: number;
  subjects?: string[];
  passBody: string[];
  failBody: string[];
  successNextSceneId: string;
  excellentNextSceneId?: string;
  failureNextSceneId: string;
}

export interface ChoiceScene {
  id: string;
  type: 'choice';
  stage: StageId;
  heading: string;
  body: string[];
  layout?: 'cards' | 'board';
  boardTitle?: string;
  featuredOptionId?: string;
  options: Array<{
    id: string;
    label: string;
    description: string;
    icon?: ChoiceOptionIcon;
    nextSceneId: string;
  }>;
}

export interface EndingScene {
  id: string;
  type: 'ending';
  stage: 'ending';
  heading: string;
  body: string[];
  ctaLabel: string;
}

export type Scene = CoverScene | IntroScene | QuizScene | ResultScene | ChoiceScene | EndingScene;

export interface StageDefinition {
  id: StageId;
  label: string;
  entrySceneId: string;
}

export interface GameDefinition {
  initialSceneId: string;
  stageOrder: StageId[];
  stages: Record<StageId, StageDefinition>;
  scenes: Record<string, Scene>;
  questions: Record<string, Question>;
}
