import React, { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { BACKGROUNDS_2024, EMPTY_CHARACTER, PROFICIENCY_BONUS } from '../../data';
import { calculatePointBuySpent, validateCharacterRules } from '../../logic';
import { useCampaign } from '../../context/CampaignContext';
import CharacterList from './CharacterList';
import CharacterForm from './CharacterForm';
import CharacterAuditPanel from './CharacterAuditPanel';

/** Pestaña 2: Forja de Personajes con auditoría en vivo y bloqueo por infracción de reglas. */
export default function CharacterForgeTab() {
  const { edition, strictMode, campaign, saveCharacter, deleteCharacter } = useCampaign();
  const [draft, setDraft] = useState({ ...EMPTY_CHARACTER, id: `char-${Date.now()}` });
  const [isEditingExisting, setIsEditingExisting] = useState(false);

  const validation = useMemo(() => validateCharacterRules(draft, edition), [draft, edition]);
  const pbInfo = useMemo(() => calculatePointBuySpent(draft.baseStats), [draft.baseStats]);
  const totalLevel =
    Number(draft.primaryLevel || 1) + (draft.secondaryClassId ? Number(draft.secondaryLevel || 0) : 0);
  const profBonus = PROFICIENCY_BONUS[Math.min(20, Math.max(1, totalLevel))];
  const selectedBg = BACKGROUNDS_2024.find((b) => b.id === draft.backgroundId);

  const handleLoadCharacter = (char) => {
    setDraft({ ...char });
    setIsEditingExisting(true);
  };

  const handleNewCharacter = () => {
    setDraft({ ...EMPTY_CHARACTER, id: `char-${Date.now()}` });
    setIsEditingExisting(false);
  };

  const canSave = !strictMode || validation.isValid;

  const handleSave = () => {
    if (!canSave) return;
    saveCharacter({
      ...draft,
      level: totalLevel,
      isHomebrewFlagged: !validation.isValid
    });
    if (!isEditingExisting) {
      handleNewCharacter();
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#2a3142]">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#d4af37]">
            Forja de Personajes ({edition === '2024' ? 'D&D 2024' : 'D&D 2014'})
          </h2>
          <p className="text-sm text-[#9ca3af] mt-1">
            Auditoría automática de Compra de Puntos, Arreglo Estándar, Trasfondos, Multiclase y Conjuros.
          </p>
        </div>
        <button
          onClick={handleNewCharacter}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#d4af37] text-[#0d0f14] font-bold text-xs hover:bg-[#e5c158] transition-colors self-start"
        >
          <Plus className="w-4 h-4" /> Nuevo Personaje
        </button>
      </header>

      <CharacterList
        characters={campaign.characters}
        edition={edition}
        selectedId={draft.id}
        onLoadCharacter={handleLoadCharacter}
        onDeleteCharacter={deleteCharacter}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <CharacterForm
          draft={draft}
          setDraft={setDraft}
          edition={edition}
          validation={validation}
          pbInfo={pbInfo}
          totalLevel={totalLevel}
          profBonus={profBonus}
          selectedBg={selectedBg}
        />

        <CharacterAuditPanel
          edition={edition}
          validation={validation}
          canSave={canSave}
          isEditingExisting={isEditingExisting}
          onSave={handleSave}
        />
      </div>
    </div>
  );
}
