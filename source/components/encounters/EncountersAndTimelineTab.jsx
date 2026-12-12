import React from 'react';
import { useCampaign } from '../../context/CampaignContext';
import EncounterBuilderSection from './EncounterBuilderSection';
import TimelineSection from './TimelineSection';

/** Pestaña 5: Diseñador de Encuentros (DMG Cap. 3) y Línea de Tiempo Harptos. */
export default function EncountersAndTimelineTab() {
  const { strictMode, campaign, updateCalendar } = useCampaign();

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <EncounterBuilderSection strictMode={strictMode} characters={campaign.characters} />
      <TimelineSection calendar={campaign.calendar} onUpdateCalendar={updateCalendar} />
    </div>
  );
}
