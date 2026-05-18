import type { GameDefinition, Scene } from '../../domain/types';
import { getResultForScene, type GameState } from '../../lib/gameEngine';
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
    return (
      <EndingScene
        heading={scene.heading}
        body={scene.body}
        ctaLabel={scene.ctaLabel}
        onContinue={onContinue}
      />
    );
  }

  return null;
}
