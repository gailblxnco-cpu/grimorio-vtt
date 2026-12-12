import React from 'react';
import { Edit3, Trash2 } from 'lucide-react';
import { CLASSES_DATA, SPECIES_DATA } from '../../data';
import { validateCharacterRules } from '../../logic';

export default function CharacterList({ characters, edition, selectedId, onLoadCharacter, onDeleteCharacter }) {
  if (characters.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {characters.map((c) => {
        const sp = SPECIES_DATA.find((s) => s.id === c.speciesId)?.name;
        const c1 = CLASSES_DATA.find((cl) => cl.id === c.primaryClassId)?.name;
        const c2 = c.secondaryClassId ? CLASSES_DATA.find((cl) => cl.id === c.secondaryClassId)?.name : null;
        const check = validateCharacterRules(c, edition);

        return (
          <div
            key={c.id}
            className={`p-3.5 rounded-xl bg-[#151922] border transition-all flex items-center justify-between ${
              selectedId === c.id ? 'border-[#d4af37]' : 'border-[#2a3142]'
            }`}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-[#ece6d8] truncate">{c.name}</span>
                {!check.isValid && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                    Homebrew
                  </span>
                )}
              </div>
              <div className="text-xs text-[#9ca3af] truncate">
                {sp} • {c1} {c.primaryLevel}
                {c2 && c.secondaryLevel > 0 ? ` / ${c2} ${c.secondaryLevel}` : ''}
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => onLoadCharacter(c)}
                className="p-2 rounded-lg bg-[#1e2433] hover:bg-[#2a3347] text-[#d4af37]"
                title="Editar Personaje"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDeleteCharacter(c.id)}
                className="p-2 rounded-lg bg-[#1e2433] hover:bg-[#ef4444]/20 text-[#ef4444]"
                title="Eliminar Personaje"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
