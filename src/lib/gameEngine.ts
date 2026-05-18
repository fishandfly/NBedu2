import type {
  ChoiceScene,
  GameDefinition,
  QuizScene,
  ResultScene,
  Scene,
  StageId
} from '../domain/types';

export interface QuizProgress {
  sceneId: string;
  index: number;
}

export interface QuizResult {
  correct: number;
  total: number;
}

export interface GameState {
  currentSceneId: string;
  status: 'idle' | 'playing' | 'ended';
  currentQuiz: QuizProgress | null;
  quizResults: Record<string, QuizResult>;
  choices: Record<string, string>;
  stageHistory: StageId[];
  saveVersion: 1;
}

export function createInitialGameState(definition: GameDefinition): GameState {
  return {
    currentSceneId: definition.initialSceneId,
    status: 'idle',
    currentQuiz: null,
    quizResults: {},
    choices: {},
    stageHistory: [],
    saveVersion: 1
  };
}

export function startNewGame(definition: GameDefinition): GameState {
  const coverScene = definition.scenes[definition.initialSceneId];
  if (coverScene.type !== 'cover') {
    throw new Error(`Initial scene "${definition.initialSceneId}" must be a cover scene.`);
  }

  const startScene = getScene(definition, coverScene.startSceneId);
  const stageHistory =
    'stage' in startScene && startScene.stage !== 'ending' ? [startScene.stage] : [];

  return {
    ...createInitialGameState(definition),
    currentSceneId: coverScene.startSceneId,
    status: 'playing',
    stageHistory
  };
}

function getScene(definition: GameDefinition, sceneId: string): Scene {
  const scene = definition.scenes[sceneId];
  if (!scene) {
    throw new Error(`Scene "${sceneId}" does not exist in game definition.`);
  }

  return scene;
}

function getQuizScene(definition: GameDefinition, sceneId: string): QuizScene {
  const scene = getScene(definition, sceneId);
  if (scene.type !== 'quiz') {
    throw new Error(`Scene "${sceneId}" must be a quiz scene.`);
  }

  return scene;
}

function getChoiceScene(definition: GameDefinition, sceneId: string): ChoiceScene {
  const scene = getScene(definition, sceneId);
  if (scene.type !== 'choice') {
    throw new Error(`Scene "${sceneId}" must be a choice scene.`);
  }

  return scene;
}

export function continueScene(state: GameState, definition: GameDefinition): GameState {
  const scene = getScene(definition, state.currentSceneId);

  if (scene.type === 'intro' || scene.type === 'event') {
    return { ...state, currentSceneId: scene.nextSceneId };
  }

  if (scene.type === 'result') {
    const result = state.quizResults[scene.sourceQuizSceneId] ?? { correct: 0, total: 0 };
    const nextSceneId =
      result.correct >= scene.passThreshold ? scene.successNextSceneId : scene.failureNextSceneId;
    const nextScene = getScene(definition, nextSceneId);
    const nextStageHistory =
      'stage' in nextScene && nextScene.stage !== 'ending'
        ? [...state.stageHistory, nextScene.stage]
        : state.stageHistory;

    return {
      ...state,
      currentSceneId: nextSceneId,
      stageHistory: Array.from(new Set(nextStageHistory))
    };
  }

  if (scene.type === 'ending') {
    return createInitialGameState(definition);
  }

  return state;
}

export function submitQuizAnswer(
  state: GameState,
  definition: GameDefinition,
  answerIndex: number | null
): GameState {
  const scene = getQuizScene(definition, state.currentSceneId);
  const progress =
    state.currentQuiz?.sceneId === scene.id ? state.currentQuiz : { sceneId: scene.id, index: 0 };
  const questionId = scene.questionIds[progress.index];
  const question = definition.questions[questionId];
  const previous = state.quizResults[scene.id] ?? { correct: 0, total: 0 };
  const correct = answerIndex === question.correctIndex ? previous.correct + 1 : previous.correct;
  const total = previous.total + 1;
  const nextIndex = progress.index + 1;

  if (nextIndex < scene.questionIds.length) {
    return {
      ...state,
      currentQuiz: { sceneId: scene.id, index: nextIndex },
      quizResults: {
        ...state.quizResults,
        [scene.id]: { correct, total }
      }
    };
  }

  return {
    ...state,
    currentSceneId: scene.nextSceneId,
    currentQuiz: null,
    quizResults: {
      ...state.quizResults,
      [scene.id]: { correct, total }
    }
  };
}

export function applyChoice(
  state: GameState,
  definition: GameDefinition,
  optionId: string
): GameState {
  const scene = getChoiceScene(definition, state.currentSceneId);
  const option = scene.options.find((entry) => entry.id === optionId);

  if (!option) {
    return state;
  }

  return {
    ...state,
    currentSceneId: option.nextSceneId,
    choices: {
      ...state.choices,
      [scene.id]: option.id
    }
  };
}

export function getCurrentQuestion(state: GameState, definition: GameDefinition) {
  const scene = getScene(definition, state.currentSceneId);
  if (scene.type !== 'quiz') {
    return null;
  }

  const index = state.currentQuiz?.sceneId === scene.id ? state.currentQuiz.index : 0;
  return definition.questions[scene.questionIds[index]];
}

export function getResultForScene(state: GameState, scene: ResultScene) {
  return state.quizResults[scene.sourceQuizSceneId] ?? { correct: 0, total: 0 };
}
