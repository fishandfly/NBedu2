import { useState } from 'react';
import { campaignDefinition } from '../data/campaign';
import {
  chooseLane,
  continueScene,
  createInitialGameState,
  getCurrentLevel,
  getCurrentLevelRecord,
  getCurrentQuestion,
  rollDice,
  startNewGame,
  submitQuizAnswer
} from '../lib/gameEngine';
import { useArcadeAudio } from '../hooks/useArcadeAudio';
import { clearGameState, loadGameState, saveGameState } from '../lib/storage';

export function useGameController() {
  const [state, setState] = useState(() => createInitialGameState());
  const [canContinue, setCanContinue] = useState(() => loadGameState() !== null);
  const audio = useArcadeAudio();

  const level = getCurrentLevel(campaignDefinition, state);
  const currentQuestion = getCurrentQuestion(state);
  const levelRecord = getCurrentLevelRecord(state, level.id);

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

  return {
    state,
    level,
    levelRecord,
    currentQuestion,
    canContinue,
    audio,
    start: () => update(startNewGame(campaignDefinition)),
    resume: () => {
      const saved = loadGameState();
      if (!saved) {
        setCanContinue(false);
        return;
      }

      setState(saved);
      setCanContinue(true);
    },
    continueScene: () => update(continueScene(state, campaignDefinition)),
    rollDice: () => update(rollDice(state, campaignDefinition)),
    chooseLane: (lane: 'upper' | 'lower' | 'junction') => update(chooseLane(state, lane, campaignDefinition)),
    answer: (answerIndex: number | null) => update(submitQuizAnswer(state, answerIndex, campaignDefinition))
  };
}
