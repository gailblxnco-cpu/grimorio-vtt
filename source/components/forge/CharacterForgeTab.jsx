import React, { useMemo, useState } from 'react';
import { Eye, Plus, Sliders } from 'lucide-react';
import { BACKGROUNDS_2024, EMPTY_CHARACTER, PROFICIENCY_BONUS } from '../../data';
import { calculatePointBuySpent, validateCharacterRules } from '../../logic';
import { useCampaign } from '../../context/CampaignContext';
import CharacterList from './CharacterList';
import CharacterForm from './CharacterForm';
import CharacterAuditPanel from './CharacterAuditPanel';
import CharacterSheetView from './CharacterSheetView';
import { newId } from '../../lib/ids';
import { confirmAction } from '../../lib/confirm';

/** Pestaña: Forja de Personajes con Hoja Interactiva estilo D&D Beyond + Auditoría PHB 2024. */
export default function CharacterForgeTab() {
  const { edition, strictMode, campaign, saveCharacter, deleteCharacter } = useCampaign();
  const [draft, setDraft] = useState(() =>
    campaign.characters.length > 0
      ? { ...EMPTY_CHARACTER, ...campaign.characters[0] }
      : { ...EMPTY_CHARACTER, id: newId('char') }
  );
  const [isEditingExisting, setIsEditingExisting] = useState(campaign.characters.length > 0);
  const [viewMode, setViewMode] = useState(campaign.characters.length > 0 ? 'sheet' : 'edit'); // 'sheet' | 'edit'

  const validation = useMemo(() => validateCharacterRules(draft), [draft]);
  const pbInfo = useMemo(() => calculatePointBuySpent(draft.baseStats), [draft.baseStats]);
  const totalLevel =
    Number(draft.primaryLevel || 1) + (draft.secondaryClassId ? Number(draft.secondaryLevel || 0) : 0);
  const profBonus = PROFICIENCY_BONUS[Math.min(20, Math.max(1, totalLevel))];
  const selectedBg = BACKGROUNDS_2024.find((b) => b.id === draft.backgroundId);

  const handleLoadCharacter = (char) => {
    setDraft({ ...EMPTY_CHARACTER, ...char });
    setIsEditingExisting(true);
    setViewMode('sheet');
  };

  const handleNewCharacter = () => {
    setDraft({ ...EMPTY_CHARACTER, id: newId('char') });
    setIsEditingExisting(false);
    setViewMode('edit');
  };

  const canSave = !strictMode || validation.isValid;

  const handleSave = () => {
    if (!canSave) return;
    const saved = {
      ...draft,
      level: totalLevel,
      isHomebrewFlagged: !validation.isValid
    };
    saveCharacter(saved);
    setIsEditingExisting(true);
    setViewMode('sheet');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#42372e]">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#faf6ee]">
            Forja y Hoja de Personajes (D&amp;D 2024)
          </h2>
          <p className="text-sm text-[#c4b8a8] mt-1">
            Hoja jugable interactiva con tiradas d20 y auditoría oficial del Manual del Jugador 2024.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center p-0.5 rounded-full bg-[#26201b] border border-[#42372e]">
            <button
              type="button"
              onClick={() => setViewMode('sheet')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'sheet'
                  ? 'bg-[#e8c688] text-[#14100d]'
                  : 'text-[#c4b8a8] hover:text-[#faf6ee]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" /> Hoja Jugable
            </button>
            <button
              type="button"
              onClick={() => setViewMode('edit')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'edit'
                  ? 'bg-[#e8c688] text-[#14100d]'
                  : 'text-[#c4b8a8] hover:text-[#faf6ee]'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" /> Editor / Reglas
            </button>
          </div>

          <button
            type="button"
            onClick={handleNewCharacter}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#e8c688] text-[#14100d] font-bold text-xs hover:bg-[#f0d39c] transition-colors"
          >
            <Plus className="w-4 h-4" /> Nuevo Personaje
          </button>
        </div>
      </header>

      <CharacterList
        characters={campaign.characters}
        edition={edition}
        selectedId={draft.id}
        onLoadCharacter={handleLoadCharacter}
        onDeleteCharacter={(id) => {
          const target = campaign.characters.find((c) => c.id === id);
          if (confirmAction(`¿Eliminar a "${target?.name || 'este personaje'}"? No se puede deshacer.`)) {
            deleteCharacter(id);
          }
        }}
      />

      {viewMode === 'sheet' ? (
        <CharacterSheetView
          draft={draft}
          setDraft={(updated) => {
            setDraft(updated);
            if (isEditingExisting) {
              saveCharacter({ ...updated, level: totalLevel });
            }
          }}
          validation={validation}
          onSwitchToEdit={() => setViewMode('edit')}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <CharacterForm
          draft={draft}
          setDraft={setDraft}
          validation={validation}
          pbInfo={pbInfo}
          totalLevel={totalLevel}
          profBonus={profBonus}
          selectedBg={selectedBg}
          onSave={handleSave}
          canSave={canSave}
        />

          <CharacterAuditPanel
            edition={edition}
            validation={validation}
            canSave={canSave}
            isEditingExisting={isEditingExisting}
            onSave={handleSave}
          />
        </div>
      )}
    </div>
  );
}