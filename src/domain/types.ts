export type StageId = 'primary' | 'junior' | 'senior' | 'college' | 'work' | 'ending';

export type SceneType = 'cover' | 'intro' | 'quiz' | 'event' | 'result' | 'choice' | 'ending';

export interface Question {
  id: string;
  stage: StageId;
  question: string;
  options: string[];
  correctIndex: number;
  source: 'placeholder' | 'video' | 'web';
  isOriginalRecovered: boolean;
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
  passBody: string[];
  failBody: string[];
  successNextSceneId: string;
  failureNextSceneId: string;
}

export interface ChoiceScene {
  id: string;
  type: 'choice';
  stage: StageId;
  heading: string;
  body: string[];
  options: Array<{
    id: string;
    label: string;
    description: string;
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
