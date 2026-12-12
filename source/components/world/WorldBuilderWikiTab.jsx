import React, { useMemo, useState } from 'react';
import { Dices } from 'lucide-react';
import { validateWorldEntryRules } from '../../logic';
import { useCampaign } from '../../context/CampaignContext';
import WorldEntriesIndex from './WorldEntriesIndex';
import NpcGeneratorPanel from './NpcGeneratorPanel';
import WorldEntryForm from './WorldEntryForm';
import WorldEntryViewer from './WorldEntryViewer';
import { newId } from '../../lib/ids';
import { confirmAction } from '../../lib/confirm';

const DEFAULT_WORLD_ENTRY = {
  id: '',
  name: '',
  category: 'settlements',
  summary: '',
  settlementType: 'Aldea (hasta 1,000)',
  population: '500',
  government: 'Monarquía',
  defense: 'Milicia local',
  commerce: 'Agricultura y trueque',
  npcRole: '',
  appearance: '',
  mannerism: '',
  ideal: '',
  bond: '',
  flaw: ''
};

export default function WorldBuilderWikiTab() {
  const {
    userRole,
    strictMode,
    campaign,
    selectedWikiEntryName,
    setSelectedWikiEntryName,
    clearSelectedWikiEntry,
    saveWorldEntry,
    deleteWorldEntry
  } = useCampaign();

  const isDM = userRole === 'dm';
  const entries = campaign?.worldEntries || [];
  const [filterCat, setFilterCat] = useState('ALL');
  const [selectedId, setSelectedId] = useState(entries[0]?.id || null);
  const [isCreating, setIsCreating] = useState(false);
  const [showNpcGen, setShowNpcGen] = useState(false);
  const [entryDraft, setEntryDraft] = useState({ ...DEFAULT_WORLD_ENTRY });

  const filteredEntries = useMemo(() => {
    if (filterCat === 'ALL') return entries;
    return entries.filter((e) => e.category === filterCat);
  }, [entries, filterCat]);

  const resolvedSelectedId = useMemo(() => {
    if (selectedWikiEntryName) {
      const found = entries.find(
        (e) => (e.name || '').toLowerCase() === selectedWikiEntryName.toLowerCase()
      );
      if (found) return found.id;
    }
    return selectedId || entries[0]?.id || null;
  }, [selectedWikiEntryName, entries, selectedId]);

  const activeEntry = entries.find((e) => e.id === resolvedSelectedId) || entries[0] || null;
  const worldValidation = useMemo(() => validateWorldEntryRules(entryDraft), [entryDraft]);

  const hasValidName = Boolean(entryDraft.name && entryDraft.name.trim().length > 0);
  const canSave = hasValidName && (!strictMode || worldValidation.isValid);

  const handleStartNew = () => {
    if (!isDM) return;
    clearSelectedWikiEntry();
    setEntryDraft({ ...DEFAULT_WORLD_ENTRY, id: newId('w') });
    setIsCreating(true);
    setShowNpcGen(false);
  };

  const handleEditExisting = (entry) => {
    if (!isDM) return;
    clearSelectedWikiEntry();
    setEntryDraft({ ...DEFAULT_WORLD_ENTRY, ...entry });
    setIsCreating(true);
    setShowNpcGen(false);
  };

  const handleSaveEntry = () => {
    if (!canSave) return;
    const cleaned = {
      ...entryDraft,
      name: entryDraft.name.trim(),
      id: entryDraft.id || newId('w')
    };
    saveWorldEntry(cleaned);
    setSelectedId(cleaned.id);
    setIsCreating(false);
  };

  const handleDeleteEntry = (id) => {
    if (!isDM) return;
    const target = entries.find((e) => e.id === id);
    if (!confirmAction(`¿Eliminar la entrada "${target?.name || ''}"? No se puede deshacer.`)) return;
    deleteWorldEntry(id);
    if (resolvedSelectedId === id) {
      const remaining = entries.filter((e) => e.id !== id);
      setSelectedId(remaining[0]?.id || null);
      clearSelectedWikiEntry();
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#2a3142]">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#d4af37]">
            Constructor de Mundo y Wiki Interconectada
          </h2>
          <p className="text-sm text-[#9ca3af] mt-1">
            Usa <code className="text-[#d4af37]">[[Nombre de Entrada]]</code> en tus descripciones para crear enlaces cruzados y backlinks automáticos.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {isDM && (
            <button
              type="button"
              onClick={() => {
                setShowNpcGen(!showNpcGen);
                setIsCreating(false);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#151922] border border-[#d4af37]/40 text-[#d4af37] text-xs font-semibold hover:bg-[#1e2433]"
            >
              <Dices className="w-4 h-4" /> Generador PNJ
            </button>
          )}
          {[
            { id: 'ALL', label: 'Todo' },
            { id: 'settlements', label: 'Asentamientos' },
            { id: 'factions', label: 'Facciones' },
            { id: 'deities', label: 'Deidades y Planos' },
            { id: 'npcs', label: 'PNJs / Villanos' }
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilterCat(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                filterCat === cat.id
                  ? 'bg-[#d4af37] text-[#0d0f14]'
                  : 'bg-[#151922] text-[#9ca3af] hover:text-[#ece6d8]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </header>

      {isDM && showNpcGen && (
        <NpcGeneratorPanel
          onSaveNpc={(npc) => {
            saveWorldEntry(npc);
            setSelectedId(npc.id);
            setShowNpcGen(false);
          }}
          onClose={() => setShowNpcGen(false)}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <WorldEntriesIndex
          entries={filteredEntries}
          activeEntryId={resolvedSelectedId}
          isDM={isDM}
          onCreateNew={handleStartNew}
          onSelectEntryName={(name) => {
            setSelectedWikiEntryName(name);
            setIsCreating(false);
          }}
        />

        <div className="lg:col-span-8">
          {isDM && isCreating ? (
            <WorldEntryForm
              draft={entryDraft}
              setDraft={setEntryDraft}
              validation={worldValidation}
              entryDraft={entryDraft}
              setEntryDraft={setEntryDraft}
              worldValidation={worldValidation}
              canSave={canSave}
              onSave={handleSaveEntry}
              onCancel={() => setIsCreating(false)}
            />
          ) : activeEntry ? (
            <WorldEntryViewer
              activeEntry={activeEntry}
              allEntries={entries}
              isDM={isDM}
              onEdit={handleEditExisting}
              onDelete={handleDeleteEntry}
              onSelectWikiLink={(name) => {
                setSelectedWikiEntryName(name);
                setIsCreating(false);
              }}
            />
          ) : (
            <div className="p-6 rounded-xl bg-[#151922] border border-[#2a3142] text-xs text-[#9ca3af]">
              Selecciona o crea una entrada en el índice de la izquierda.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}