# 民国教育委员会网页版复刻 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 从空目录搭建一个可在手机竖屏运行的《民国教育委员会》网页版首版，完整跑通 `国小 -> 国中 -> 高中 -> 大学 -> 工作 -> 结局` 的学籍册式问答流程。

**Architecture:** 使用 React + TypeScript 构建单页应用，所有阶段、场景、题目和分支都由配置数据驱动。应用核心由一个纯函数游戏引擎维护状态，UI 只负责渲染当前场景和派发动作，保证后续能在不拆代码的前提下逐步补原题与原素材。

**Tech Stack:** Vite, React, TypeScript, Vitest, Testing Library, CSS Modules, localStorage

---

## File Structure

- `package.json`: 脚本、依赖与测试命令
- `vite.config.ts`: Vite 与 Vitest 配置
- `index.html`: 移动端 viewport 与根节点
- `.gitignore`: 忽略产物与 `.superpowers/`
- `src/main.tsx`: 应用入口
- `src/test/setup.ts`: Vitest DOM 环境初始化
- `src/app/App.tsx`: 顶层应用与场景装配
- `src/app/App.test.tsx`: 初始封面冒烟测试
- `src/app/AppFlow.test.tsx`: 完整流程与继续游戏测试
- `src/app/useGameController.ts`: 连接 UI、引擎与存档
- `src/domain/types.ts`: 游戏领域类型
- `src/domain/gameData.test.ts`: 游戏配置结构测试
- `src/data/game.ts`: 全流程场景定义
- `src/data/questions.ts`: 首版占位题库与少量回收原题
- `src/lib/gameEngine.ts`: 纯函数状态机
- `src/lib/gameEngine.test.ts`: 引擎与流程规则测试
- `src/lib/storage.ts`: 本地存档读写
- `src/components/layout/HandbookFrame.tsx`: 学籍册式竖屏外壳
- `src/components/layout/HandbookFrame.module.css`: 外壳样式
- `src/components/scenes/SceneRenderer.tsx`: 场景分发器
- `src/components/scenes/CoverScene.tsx`: 封面页
- `src/components/scenes/IntroScene.tsx`: 学段开场页
- `src/components/scenes/EventScene.tsx`: 事件过场页
- `src/components/scenes/ResultScene.tsx`: 结算页
- `src/components/scenes/ChoiceScene.tsx`: 分支选择页
- `src/components/scenes/QuizScene.tsx`: 答题页
- `src/components/scenes/EndingScene.tsx`: 人生结局页
- `src/components/scenes/SceneRenderer.test.tsx`: 非答题场景渲染测试
- `src/components/scenes/QuizScene.test.tsx`: 答题交互与倒计时测试
- `src/hooks/useCountdown.ts`: 倒计时 Hook
- `src/styles/reset.css`: 基础 reset
- `src/styles/theme.css`: 全局颜色、纸张纹理与字体变量
- `docs/qa/mobile-smoke-checklist.md`: 真机回归检查清单

## Task 1: 脚手架、测试环境与初始封面

**Files:**
- Create: `.gitignore`
- Create: `src/test/setup.ts`
- Create: `src/app/App.test.tsx`
- Modify: `package.json`
- Modify: `vite.config.ts`
- Modify: `index.html`
- Modify: `src/main.tsx`
- Modify: `src/app/App.tsx`

- [ ] **Step 1: 脚手架项目并安装测试依赖**

Run:

```bash
npm create vite@latest . -- --template react-ts
npm install
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

Expected: `package.json`, `src/`, `vite.config.ts`, `tsconfig*.json` 被生成，依赖安装完成。

- [ ] **Step 2: 写封面冒烟测试**

Create `src/app/App.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import { App } from './App';

test('renders the game cover title and start button', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: '教育委员会' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '开始新人生' })).toBeInTheDocument();
});
```

Add test setup and scripts:

`src/test/setup.ts`

```ts
import '@testing-library/jest-dom';
```

`package.json`

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

`vite.config.ts`

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts'
  }
});
```

- [ ] **Step 3: 运行测试确认失败**

Run:

```bash
npm run test -- src/app/App.test.tsx
```

Expected: FAIL，提示缺少 `教育委员会` 标题或 `开始新人生` 按钮。

- [ ] **Step 4: 实现最小封面与移动端入口**

Modify `.gitignore`:

```gitignore
node_modules
dist
.DS_Store
.superpowers
```

Modify `index.html`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>民国教育委员会</title>
```

Modify `src/app/App.tsx`:

```tsx
export function App() {
  return (
    <main>
      <h1>教育委员会</h1>
      <p>学籍册式人生问答</p>
      <button type="button">开始新人生</button>
    </main>
  );
}
```

Modify `src/main.tsx`:

```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './app/App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

- [ ] **Step 5: 运行测试并初始化 Git**

Run:

```bash
npm run test -- src/app/App.test.tsx
git init
git add .
git commit -m "chore: scaffold mobile react app"
```

Expected: 测试 PASS，Git 仓库初始化成功并产生首个提交。

## Task 2: 建立领域类型与全流程占位数据

**Files:**
- Create: `src/domain/types.ts`
- Create: `src/domain/gameData.test.ts`
- Create: `src/data/game.ts`
- Create: `src/data/questions.ts`

- [ ] **Step 1: 写游戏配置结构测试**

Create `src/domain/gameData.test.ts`:

```ts
import { gameDefinition } from '../data/game';

test('defines the full stage order from primary school to ending', () => {
  expect(gameDefinition.stageOrder).toEqual([
    'primary',
    'junior',
    'senior',
    'college',
    'work',
    'ending'
  ]);
  expect(gameDefinition.initialSceneId).toBe('cover');
  expect(gameDefinition.stages.primary.entrySceneId).toBe('primary-intro');
  expect(gameDefinition.scenes['ending-final'].type).toBe('ending');
});

test('provides questions with 2, 3 and 4 options for mobile answer layouts', () => {
  expect(gameDefinition.questions['primary-q1'].options).toHaveLength(2);
  expect(gameDefinition.questions['junior-q1'].options).toHaveLength(3);
  expect(gameDefinition.questions['senior-q1'].options).toHaveLength(4);
});
```

- [ ] **Step 2: 运行测试确认失败**

Run:

```bash
npm run test -- src/domain/gameData.test.ts
```

Expected: FAIL，提示 `gameDefinition` 或相关字段不存在。

- [ ] **Step 3: 定义领域类型**

Create `src/domain/types.ts`:

```ts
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
```

- [ ] **Step 4: 实现全流程数据**

Create `src/data/questions.ts`:

```ts
import type { Question } from '../domain/types';

export const questions: Record<string, Question> = {
  'primary-q1': {
    id: 'primary-q1',
    stage: 'primary',
    question: '“礼义廉耻”中通常不包括哪一项？',
    options: ['礼', '勇'],
    correctIndex: 1,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'junior-q1': {
    id: 'junior-q1',
    stage: 'junior',
    question: '中华民国国父通常指谁？',
    options: ['孙中山', '蒋介石', '袁世凯'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'senior-q1': {
    id: 'senior-q1',
    stage: 'senior',
    question: '下列何者属于自然科学？',
    options: ['物理', '历史', '国文', '伦理'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'college-q1': {
    id: 'college-q1',
    stage: 'college',
    question: '大学阶段最重视的结果是哪一项？',
    options: ['毕业', '迟到', '早退', '请假'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  },
  'work-q1': {
    id: 'work-q1',
    stage: 'work',
    question: '步入社会后首先面对的课题是什么？',
    options: ['就业', '郊游', '逃学', '留级'],
    correctIndex: 0,
    source: 'placeholder',
    isOriginalRecovered: false
  }
};
```

Create `src/data/game.ts`:

```ts
import type { GameDefinition } from '../domain/types';
import { questions } from './questions';

export const gameDefinition: GameDefinition = {
  initialSceneId: 'cover',
  stageOrder: ['primary', 'junior', 'senior', 'college', 'work', 'ending'],
  stages: {
    primary: { id: 'primary', label: '国小', entrySceneId: 'primary-intro' },
    junior: { id: 'junior', label: '国中', entrySceneId: 'junior-intro' },
    senior: { id: 'senior', label: '高中', entrySceneId: 'senior-intro' },
    college: { id: 'college', label: '大学', entrySceneId: 'college-intro' },
    work: { id: 'work', label: '工作', entrySceneId: 'work-intro' },
    ending: { id: 'ending', label: '结局', entrySceneId: 'ending-final' }
  },
  scenes: {
    cover: {
      id: 'cover',
      type: 'cover',
      title: '教育委员会',
      subtitle: '从国小一路念到人生总评',
      startSceneId: 'primary-intro'
    },
    'primary-intro': {
      id: 'primary-intro',
      type: 'intro',
      stage: 'primary',
      heading: '国小入学',
      body: ['你背着书包走进教室，准备第一次学力测验。'],
      ctaLabel: '开始上课',
      nextSceneId: 'primary-quiz'
    },
    'primary-quiz': {
      id: 'primary-quiz',
      type: 'quiz',
      stage: 'primary',
      heading: '国小测验',
      subheading: '二选一',
      timeLimitSeconds: 12,
      questionIds: ['primary-q1'],
      nextSceneId: 'primary-result'
    },
    'primary-result': {
      id: 'primary-result',
      type: 'result',
      stage: 'primary',
      heading: '国小成绩单',
      sourceQuizSceneId: 'primary-quiz',
      passThreshold: 1,
      passBody: ['导师评语：成绩合格，准许升上国中。'],
      failBody: ['导师评语：需要再努力，但仍进入下阶段占位流程。'],
      successNextSceneId: 'junior-intro',
      failureNextSceneId: 'junior-intro'
    },
    'junior-intro': {
      id: 'junior-intro',
      type: 'intro',
      stage: 'junior',
      heading: '国中报到',
      body: ['题型变成三选一，学习压力开始增加。'],
      ctaLabel: '进入国中',
      nextSceneId: 'junior-quiz'
    },
    'junior-quiz': {
      id: 'junior-quiz',
      type: 'quiz',
      stage: 'junior',
      heading: '国中测验',
      subheading: '三选一',
      timeLimitSeconds: 10,
      questionIds: ['junior-q1'],
      nextSceneId: 'junior-event'
    },
    'junior-event': {
      id: 'junior-event',
      type: 'event',
      stage: 'junior',
      heading: '导师通知',
      body: ['学校准备进行文理分班，请先完成成绩确认。'],
      ctaLabel: '查看成绩',
      nextSceneId: 'junior-result'
    },
    'junior-result': {
      id: 'junior-result',
      type: 'result',
      stage: 'junior',
      heading: '国中成绩单',
      sourceQuizSceneId: 'junior-quiz',
      passThreshold: 1,
      passBody: ['你取得升学资格，并进入高中分流。'],
      failBody: ['你惊险过关，仍进入高中分流占位流程。'],
      successNextSceneId: 'senior-choice',
      failureNextSceneId: 'senior-choice'
    },
    'senior-choice': {
      id: 'senior-choice',
      type: 'choice',
      stage: 'senior',
      heading: '高中分流',
      body: ['你必须决定接下来要走文组还是理组。'],
      options: [
        { id: 'arts', label: '文组', description: '偏重人文与社会科目', nextSceneId: 'senior-intro' },
        { id: 'science', label: '理组', description: '偏重数学与自然科目', nextSceneId: 'senior-intro' }
      ]
    },
    'senior-intro': {
      id: 'senior-intro',
      type: 'intro',
      stage: 'senior',
      heading: '高中开学',
      body: ['你的学业进入关键阶段，题型升级到四选一。'],
      ctaLabel: '参加高中测验',
      nextSceneId: 'senior-quiz'
    },
    'senior-quiz': {
      id: 'senior-quiz',
      type: 'quiz',
      stage: 'senior',
      heading: '高中测验',
      subheading: '四选一',
      timeLimitSeconds: 8,
      questionIds: ['senior-q1'],
      nextSceneId: 'senior-result'
    },
    'senior-result': {
      id: 'senior-result',
      type: 'result',
      stage: 'senior',
      heading: '高中成绩单',
      sourceQuizSceneId: 'senior-quiz',
      passThreshold: 1,
      passBody: ['你的成绩足以报考大学。'],
      failBody: ['你低空过关，仍进入大学占位流程。'],
      successNextSceneId: 'college-intro',
      failureNextSceneId: 'college-intro'
    },
    'college-intro': {
      id: 'college-intro',
      type: 'intro',
      stage: 'college',
      heading: '大学报到',
      body: ['校园生活开始，毕业与就业的压力接踵而来。'],
      ctaLabel: '参加大学考核',
      nextSceneId: 'college-quiz'
    },
    'college-quiz': {
      id: 'college-quiz',
      type: 'quiz',
      stage: 'college',
      heading: '大学考核',
      subheading: '四选一',
      timeLimitSeconds: 8,
      questionIds: ['college-q1'],
      nextSceneId: 'college-result'
    },
    'college-result': {
      id: 'college-result',
      type: 'result',
      stage: 'college',
      heading: '大学毕业审查',
      sourceQuizSceneId: 'college-quiz',
      passThreshold: 1,
      passBody: ['你顺利毕业，准备进入社会。'],
      failBody: ['你延毕后仍进入工作占位流程。'],
      successNextSceneId: 'work-intro',
      failureNextSceneId: 'work-intro'
    },
    'work-intro': {
      id: 'work-intro',
      type: 'intro',
      stage: 'work',
      heading: '社会新鲜人',
      body: ['毕业之后，人生的考题变成工作与去向。'],
      ctaLabel: '面对现实',
      nextSceneId: 'work-quiz'
    },
    'work-quiz': {
      id: 'work-quiz',
      type: 'quiz',
      stage: 'work',
      heading: '就业考验',
      subheading: '四选一',
      timeLimitSeconds: 8,
      questionIds: ['work-q1'],
      nextSceneId: 'work-result'
    },
    'work-result': {
      id: 'work-result',
      type: 'result',
      stage: 'work',
      heading: '社会评价',
      sourceQuizSceneId: 'work-quiz',
      passThreshold: 1,
      passBody: ['你暂时站稳脚步，进入人生总评。'],
      failBody: ['你跌跌撞撞，仍被送入人生总评。'],
      successNextSceneId: 'ending-final',
      failureNextSceneId: 'ending-final'
    },
    'ending-final': {
      id: 'ending-final',
      type: 'ending',
      stage: 'ending',
      heading: '人生总评',
      body: ['这一生由答题、升学、就业与评语组成，首版先保证你能完整走完。'],
      ctaLabel: '回到封面'
    }
  },
  questions
};
```

- [ ] **Step 5: 运行测试并提交**

Run:

```bash
npm run test -- src/domain/gameData.test.ts
git add src/domain/types.ts src/domain/gameData.test.ts src/data/game.ts src/data/questions.ts
git commit -m "feat: add initial game definition"
```

Expected: 测试 PASS，提交成功。

## Task 3: 实现纯函数状态机与本地存档

**Files:**
- Create: `src/lib/gameEngine.ts`
- Create: `src/lib/storage.ts`
- Create: `src/lib/gameEngine.test.ts`

- [ ] **Step 1: 写游戏引擎测试**

Create `src/lib/gameEngine.test.ts`:

```ts
import { gameDefinition } from '../data/game';
import {
  applyChoice,
  continueScene,
  createInitialGameState,
  startNewGame,
  submitQuizAnswer
} from './gameEngine';
import { loadGameState, saveGameState } from './storage';

test('starts a new game at the primary intro scene', () => {
  const state = startNewGame(gameDefinition);
  expect(state.currentSceneId).toBe('primary-intro');
  expect(state.status).toBe('playing');
});

test('finishes the primary quiz and moves to the primary result scene', () => {
  const started = startNewGame(gameDefinition);
  const quizState = continueScene(started, gameDefinition);
  const answered = submitQuizAnswer(quizState, gameDefinition, 1);

  expect(answered.currentSceneId).toBe('primary-result');
  expect(answered.quizResults['primary-quiz']).toEqual({ correct: 1, total: 1 });
});

test('records a branch selection and routes to the selected next scene', () => {
  const state = {
    ...createInitialGameState(gameDefinition),
    currentSceneId: 'senior-choice',
    status: 'playing' as const
  };
  const next = applyChoice(state, gameDefinition, 'science');

  expect(next.currentSceneId).toBe('senior-intro');
  expect(next.choices['senior-choice']).toBe('science');
});

test('persists and restores saved state', () => {
  const state = startNewGame(gameDefinition);
  saveGameState(state);

  expect(loadGameState()).toEqual(state);
});
```

- [ ] **Step 2: 运行测试确认失败**

Run:

```bash
npm run test -- src/lib/gameEngine.test.ts
```

Expected: FAIL，提示 `createInitialGameState`、`startNewGame`、`saveGameState` 等函数不存在。

- [ ] **Step 3: 实现状态与存档类型**

Create `src/lib/gameEngine.ts`:

```ts
import type { ChoiceScene, GameDefinition, QuizScene, ResultScene, Scene, StageId } from '../domain/types';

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
  return {
    ...createInitialGameState(definition),
    currentSceneId: definition.scenes.cover.startSceneId,
    status: 'playing',
    stageHistory: ['primary']
  };
}

function getScene(definition: GameDefinition, sceneId: string): Scene {
  return definition.scenes[sceneId];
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
    const nextScene = definition.scenes[nextSceneId];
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

export function submitQuizAnswer(state: GameState, definition: GameDefinition, answerIndex: number | null): GameState {
  const scene = getScene(definition, state.currentSceneId) as QuizScene;
  const progress = state.currentQuiz ?? { sceneId: scene.id, index: 0 };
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

export function applyChoice(state: GameState, definition: GameDefinition, optionId: string): GameState {
  const scene = getScene(definition, state.currentSceneId) as ChoiceScene;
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
```

Create `src/lib/storage.ts`:

```ts
import type { GameState } from './gameEngine';

const STORAGE_KEY = 'minguo-education-committee-save';

export function saveGameState(state: GameState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function loadGameState(): GameState | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as GameState) : null;
}

export function clearGameState() {
  localStorage.removeItem(STORAGE_KEY);
}
```

- [ ] **Step 4: 让测试通过**

Run:

```bash
npm run test -- src/lib/gameEngine.test.ts
```

Expected: PASS，四个测试都通过。

- [ ] **Step 5: 提交引擎**

Run:

```bash
git add src/lib/gameEngine.ts src/lib/storage.ts src/lib/gameEngine.test.ts
git commit -m "feat: add pure game engine and save storage"
```

Expected: 提交成功。

## Task 4: 搭建学籍册外壳与非答题场景

**Files:**
- Create: `src/components/layout/HandbookFrame.tsx`
- Create: `src/components/layout/HandbookFrame.module.css`
- Create: `src/components/scenes/CoverScene.tsx`
- Create: `src/components/scenes/IntroScene.tsx`
- Create: `src/components/scenes/EventScene.tsx`
- Create: `src/components/scenes/ResultScene.tsx`
- Create: `src/components/scenes/ChoiceScene.tsx`
- Create: `src/components/scenes/EndingScene.tsx`
- Create: `src/components/scenes/SceneRenderer.tsx`
- Create: `src/components/scenes/SceneRenderer.test.tsx`

- [ ] **Step 1: 写场景渲染测试**

Create `src/components/scenes/SceneRenderer.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { gameDefinition } from '../../data/game';
import { createInitialGameState } from '../../lib/gameEngine';
import { SceneRenderer } from './SceneRenderer';

test('renders the cover scene and starts from the cover button', async () => {
  const user = userEvent.setup();
  const onStart = vi.fn();

  render(
    <SceneRenderer
      scene={gameDefinition.scenes.cover}
      state={createInitialGameState(gameDefinition)}
      definition={gameDefinition}
      onStart={onStart}
      onContinue={vi.fn()}
      onAnswer={vi.fn()}
      onChoice={vi.fn()}
      canContinue={false}
    />
  );

  await user.click(screen.getByRole('button', { name: '开始新人生' }));
  expect(onStart).toHaveBeenCalledTimes(1);
});

test('renders the senior choice scene and forwards the selected branch', async () => {
  const user = userEvent.setup();
  const onChoice = vi.fn();

  render(
    <SceneRenderer
      scene={gameDefinition.scenes['senior-choice']}
      state={{ ...createInitialGameState(gameDefinition), status: 'playing', currentSceneId: 'senior-choice' }}
      definition={gameDefinition}
      onStart={vi.fn()}
      onContinue={vi.fn()}
      onAnswer={vi.fn()}
      onChoice={onChoice}
      canContinue={false}
    />
  );

  await user.click(screen.getByRole('button', { name: '理组' }));
  expect(onChoice).toHaveBeenCalledWith('science');
});
```

- [ ] **Step 2: 运行测试确认失败**

Run:

```bash
npm run test -- src/components/scenes/SceneRenderer.test.tsx
```

Expected: FAIL，提示 `SceneRenderer` 不存在。

- [ ] **Step 3: 实现场景外壳与非答题场景**

Create `src/components/layout/HandbookFrame.tsx`:

```tsx
import type { ReactNode } from 'react';
import styles from './HandbookFrame.module.css';

interface HandbookFrameProps {
  stageLabel: string;
  heading: string;
  children: ReactNode;
}

export function HandbookFrame({ stageLabel, heading, children }: HandbookFrameProps) {
  return (
    <section className={styles.frame} aria-label="学籍册界面">
      <header className={styles.header}>
        <span className={styles.badge}>{stageLabel}</span>
        <h1 className={styles.heading}>{heading}</h1>
      </header>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
```

Create `src/components/layout/HandbookFrame.module.css`:

```css
.frame {
  min-height: 100dvh;
  padding: 20px 16px 32px;
  background: linear-gradient(180deg, #f6ecd7 0%, #e8d4ac 100%);
  color: #41281c;
}

.header {
  margin-bottom: 20px;
}

.badge {
  display: inline-block;
  margin-bottom: 8px;
  padding: 4px 10px;
  border: 1px solid #8a3025;
  border-radius: 999px;
  color: #8a3025;
}

.heading {
  font-size: 28px;
  line-height: 1.2;
}

.body {
  display: grid;
  gap: 16px;
}
```

Create `src/components/scenes/CoverScene.tsx`:

```tsx
interface CoverSceneProps {
  title: string;
  subtitle: string;
  onStart: () => void;
  onContinue: () => void;
  canContinue: boolean;
}

export function CoverScene({ title, subtitle, onStart, onContinue, canContinue }: CoverSceneProps) {
  return (
    <main>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <button type="button" onClick={onStart}>开始新人生</button>
      {canContinue ? (
        <button type="button" onClick={onContinue}>继续上次进度</button>
      ) : null}
    </main>
  );
}
```

Create `src/components/scenes/IntroScene.tsx`:

```tsx
import { HandbookFrame } from '../layout/HandbookFrame';

interface IntroSceneProps {
  stageLabel: string;
  heading: string;
  body: string[];
  ctaLabel: string;
  onContinue: () => void;
}

export function IntroScene({ stageLabel, heading, body, ctaLabel, onContinue }: IntroSceneProps) {
  return (
    <HandbookFrame stageLabel={stageLabel} heading={heading}>
      {body.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <button type="button" onClick={onContinue}>{ctaLabel}</button>
    </HandbookFrame>
  );
}
```

Create `src/components/scenes/EventScene.tsx`:

```tsx
export { IntroScene as EventScene } from './IntroScene';
```

Create `src/components/scenes/ResultScene.tsx`:

```tsx
import { HandbookFrame } from '../layout/HandbookFrame';
import type { QuizResult } from '../../lib/gameEngine';

interface ResultSceneProps {
  stageLabel: string;
  heading: string;
  result: QuizResult;
  passThreshold: number;
  passBody: string[];
  failBody: string[];
  onContinue: () => void;
}

export function ResultScene({
  stageLabel,
  heading,
  result,
  passThreshold,
  passBody,
  failBody,
  onContinue
}: ResultSceneProps) {
  const passed = result.correct >= passThreshold;
  const body = passed ? passBody : failBody;

  return (
    <HandbookFrame stageLabel={stageLabel} heading={heading}>
      <p>答对 {result.correct} / {result.total}</p>
      {body.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <button type="button" onClick={onContinue}>继续</button>
    </HandbookFrame>
  );
}
```

Create `src/components/scenes/ChoiceScene.tsx`:

```tsx
import { HandbookFrame } from '../layout/HandbookFrame';

interface ChoiceSceneProps {
  stageLabel: string;
  heading: string;
  body: string[];
  options: Array<{
    id: string;
    label: string;
    description: string;
  }>;
  onChoice: (optionId: string) => void;
}

export function ChoiceScene({ stageLabel, heading, body, options, onChoice }: ChoiceSceneProps) {
  return (
    <HandbookFrame stageLabel={stageLabel} heading={heading}>
      {body.map((line) => (
        <p key={line}>{line}</p>
      ))}
      {options.map((option) => (
        <button key={option.id} type="button" onClick={() => onChoice(option.id)}>
          {option.label}
        </button>
      ))}
    </HandbookFrame>
  );
}
```

Create `src/components/scenes/EndingScene.tsx`:

```tsx
import { HandbookFrame } from '../layout/HandbookFrame';

interface EndingSceneProps {
  heading: string;
  body: string[];
  ctaLabel: string;
  onContinue: () => void;
}

export function EndingScene({ heading, body, ctaLabel, onContinue }: EndingSceneProps) {
  return (
    <HandbookFrame stageLabel="人生总评" heading={heading}>
      {body.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <button type="button" onClick={onContinue}>{ctaLabel}</button>
    </HandbookFrame>
  );
}
```

Create `src/components/scenes/SceneRenderer.tsx`:

```tsx
import type { GameDefinition, Scene } from '../../domain/types';
import type { GameState } from '../../lib/gameEngine';
import { getResultForScene } from '../../lib/gameEngine';
import { ChoiceScene as ChoiceSceneView } from './ChoiceScene';
import { CoverScene } from './CoverScene';
import { EndingScene } from './EndingScene';
import { EventScene } from './EventScene';
import { IntroScene } from './IntroScene';
import { ResultScene } from './ResultScene';

interface SceneRendererProps {
  scene: Scene;
  state: GameState;
  definition: GameDefinition;
  onStart: () => void;
  onContinue: () => void;
  onAnswer: (answerIndex: number | null) => void;
  onChoice: (optionId: string) => void;
  canContinue: boolean;
}

function getStageLabel(definition: GameDefinition, scene: Scene) {
  if (!('stage' in scene)) {
    return '封面';
  }

  return definition.stages[scene.stage].label;
}

export function SceneRenderer({
  scene,
  state,
  definition,
  onStart,
  onContinue,
  onChoice,
  canContinue
}: SceneRendererProps) {
  if (scene.type === 'cover') {
    return (
      <CoverScene
        title={scene.title}
        subtitle={scene.subtitle}
        onStart={onStart}
        onContinue={onContinue}
        canContinue={canContinue}
      />
    );
  }

  if (scene.type === 'intro') {
    return (
      <IntroScene
        stageLabel={getStageLabel(definition, scene)}
        heading={scene.heading}
        body={scene.body}
        ctaLabel={scene.ctaLabel}
        onContinue={onContinue}
      />
    );
  }

  if (scene.type === 'event') {
    return (
      <EventScene
        stageLabel={getStageLabel(definition, scene)}
        heading={scene.heading}
        body={scene.body}
        ctaLabel={scene.ctaLabel}
        onContinue={onContinue}
      />
    );
  }

  if (scene.type === 'result') {
    return (
      <ResultScene
        stageLabel={getStageLabel(definition, scene)}
        heading={scene.heading}
        result={getResultForScene(state, scene)}
        passThreshold={scene.passThreshold}
        passBody={scene.passBody}
        failBody={scene.failBody}
        onContinue={onContinue}
      />
    );
  }

  if (scene.type === 'choice') {
    return (
      <ChoiceSceneView
        stageLabel={getStageLabel(definition, scene)}
        heading={scene.heading}
        body={scene.body}
        options={scene.options}
        onChoice={onChoice}
      />
    );
  }

  if (scene.type === 'ending') {
    return <EndingScene heading={scene.heading} body={scene.body} ctaLabel={scene.ctaLabel} onContinue={onContinue} />;
  }

  return null;
}
```

- [ ] **Step 4: 运行测试确认通过**

Run:

```bash
npm run test -- src/components/scenes/SceneRenderer.test.tsx
```

Expected: PASS。

- [ ] **Step 5: 提交场景外壳**

Run:

```bash
git add src/components/layout src/components/scenes
git commit -m "feat: add handbook shell and scene renderer"
```

Expected: 提交成功。

## Task 5: 实现答题页、倒计时与触屏作答

**Files:**
- Create: `src/hooks/useCountdown.ts`
- Create: `src/components/scenes/QuizScene.tsx`
- Create: `src/components/scenes/QuizScene.test.tsx`

- [ ] **Step 1: 写答题交互测试**

Create `src/components/scenes/QuizScene.test.tsx`:

```tsx
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QuizScene } from './QuizScene';

test('renders a timed quiz and submits a selected answer', async () => {
  const user = userEvent.setup();
  const onAnswer = vi.fn();

  render(
    <QuizScene
      stageLabel="高中"
      heading="高中测验"
      subheading="四选一"
      questionNumber={1}
      totalQuestions={1}
      timeLimitSeconds={8}
      question="下列何者属于自然科学？"
      options={['物理', '历史', '国文', '伦理']}
      onAnswer={onAnswer}
    />
  );

  await user.click(screen.getByRole('button', { name: '物理' }));
  expect(onAnswer).toHaveBeenCalledWith(0);
});

test('submits null when the timer expires', () => {
  vi.useFakeTimers();
  const onAnswer = vi.fn();

  render(
    <QuizScene
      stageLabel="国中"
      heading="国中测验"
      subheading="三选一"
      questionNumber={1}
      totalQuestions={1}
      timeLimitSeconds={3}
      question="中华民国国父通常指谁？"
      options={['孙中山', '蒋介石', '袁世凯']}
      onAnswer={onAnswer}
    />
  );

  act(() => {
    vi.advanceTimersByTime(3000);
  });

  expect(onAnswer).toHaveBeenCalledWith(null);
  vi.useRealTimers();
});
```

- [ ] **Step 2: 运行测试确认失败**

Run:

```bash
npm run test -- src/components/scenes/QuizScene.test.tsx
```

Expected: FAIL，提示 `QuizScene` 不存在。

- [ ] **Step 3: 实现倒计时 Hook 与答题页**

Create `src/hooks/useCountdown.ts`:

```ts
import { useEffect, useState } from 'react';

export function useCountdown(seconds: number, onExpire: () => void) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    setRemaining(seconds);

    const timer = window.setInterval(() => {
      setRemaining((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          onExpire();
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [seconds, onExpire]);

  return remaining;
}
```

Create `src/components/scenes/QuizScene.tsx`:

```tsx
import { useCallback, useState } from 'react';
import { HandbookFrame } from '../layout/HandbookFrame';
import { useCountdown } from '../../hooks/useCountdown';

interface QuizSceneProps {
  stageLabel: string;
  heading: string;
  subheading: string;
  questionNumber: number;
  totalQuestions: number;
  timeLimitSeconds: number;
  question: string;
  options: string[];
  onAnswer: (answerIndex: number | null) => void;
}

export function QuizScene({
  stageLabel,
  heading,
  subheading,
  questionNumber,
  totalQuestions,
  timeLimitSeconds,
  question,
  options,
  onAnswer
}: QuizSceneProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleExpire = useCallback(() => {
    setSubmitted(true);
    onAnswer(null);
  }, [onAnswer]);

  const remaining = useCountdown(timeLimitSeconds, handleExpire);

  const handleAnswer = (answerIndex: number) => {
    if (submitted) {
      return;
    }

    setSubmitted(true);
    onAnswer(answerIndex);
  };

  return (
    <HandbookFrame stageLabel={stageLabel} heading={heading}>
      <p>{subheading}</p>
      <p>第 {questionNumber} / {totalQuestions} 题</p>
      <p>剩余 {remaining} 秒</p>
      <p>{question}</p>
      {options.map((option, index) => (
        <button key={option} type="button" onClick={() => handleAnswer(index)} disabled={submitted}>
          {option}
        </button>
      ))}
    </HandbookFrame>
  );
}
```

- [ ] **Step 4: 运行测试确认通过**

Run:

```bash
npm run test -- src/components/scenes/QuizScene.test.tsx
```

Expected: PASS。

- [ ] **Step 5: 提交答题交互**

Run:

```bash
git add src/hooks/useCountdown.ts src/components/scenes/QuizScene.tsx src/components/scenes/QuizScene.test.tsx
git commit -m "feat: add timed quiz scene"
```

Expected: 提交成功。

## Task 6: 装配控制器、完整流程与继续游戏

**Files:**
- Create: `src/app/useGameController.ts`
- Create: `src/app/AppFlow.test.tsx`
- Modify: `src/app/App.tsx`
- Modify: `src/components/scenes/SceneRenderer.tsx`

- [ ] **Step 1: 写完整流程测试**

Create `src/app/AppFlow.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { gameDefinition } from '../data/game';
import { startNewGame } from '../lib/gameEngine';

test('starts a new game and reaches the junior intro after finishing the primary stage', async () => {
  const user = userEvent.setup();

  render(<App />);

  await user.click(screen.getByRole('button', { name: '开始新人生' }));
  await user.click(screen.getByRole('button', { name: '开始上课' }));
  await user.click(screen.getByRole('button', { name: '勇' }));
  await user.click(screen.getByRole('button', { name: '继续' }));

  expect(screen.getByRole('heading', { name: '国中报到' })).toBeInTheDocument();
});

test('shows the continue button when a save exists', () => {
  localStorage.setItem('minguo-education-committee-save', JSON.stringify(startNewGame(gameDefinition)));

  render(<App />);

  expect(screen.getByRole('button', { name: '继续上次进度' })).toBeInTheDocument();
});
```

- [ ] **Step 2: 运行测试确认失败**

Run:

```bash
npm run test -- src/app/AppFlow.test.tsx
```

Expected: FAIL，提示 `App` 尚未接入流程控制，点击后无法推进到 `国中报到`。

- [ ] **Step 3: 实现控制器与顶层装配**

Create `src/app/useGameController.ts`:

```ts
import { useMemo, useState } from 'react';
import { gameDefinition } from '../data/game';
import {
  applyChoice,
  continueScene,
  createInitialGameState,
  getCurrentQuestion,
  startNewGame,
  submitQuizAnswer
} from '../lib/gameEngine';
import { clearGameState, loadGameState, saveGameState } from '../lib/storage';

export function useGameController() {
  const [state, setState] = useState(() => loadGameState() ?? createInitialGameState(gameDefinition));

  const scene = useMemo(() => gameDefinition.scenes[state.currentSceneId], [state]);
  const currentQuestion = useMemo(() => getCurrentQuestion(state, gameDefinition), [state]);
  const canContinue = Boolean(loadGameState());

  const update = (nextState: typeof state) => {
    setState(nextState);
    if (nextState.status === 'idle') {
      clearGameState();
    } else {
      saveGameState(nextState);
    }
  };

  return {
    state,
    scene,
    currentQuestion,
    canContinue,
    start: () => update(startNewGame(gameDefinition)),
    resume: () => {
      const saved = loadGameState();
      if (saved) {
        setState(saved);
      }
    },
    continueScene: () => update(continueScene(state, gameDefinition)),
    answer: (answerIndex: number | null) => update(submitQuizAnswer(state, gameDefinition, answerIndex)),
    choose: (optionId: string) => update(applyChoice(state, gameDefinition, optionId))
  };
}
```

Modify `src/components/scenes/SceneRenderer.tsx` to add quiz branch:

```tsx
import { QuizScene } from './QuizScene';
import { getCurrentQuestion, getResultForScene } from '../../lib/gameEngine';

if (scene.type === 'quiz') {
  const question = getCurrentQuestion(state, definition);

  if (!question) {
    return null;
  }

  const answered = state.quizResults[scene.id]?.total ?? 0;

  return (
    <QuizScene
      stageLabel={getStageLabel(definition, scene)}
      heading={scene.heading}
      subheading={scene.subheading}
      questionNumber={answered + 1}
      totalQuestions={scene.questionIds.length}
      timeLimitSeconds={scene.timeLimitSeconds}
      question={question.question}
      options={question.options}
      onAnswer={onAnswer}
    />
  );
}
```

Modify `src/app/App.tsx`:

```tsx
import { gameDefinition } from '../data/game';
import { SceneRenderer } from '../components/scenes/SceneRenderer';
import { useGameController } from './useGameController';

export function App() {
  const controller = useGameController();

  return (
    <div role="application" aria-label="民国教育委员会游戏">
      <SceneRenderer
        scene={controller.scene}
        state={controller.state}
        definition={gameDefinition}
        onStart={controller.start}
        onContinue={controller.scene.type === 'cover' ? controller.resume : controller.continueScene}
        onAnswer={controller.answer}
        onChoice={controller.choose}
        canContinue={controller.canContinue}
      />
    </div>
  );
}
```

- [ ] **Step 4: 运行测试确认通过**

Run:

```bash
npm run test -- src/app/AppFlow.test.tsx
```

Expected: PASS，点击完国小流程后进入 `国中报到`，且有存档时封面显示 `继续上次进度`。

- [ ] **Step 5: 提交流程装配**

Run:

```bash
git add src/app/App.tsx src/app/useGameController.ts src/app/AppFlow.test.tsx src/components/scenes/SceneRenderer.tsx
git commit -m "feat: wire game controller and stage flow"
```

Expected: 提交成功。

## Task 7: 移动端视觉基底、真机清单与总验收

**Files:**
- Create: `src/styles/reset.css`
- Create: `src/styles/theme.css`
- Create: `docs/qa/mobile-smoke-checklist.md`
- Modify: `src/main.tsx`
- Modify: `src/components/layout/HandbookFrame.module.css`
- Modify: `src/components/scenes/CoverScene.tsx`
- Modify: `src/components/scenes/QuizScene.tsx`
- Modify: `src/components/scenes/ChoiceScene.tsx`

- [ ] **Step 1: 写可访问性与应用外壳测试**

Append to `src/app/AppFlow.test.tsx`:

```tsx
test('renders the app as a mobile game application shell', () => {
  render(<App />);

  expect(screen.getByRole('application', { name: '民国教育委员会游戏' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: '教育委员会' })).toBeInTheDocument();
});
```

- [ ] **Step 2: 运行测试确认失败**

Run:

```bash
npm run test -- src/app/AppFlow.test.tsx
```

Expected: FAIL，如果前一任务未加 `role="application"` 或视觉外壳调整破坏封面结构，应在此暴露。

- [ ] **Step 3: 加载全局样式并补齐移动端视觉基底**

Create `src/styles/reset.css`:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body,
#root {
  margin: 0;
  min-height: 100%;
}

button,
input,
textarea {
  font: inherit;
}
```

Create `src/styles/theme.css`:

```css
:root {
  color-scheme: light;
  font-family: 'PingFang SC', 'Noto Serif SC', serif;
  background:
    radial-gradient(circle at top, rgba(255, 248, 224, 0.75), transparent 38%),
    linear-gradient(180deg, #f7edd8 0%, #e2c894 100%);
  color: #3e281f;
  --paper: rgba(255, 249, 238, 0.86);
  --stamp: #8a3025;
  --ink: #3e281f;
  --line: #6d7a53;
}

body {
  background:
    radial-gradient(circle at top, rgba(255, 248, 224, 0.75), transparent 38%),
    linear-gradient(180deg, #f7edd8 0%, #e2c894 100%);
}
```

Modify `src/main.tsx`:

```tsx
import './styles/reset.css';
import './styles/theme.css';
```

Modify `src/components/layout/HandbookFrame.module.css`:

```css
.frame {
  min-height: 100dvh;
  padding: max(18px, env(safe-area-inset-top)) 16px calc(32px + env(safe-area-inset-bottom));
  background: transparent;
  color: var(--ink);
}

.body {
  display: grid;
  gap: 16px;
  padding: 18px;
  border: 1px solid rgba(138, 48, 37, 0.18);
  border-radius: 20px;
  background: var(--paper);
  box-shadow: 0 18px 40px rgba(63, 37, 24, 0.12);
}
```

Modify `src/components/scenes/CoverScene.tsx`:

```tsx
export function CoverScene({ title, subtitle, onStart, onContinue, canContinue }: CoverSceneProps) {
  return (
    <main style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', padding: '24px' }}>
      <section style={{ width: '100%', maxWidth: '420px', padding: '28px', borderRadius: '24px', background: 'var(--paper)' }}>
        <p>民国学籍档案</p>
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <button type="button" onClick={onStart}>开始新人生</button>
        {canContinue ? <button type="button" onClick={onContinue}>继续上次进度</button> : null}
      </section>
    </main>
  );
}
```

Modify `src/components/scenes/QuizScene.tsx`:

```tsx
<p aria-live="polite">剩余 {remaining} 秒</p>
<div style={{ display: 'grid', gap: '12px' }}>
  {options.map((option, index) => (
    <button
      key={option}
      type="button"
      onClick={() => handleAnswer(index)}
      disabled={submitted}
      style={{ minHeight: '52px', borderRadius: '14px' }}
    >
      {option}
    </button>
  ))}
</div>
```

Modify `src/components/scenes/ChoiceScene.tsx`:

```tsx
{options.map((option) => (
  <button
    key={option.id}
    type="button"
    onClick={() => onChoice(option.id)}
    style={{ minHeight: '56px', textAlign: 'left', borderRadius: '14px' }}
  >
    <strong>{option.label}</strong>
    <span style={{ display: 'block' }}>{option.description}</span>
  </button>
))}
```

Create `docs/qa/mobile-smoke-checklist.md`:

```md
# Mobile Smoke Checklist

- 打开首页，确认封面无需横向滚动
- 点击 `开始新人生`，确认进入 `国小入学`
- 完成国小答题，确认进入 `国小成绩单`
- 连续点击至 `国中报到`，确认流程推进正常
- 刷新页面，确认能看到 `继续上次进度`
- 在 390px 宽度下确认答题按钮无换行截断
- 在倒计时归零时确认自动判定并推进
```

- [ ] **Step 4: 运行全量测试与构建**

Run:

```bash
npm run test
npm run build
```

Expected: 所有 Vitest 用例 PASS，Vite 构建成功并生成 `dist/`。

- [ ] **Step 5: 提交视觉基底与 QA 文档**

Run:

```bash
git add src/styles src/main.tsx src/components/layout/HandbookFrame.module.css src/components/scenes/CoverScene.tsx src/components/scenes/QuizScene.tsx src/components/scenes/ChoiceScene.tsx docs/qa/mobile-smoke-checklist.md
git commit -m "feat: polish mobile handbook presentation"
```

Expected: 提交成功。

## Self-Review

- 规格覆盖：
  - `完整主流程` 由 Task 2 数据、Task 3 状态机、Task 6 装配负责
  - `学籍册式 UI` 由 Task 4 外壳与 Task 7 样式负责
  - `答题、事件、结算、分支、结局` 由 Task 4、Task 5、Task 6 共同覆盖
  - `本地存档与继续` 由 Task 3、Task 6 负责
  - `手机竖屏与真机检查` 由 Task 7 负责
- 占位词扫描：
  - 本计划允许“占位题库”和“高仿视觉基底”作为首版策略，但没有 `TODO`、`TBD` 或“实现细节后补”的空步骤
- 类型一致性：
  - `GameDefinition`, `GameState`, `SceneRenderer`, `QuizScene`, `useGameController` 的命名在所有任务中保持一致

## Execution Handoff

Plan complete and saved to `docs/superpowers/plans/2026-05-18-minguo-education-committee-implementation.md`. Two execution options:

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** - Execute tasks in this session using executing-plans, batch execution with checkpoints

**Which approach?**
