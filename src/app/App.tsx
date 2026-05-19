import { CampaignGame } from '../components/CampaignGame';
import { useGameController } from './useGameController';

export function App() {
  const controller = useGameController();

  return (
    <div role="application" aria-label="民国教育委员会游戏">
      <CampaignGame controller={controller} />
    </div>
  );
}
