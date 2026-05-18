import { SceneRenderer } from '../components/scenes/SceneRenderer';
import { gameDefinition } from '../data/game';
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
