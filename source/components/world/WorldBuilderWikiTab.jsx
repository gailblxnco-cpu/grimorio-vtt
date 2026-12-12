import React, { useMemo, useState } from 'react';
import { EMPTY_WORLD_ENTRY } from '../../data';
import { validateWorldEntryRules } from '../../logic';
import { useCampaign } from '../../context/CampaignContext';
import WorldEntriesIndex from './WorldEntriesIndex';
import WorldEntryViewer from './WorldEntryViewer';
import WorldEntryForm from './WorldEntryForm';

const CATEGORY_TABS = [
  { id: 'all', label: 'Todo' },
  { id: 'settlements', label: 'Asentamientos' },
  { id: 'factions', label: 'Facciones' },
  { id: 'deities', label: 'Deidades y Planos' },
  { id: 'npcs', label: 'PNJs / Villanos' }
];

/** Pestaña 3: Constructor de Mundo y Wiki Interconectada ([[Enlaces]] + Backlinks + Validación DMG). */
export default function WorldBuilderWikiTab() {
  const {
    strictMode,
    campaign,
    selectedWikiEntryName,
    setSelectedWikiEntryName,
    clearSelectedWikiEntry,
    saveWorldEntry,
    deleteWorldEntry
  } = useCampaign();

  const entries = campaign.worldEntries;
  const [categoryTab, setCategoryTab] = useState('all');
  const [draft, setDraft] = useState({ ...EMPTY_WORLD_ENTRY, id: `w-${Date.now()}` });
  const [isEditing, setIsEditing] = useState(false);

  const activeEntry = useMemo(() => {
    if (!selectedWikiEntryName) return null;
    return entries.find((e) => e.name.toLowerCase() === selectedWikiEntryName.toLowerCase()) || null;
  }, [entries, selectedWikiEntryName]);

  const backlinks = useMemo(() => {
    if (!activeEntry) return [];
    const targetPattern = `[[${activeEntry.name.toLowerCase()}]]`;
    return entries.filter(
      (e) =>
        e.id !== activeEntry.id &&
        (e.summary?.toLowerCase().includes(targetPattern) ||
          e.renownNotes?.toLowerCase().includes(targetPattern))
    );
  }, [activeEntry, entries]);

  const validation = useMemo(() => validateWorldEntryRules(draft), [draft]);
  const canSave = !strictMode || validation.isValid;

  const handleLinkClick = (linkedName, exists) => {
    if (exists) {
      setSelectedWikiEntryName(linkedName);
    } else {
      clearSelectedWikiEntry();
      setDraft({ ...EMPTY_WORLD_ENTRY, id: `w-${Date.now()}`, name: linkedName });
      setIsEditing(false);
    }
  };

  const handleSave = () => {
    if (!canSave) return;
    saveWorldEntry(draft);
    if (!isEditing) {
      setDraft({ ...EMPTY_WORLD_ENTRY, id: `w-${Date.now()}`, category: draft.category });
    }
  };

  const handleCreateNew = () => {
    clearSelectedWikiEntry();
    setDraft({ ...EMPTY_WORLD_ENTRY, id: `w-${Date.now()}` });
    setIsEditing(false);
  };

  const handleEditEntry = (entry) => {
    setDraft({ ...entry });
    setIsEditing(true);
    clearSelectedWikiEntry();
  };

  const handleDeleteEntry = (id) => {
    deleteWorldEntry(id);
    clearSelectedWikiEntry();
  };

  const filteredEntries = entries.filter((e) => categoryTab === 'all' || e.category === categoryTab);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#2a3142]">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#d4af37]">
            Constructor de Mundo y Wiki Interconectada
          </h2>
          <p className="text-sm text-[#9ca3af] mt-1">
            Usa <code className="text-[#d4af37]">[[Nombre de Entrada]]</code> en tus descripciones para crear enlaces cruzados y backlinks automáticos.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setCategoryTab(tab.id);
                clearSelectedWikiEntry();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                categoryTab === tab.id
                  ? 'bg-[#d4af37] text-[#0d0f14]'
                  : 'bg-[#151922] text-[#9ca3af] hover:text-[#ece6d8] border border-[#2a3142]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <WorldEntriesIndex
          entries={filteredEntries}
          activeEntryId={activeEntry?.id}
          onSelectEntryName={setSelectedWikiEntryName}
          onCreateNew={handleCreateNew}
        />

        <div className="lg:col-span-8">
          {activeEntry ? (
            <WorldEntryViewer
              activeEntry={activeEntry}
              entries={entries}
              backlinks={backlinks}
              onClearSelectedName={clearSelectedWikiEntry}
              onSelectEntryName={setSelectedWikiEntryName}
              onEdit={handleEditEntry}
              onDelete={handleDeleteEntry}
              onLinkClick={handleLinkClick}
            />
          ) : (
            <WorldEntryForm
              draft={draft}
              setDraft={setDraft}
              isEditing={isEditing}
              validation={validation}
              canSave={canSave}
              onSave={handleSave}
            />
          )}
        </div>
      </div>
    </div>
  );
}
