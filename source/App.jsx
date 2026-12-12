import React from 'react';
import { CampaignProvider, useCampaign } from './context/CampaignContext';
import { TAB_ROUTES } from './config/navigation';
import TopNavbar from './components/layout/TopNavbar';
import RulesCompendiumTab from './components/rules/RulesCompendiumTab';
import CharacterForgeTab from './components/forge/CharacterForgeTab';
import WorldBuilderWikiTab from './components/world/WorldBuilderWikiTab';
import HexCartographyTab from './components/map/HexCartographyTab';
import EncountersAndTimelineTab from './components/encounters/EncountersAndTimelineTab';
import CampaignHubView from './components/lobby/CampaignHubView';

function GrimorioShell() {
  const { currentUser, activeCampaignId, activeTab, toast } = useCampaign();

  return (
    <>
      {!currentUser || !activeCampaignId ? (
        <CampaignHubView />
      ) : (
        <div className="min-h-screen bg-[#1c1713] text-[#faf6ee] flex flex-col">
          <TopNavbar />

          <main className="flex-1 p-4 md:p-8 overflow-y-auto">
            {activeTab === TAB_ROUTES.RULES && <RulesCompendiumTab />}
            {activeTab === TAB_ROUTES.CHARACTERS && <CharacterForgeTab />}
            {activeTab === TAB_ROUTES.WORLD && <WorldBuilderWikiTab />}
            {activeTab === TAB_ROUTES.MAP && <HexCartographyTab />}
            {activeTab === TAB_ROUTES.ENCOUNTERS && <EncountersAndTimelineTab />}
          </main>
        </div>
      )}

      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl border text-xs font-semibold shadow-2xl ${
            toast.type === 'error'
              ? 'bg-[#2a1715] border-[#f28b82] text-[#f28b82]'
              : 'bg-[#1b2922] border-[#7cd4a6] text-[#7cd4a6]'
          }`}
        >
          {toast.msg}
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <CampaignProvider>
      <GrimorioShell />
    </CampaignProvider>
  );
}