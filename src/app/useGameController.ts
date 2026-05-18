import { useState } from 'react';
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
  const [state, setState] = useState(() => createInitialGameState(gameDefinition));
  const [canContinue, setCanContinue] = useState(() => loadGameState() !== null);

  const scene =
    gameDefinition.scenes[state.currentSceneId] ?? gameDefinition.scenes[gameDefinition.initialSceneId];
  const currentQuestion =
    scene.type === 'quiz' && scene.id === state.currentSceneId
      ? getCurrentQuestion(state, gameDefinition)
      : null;

  const update = (nextState: typeof state) => {
    setState(nextState);

    if (nextState.status === 'idle') {
      clearGameState();
      setCanContinue(false);
      return;
    }

    saveGameState(nextState);
    setCanContinue(true);
  };

  const resume = () => {
    const saved = loadGameState();
    if (!saved) {
      setCanContinue(false);
      return;
    }

    setState(saved);
    setCanContinue(true);
  };

  return {
    state,
    scene,
    currentQuestion,
    canContinue,
    start: () => update(startNewGame(gameDefinition)),
    resume,
    continueScene: () => update(continueScene(state, gameDefinition)),
    answer: (answerIndex: number | null) => update(submitQuizAnswer(state, gameDefinition, answerIndex)),
    choose: (optionId: string) => update(applyChoice(state, gameDefinition, optionId))
  };
}
