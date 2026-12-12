import React from 'react';
import { ShieldAlert, ShieldCheck, Trash2, UserCheck } from 'lucide-react';
import { BACKGROUNDS_2024, CLASSES_DATA, SPECIES_DATA } from '../../data';

export default function CharacterList({
  characters,
  selectedId,
  onLoadCharacter,
  onDeleteCharacter
}) {
  if (!characters || characters.length === 0) return null;

  return (
    <div className="bg-[#151922] border border-[#2a3142] rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">
          Héroes Guardados en la Campaña ({characters.length})
        </h3>
        <span className="text-[11px] text-[#9ca3af]">Haz clic para editar o auditar</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {characters.map((char) => {
          const sp = SPECIES_DATA.find((s) => s.id === char.speciesId);
          const c1 = CLASSES_DATA.find((c) => c.id === char.primaryClassId);
          const c2 = CLASSES_DATA.find((c) => c.id === char.secondaryClassId);
          const bg = BACKGROUNDS_2024.find((b) => b.id === char.backgroundId);
          const isSelected = char.id === selectedId;

          const classLabel = c2
            ? `${c1?.name || char.primaryClassId} ${char.primaryLevel} / ${c2.name} ${char.secondaryLevel}`
            : `${c1?.name || char.primaryClassId} Nv. ${char.primaryLevel || char.level || 1}`;

          return (
            <div
              key={char.id}
              onClick={() => onLoadCharacter(char)}
              className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start justify-between gap-2 ${
                isSelected
                  ? 'bg-[#d4af37]/15 border-[#d4af37]'
                  : 'bg-[#0d0f14] border-[#2a3142] hover:border-[#d4af37]/50'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                  <span className="font-bold text-sm text-[#ece6d8] truncate">
                    {char.name || 'Sin nombre'}
                  </span>
                </div>
                <div className="text-xs text-[#9ca3af] mt-0.5 truncate">
                  {sp?.name || char.speciesId} • {classLabel}
                </div>
                <div className="text-[11px] text-[#d4af37] mt-1 truncate">
                  {bg?.name || 'Trasfondo 2024'}
                </div>
              </div>

              <div className="flex flex-col items-end gap-2 shrink-0">
                {char.isHomebrewFlagged ? (
                  <span title="Contiene reglas Homebrew" className="text-[#ef4444]">
                    <ShieldAlert className="w-4 h-4" />
                  </span>
                ) : (
                  <span title="Válido bajo PHB 2024" className="text-[#10b981]">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteCharacter(char.id);
                  }}
                  className="p-1 rounded text-[#9ca3af] hover:text-[#ef4444] transition-colors"
                  title="Eliminar personaje"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}