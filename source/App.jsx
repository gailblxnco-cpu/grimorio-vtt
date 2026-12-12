import React from 'react';
import { CampaignProvider, useCampaign } from './context/CampaignContext';
import { TAB_ROUTES } from './config/navigation';
import {
  CharacterForgeTab,
  EncountersAndTimelineTab,
  HexCartographyTab,
  RulesCompendiumTab,
  Sidebar,
  ToastNotification,
  WorldBuilderWikiTab
} from './components';

const TAB_COMPONENTS = {
  [TAB_ROUTES.RULES]: RulesCompendiumTab,
  [TAB_ROUTES.FORGE]: CharacterForgeTab,
  [TAB_ROUTES.WORLD]: WorldBuilderWikiTab,
  [TAB_ROUTES.MAP]: HexCartographyTab,
  [TAB_ROUTES.ENCOUNTERS]: EncountersAndTimelineTab
};

function GrimorioShell() {
  const { activeTab } = useCampaign();
  const ActiveTabComponent = TAB_COMPONENTS[activeTab] || RulesCompendiumTab;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#0d0f14] text-[#ece6d8] font-sans selection:bg-[#d4af37]/30 selection:text-[#d4af37]">
      <ToastNotification />
      <Sidebar />
      <main className="flex-1 min-w-0 p-4 md:p-6 lg:p-8 overflow-y-auto">
        <ActiveTabComponent />
      </main>
    </div>
  );
}

/** Componente raíz: Grimorio Arcano & VTT. */
export default function App() {
  return (
    <CampaignProvider>
      <GrimorioShell />
    </CampaignProvider>
  );
}
