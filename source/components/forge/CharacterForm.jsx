import React from 'react';
import {
  ABILITY_KEYS,
  BACKGROUNDS_2014,
  CLASSES_DATA,
  SPECIES_DATA,
  SPELLS_CATALOG
} from '../../data';
import { formatMod, getAbilityModifier } from '../../logic';

const HALF_ELF_ELIGIBLE_STATS = ['FUE', 'DES', 'CON', 'INT', 'SAB'];

export default function CharacterForm({
  draft,
  setDraft,
  validation,
  pbInfo,
  totalLevel,
  profBonus,
  selectedBg
}) {
  const selectedSpecies = SPECIES_DATA.find((s) => s.id === draft.speciesId);

  const handleBaseStatChange = (statKey, newVal) => {
    const val = Number(newVal);
    setDraft({
      ...draft,
      baseStats: { ...draft.baseStats, [statKey]: val }
    });
  };

  const handleSpeciesChange = (newSpeciesId) => {
    const sp = SPECIES_DATA.find((s) => s.id === newSpeciesId);
    const defaultSubraceId = sp?.subraces?.[0]?.id || '';
    setDraft({
      ...draft,
      speciesId: newSpeciesId,
      subraceId: defaultSubraceId
    });
  };

  const handleHalfElfBonusChange = (index, statKey) => {
    const current = Array.isArray(draft.halfElfBonuses) ? [...draft.halfElfBonuses] : ['DES', 'CON'];
    current[index] = statKey;
    setDraft({
      ...draft,
      halfElfBonuses: current
    });
  };

  const toggleSpell = (spellName) => {
    const currentSpells = draft.spells || [];
    const exists = currentSpells.includes(spellName);
    const updated = exists ? currentSpells.filter((s) => s !== spellName) : [...currentSpells, spellName];
    setDraft({ ...draft, spells: updated });
  };

  return (
    <div className="lg:col-span-2 space-y-5 bg-[#151922] border border-[#2a3142] rounded-xl p-5">
      {/* Identidad Básica y Raza */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#9ca3af] mb-1">Nombre del Personaje *</label>
          <input
            type="text"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            placeholder="Ej. Kaelen Sombraplata"
            className="w-full px-3 py-2 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-sm text-[#ece6d8] focus:outline-none focus:border-[#d4af37]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#9ca3af] mb-1">Raza Oficial (PHB 2014)</label>
          <select
            value={draft.speciesId}
            onChange={(e) => handleSpeciesChange(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-sm text-[#ece6d8] focus:outline-none focus:border-[#d4af37]"
          >
            {SPECIES_DATA.map((sp) => (
              <option key={sp.id} value={sp.id}>
                {sp.name} ({sp.bonusLabel})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Selector de Subraza (si aplica) o bonos de Semielfo */}
      {selectedSpecies?.subraces && selectedSpecies.subraces.length > 0 && (
        <div className="p-3 rounded-lg bg-[#0d0f14] border border-[#2a3142] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex-1">
            <label className="block text-[11px] font-semibold text-[#d4af37] mb-1">
              Subraza de {selectedSpecies.name}
            </label>
            <select
              value={draft.subraceId || selectedSpecies.subraces[0].id}
              onChange={(e) => setDraft({ ...draft, subraceId: e.target.value })}
              className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs text-[#ece6d8]"
            >
              {selectedSpecies.subraces.map((sr) => (
                <option key={sr.id} value={sr.id}>
                  {sr.name} ({sr.bonusLabel})
                </option>
              ))}
            </select>
          </div>
          <div className="text-[11px] text-[#9ca3af] sm:max-w-xs">
            {(
              selectedSpecies.subraces.find((sr) => sr.id === draft.subraceId) ||
              selectedSpecies.subraces[0]
            ).traits.join(' • ')}
          </div>
        </div>
      )}

      {draft.speciesId === 'semielfo' && (
        <div className="p-3 rounded-lg bg-[#0d0f14] border border-[#2a3142] space-y-2">
          <div className="text-xs font-semibold text-[#d4af37]">
            Mejora de Característica de Semielfo (+2 CAR fijo +1 a dos distintas):
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[0, 1].map((idx) => (
              <div key={idx}>
                <label className="block text-[10px] text-[#9ca3af] mb-1">Elección #{idx + 1} (+1)</label>
                <select
                  value={draft.halfElfBonuses?.[idx] || (idx === 0 ? 'DES' : 'CON')}
                  onChange={(e) => handleHalfElfBonusChange(idx, e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs text-[#ece6d8]"
                >
                  {HALF_ELF_ELIGIBLE_STATS.map((st) => (
                    <option key={st} value={st}>
                      {st} (+1)
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Clase Principal y Multiclase */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 p-3.5 rounded-lg bg-[#0d0f14] border border-[#2a3142]">
        <div className="sm:col-span-2">
          <label className="block text-[11px] font-semibold text-[#9ca3af] mb-1">Clase Principal</label>
          <select
            value={draft.primaryClassId}
            onChange={(e) => setDraft({ ...draft, primaryClassId: e.target.value })}
            className="w-full px-2.5 py-2 rounded bg-[#151922] border border-[#2a3142] text-xs text-[#ece6d8]"
          >
            {CLASSES_DATA.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} (DG {c.hitDie})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-[#9ca3af] mb-1">Nivel Clase 1</label>
          <input
            type="number"
            min={1}
            max={20}
            value={draft.primaryLevel}
            onChange={(e) => {
              const lvl = Math.max(1, Math.min(20, Number(e.target.value)));
              setDraft({
                ...draft,
                primaryLevel: lvl,
                secondaryLevel: draft.secondaryClassId
                  ? Math.min(Number(draft.secondaryLevel || 1), Math.max(1, 20 - lvl))
                  : draft.secondaryLevel
              });
            }}
            className="w-full px-2.5 py-2 rounded bg-[#151922] border border-[#2a3142] text-xs text-[#ece6d8]"
          />
        </div>
        <div className="flex flex-col justify-center items-center bg-[#151922] rounded border border-[#2a3142] p-2">
          <span className="text-[10px] text-[#9ca3af]">Nivel Total / Comp.</span>
          <span className="text-sm font-bold text-[#d4af37]">
            Nv. {totalLevel} ({formatMod(profBonus)})
          </span>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-[11px] font-semibold text-[#9ca3af] mb-1">
            Multiclase (Opcional — Req. &ge; 13)
          </label>
          <select
            value={draft.secondaryClassId}
            onChange={(e) =>
              setDraft({
                ...draft,
                secondaryClassId: e.target.value,
                secondaryLevel: e.target.value ? Math.max(1, draft.secondaryLevel) : 0
              })
            }
            className="w-full px-2.5 py-2 rounded bg-[#151922] border border-[#2a3142] text-xs text-[#ece6d8]"
          >
            <option value="">-- Sin Multiclase --</option>
            {CLASSES_DATA.filter((c) => c.id !== draft.primaryClassId).map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} (Req: {c.multiclassReq.stats.join(c.multiclassReq.type === 'OR' ? '/' : '+')} &ge; 13)
              </option>
            ))}
          </select>
        </div>
        {draft.secondaryClassId && (
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-semibold text-[#9ca3af] mb-1">Nivel Clase 2</label>
            <input
              type="number"
              min={1}
              max={Math.max(1, 20 - Number(draft.primaryLevel || 1))}
              value={draft.secondaryLevel}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  secondaryLevel: Math.max(1, Math.min(Math.max(1, 20 - Number(draft.primaryLevel || 1)), Number(e.target.value)))
                })
              }
              className="w-full px-2.5 py-2 rounded bg-[#151922] border border-[#2a3142] text-xs text-[#ece6d8]"
            />
          </div>
        )}
      </div>

      {/* Trasfondo Oficial (PHB 2014) */}
      <div className="p-3.5 rounded-lg bg-[#0d0f14] border border-[#2a3142] grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-semibold text-[#9ca3af] mb-1">
            Trasfondo Oficial (PHB 2014)
          </label>
          <select
            value={draft.backgroundId}
            onChange={(e) => setDraft({ ...draft, backgroundId: e.target.value })}
            className="w-full px-2.5 py-2 rounded bg-[#151922] border border-[#2a3142] text-xs text-[#ece6d8]"
          >
            {BACKGROUNDS_2014.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} ({(b.skills || []).join(', ')})
              </option>
            ))}
          </select>
        </div>
        {selectedBg && (
          <div className="flex flex-col justify-center text-xs space-y-0.5">
            <span className="text-[#10b981] font-semibold">Rasgo: {selectedBg.feature}</span>
            <span className="text-[#d4af37] text-[11px]">
              Competencias: {(selectedBg.skills || []).join(', ')}
            </span>
            <span className="text-[#9ca3af] text-[11px]">{selectedBg.toolsAndLanguages}</span>
          </div>
        )}
      </div>

      {/* Método de Generación de Puntuaciones de Atributo */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label className="text-xs font-bold text-[#d4af37]">Puntuaciones de Característica Base:</label>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'pointBuy', label: `Compra Puntos (${pbInfo.validRange ? pbInfo.total : '!'}/27)` },
              { id: 'standard', label: 'Arreglo Estándar [15..8]' },
              { id: 'manual', label: 'Manual / Tiradas' }
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  if (m.id === 'standard') {
                    setDraft({
                      ...draft,
                      statMethod: m.id,
                      baseStats: { FUE: 15, DES: 14, CON: 13, INT: 12, SAB: 10, CAR: 8 }
                    });
                  } else {
                    setDraft({ ...draft, statMethod: m.id });
                  }
                }}
                className={`px-2.5 py-1 rounded text-xs font-semibold border ${
                  draft.statMethod === m.id
                    ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#d4af37]'
                    : 'bg-[#0d0f14] border-[#2a3142] text-[#9ca3af]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
          {ABILITY_KEYS.map((k) => {
            const base = draft.baseStats[k];
            const finalVal = validation.finalStats[k];
            const bonus = finalVal - base;
            const mod = getAbilityModifier(finalVal);

            return (
              <div key={k} className="p-3 rounded-xl bg-[#0d0f14] border border-[#2a3142] text-center">
                <div className="text-xs font-bold text-[#9ca3af]">{k}</div>
                <input
                  type="number"
                  min={draft.statMethod === 'manual' ? 3 : 8}
                  max={draft.statMethod === 'manual' ? 20 : 15}
                  value={base}
                  onChange={(e) => handleBaseStatChange(k, e.target.value)}
                  className="w-full mt-1 text-center font-bold text-base bg-[#151922] border border-[#2a3142] rounded py-1 text-[#ece6d8]"
                />
                <div className="mt-1.5 text-[11px] text-[#10b981] font-mono">
                  {bonus !== 0 ? `${bonus > 0 ? '+' : ''}${bonus} racial` : 'Sin bono'}
                </div>
                <div className="mt-1 pt-1 border-t border-[#2a3142] flex items-center justify-between px-1">
                  <span className="text-[10px] text-[#9ca3af]">Final:</span>
                  <span className="text-xs font-bold text-[#d4af37]">
                    {finalVal} ({formatMod(mod)})
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selector de Conjuros */}
      <div className="space-y-2 pt-2 border-t border-[#2a3142]">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-[#d4af37]">
            Grimorio de Conjuros Conocidos / Preparados
          </label>
          <span className="text-[11px] text-[#9ca3af]">
            Espacio máximo oficial disponible:{' '}
            <strong className="text-[#ece6d8]">Nivel {validation.maxSpellLevel}</strong>
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto p-2 rounded-lg bg-[#0d0f14] border border-[#2a3142]">
          {SPELLS_CATALOG.map((sp) => {
            const selected = (draft.spells || []).includes(sp.name);
            const classIds = [draft.primaryClassId, draft.secondaryClassId].filter(Boolean);
            const onList = classIds.some((id) => sp.classes.includes(id));
            const tooHigh = sp.level > validation.maxSpellLevel || !onList;
            return (
              <button
                key={sp.name}
                type="button"
                onClick={() => toggleSpell(sp.name)}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded text-left text-xs border transition-all ${
                  selected
                    ? tooHigh
                      ? 'bg-[#ef4444]/20 border-[#ef4444] text-[#fca5a5]'
                      : 'bg-[#10b981]/20 border-[#10b981] text-[#6ee7b7]'
                    : 'bg-[#151922] border-[#2a3142] text-[#ece6d8]/80 hover:border-[#d4af37]/50'
                }`}
              >
                <span className="truncate">{sp.name}</span>
                <span className="text-[10px] font-mono ml-1 shrink-0 px-1.5 py-0.5 rounded bg-[#0d0f14]">
                  Nv.{sp.level}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Notas e Historia */}
      <div>
        <label className="block text-xs font-semibold text-[#9ca3af] mb-1">
          Trasfondo narrativo y vínculos (usa <code className="text-[#d4af37]">[[Nombre]]</code> para vincular al mundo)
        </label>
        <textarea
          rows={2}
          value={draft.notes}
          onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
          placeholder="Ej. Miembro de [[El Pacto de la Brújula]] originario de [[Oakhaven]]..."
          className="w-full px-3 py-2 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-xs text-[#ece6d8] focus:outline-none focus:border-[#d4af37]"
        />
      </div>
    </div>
  );
}