import React from 'react';
import { Plus } from 'lucide-react';

const CATEGORY_LABELS = {
  settlements: 'Asentamiento',
  factions: 'Facción',
  deities: 'Deidad / Plano',
  npcs: 'PNJ / Enclave'
};

export default function WorldEntriesIndex({
  entries,
  activeEntryId,
  onSelectEntryName,
  onCreateNew,
  isDM = true
}) {
  return (
    <div className="lg:col-span-4 space-y-3">
      {isDM && (
        <button
          type="button"
          onClick={onCreateNew}
          className="w-full py-2.5 px-4 rounded-xl bg-[#d4af37] text-[#0d0f14] font-bold text-xs flex items-center justify-center gap-2 hover:bg-[#e5c158] transition-colors"
        >
          <Plus className="w-4 h-4" /> Nueva Entrada del Mundo
        </button>
      )}

      <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
        {entries.map((entry) => {
          const isSelected = activeEntryId === entry.id;
          return (
            <div
              key={entry.id}
              onClick={() => onSelectEntryName(entry.name)}
              className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                isSelected
                  ? 'bg-[#d4af37]/15 border-[#d4af37]'
                  : 'bg-[#151922] border-[#2a3142] hover:border-[#d4af37]/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <h4 className="font-bold text-sm text-[#ece6d8] truncate">
                  {entry.name || 'Entrada sin nombre'}
                </h4>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#0d0f14] text-[#d4af37] shrink-0">
                  {CATEGORY_LABELS[entry.category] || entry.category}
                </span>
              </div>
              <p className="text-xs text-[#9ca3af] line-clamp-2">{entry.summary}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}