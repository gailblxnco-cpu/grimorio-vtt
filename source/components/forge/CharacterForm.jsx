import React from 'react';
import {
  ABILITY_KEYS,
  BACKGROUNDS_2024,
  CLASSES_DATA,
  SPECIES_DATA,
  SPELLS_CATALOG
} from '../../data';
import { formatMod, getAbilityModifier } from '../../logic';

export default function CharacterForm({
  draft,
  setDraft,
  edition,
  validation,
  pbInfo,
  totalLevel,
  profBonus,
  selectedBg
}) {
  const handleBaseStatChange = (statKey, newVal) => {
    const val = Number(newVal);
    setDraft({
      ...draft,
      baseStats: { ...draft.baseStats, [statKey]: val }
    });
  };

  const handleBackgroundChange = (newBgId) => {
    const bg = BACKGROUNDS_2024.find((b) => b.id === newBgId);
    setDraft({
      ...draft,
      backgroundId: newBgId,
      bgPlus2: bg?.allowedStats[0] || 'FUE',
      bgPlus1A: bg?.allowedStats[1] || 'DES',
      bgPlus1B: bg?.allowedStats[2] || 'CON',
      bgPlus1C: bg?.allowedStats[2] || 'CON'
    });
  };

  const toggleSpell = (spellName) => {
    const exists = draft.spells.includes(spellName);
    const updated = exists ? draft.spells.filter((s) => s !== spellName) : [...draft.spells, spellName];
    setDraft({ ...draft, spells: updated });
  };

  return (
    <div className="lg:col-span-2 space-y-5 bg-[#151922] border border-[#2a3142] rounded-xl p-5">
      {/* Identidad Básica */}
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
          <label className="block text-xs font-semibold text-[#9ca3af] mb-1">Especie Oficial</label>
          <select
            value={draft.speciesId}
            onChange={(e) => setDraft({ ...draft, speciesId: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-sm text-[#ece6d8] focus:outline-none focus:border-[#d4af37]"
          >
            {SPECIES_DATA.map((sp) => (
              <option key={sp.id} value={sp.id}>
                {sp.name}
              </option>
            ))}
          </select>
        </div>
      </div>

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

      {/* Trasfondo y Bonos 2024 */}
      <div className="p-3.5 rounded-lg bg-[#0d0f14] border border-[#2a3142] space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-[#9ca3af] mb-1">Trasfondo Oficial</label>
            <select
              value={draft.backgroundId}
              onChange={(e) => handleBackgroundChange(e.target.value)}
              className="w-full px-2.5 py-2 rounded bg-[#151922] border border-[#2a3142] text-xs text-[#ece6d8]"
            >
              {BACKGROUNDS_2024.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} ({b.allowedStats.join(', ')})
                </option>
              ))}
            </select>
          </div>
          {selectedBg && (
            <div className="flex flex-col justify-center text-xs">
              <span className="text-[#10b981] font-semibold">Dote de Origen: {selectedBg.originFeat}</span>
              <span className="text-[#9ca3af] text-[11px]">
                Atributos permitidos: {selectedBg.allowedStats.join(', ')}
              </span>
            </div>
          )}
        </div>

        {edition === '2024' && (
          <div className="pt-2 border-t border-[#2a3142] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#d4af37]">
                Mejoras de Atributo por Trasfondo (2024):
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setDraft({ ...draft, bgBonusMode: '2-1' })}
                  className={`px-2 py-1 rounded text-[11px] font-semibold ${
                    draft.bgBonusMode === '2-1'
                      ? 'bg-[#d4af37] text-[#0d0f14]'
                      : 'bg-[#151922] text-[#9ca3af]'
                  }`}
                >
                  +2 / +1
                </button>
                <button
                  type="button"
                  onClick={() => setDraft({ ...draft, bgBonusMode: '1-1-1' })}
                  className={`px-2 py-1 rounded text-[11px] font-semibold ${
                    draft.bgBonusMode === '1-1-1'
                      ? 'bg-[#d4af37] text-[#0d0f14]'
                      : 'bg-[#151922] text-[#9ca3af]'
                  }`}
                >
                  +1 / +1 / +1
                </button>
              </div>
            </div>

            {draft.bgBonusMode === '2-1' ? (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-[#9ca3af] mb-1">Atributo +2</label>
                  <select
                    value={draft.bgPlus2}
                    onChange={(e) => setDraft({ ...draft, bgPlus2: e.target.value })}
                    className="w-full px-2 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
                  >
                    {ABILITY_KEYS.map((k) => (
                      <option key={k} value={k}>
                        {k} {selectedBg?.allowedStats.includes(k) ? '✓' : '(No permitido)'}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-[#9ca3af] mb-1">Atributo +1</label>
                  <select
                    value={draft.bgPlus1A}
                    onChange={(e) => setDraft({ ...draft, bgPlus1A: e.target.value })}
                    className="w-full px-2 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
                  >
                    {ABILITY_KEYS.map((k) => (
                      <option key={k} value={k}>
                        {k} {selectedBg?.allowedStats.includes(k) ? '✓' : '(No permitido)'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: 'bgPlus1A', label: 'Primer +1' },
                  { key: 'bgPlus1B', label: 'Segundo +1' },
                  { key: 'bgPlus1C', label: 'Tercer +1' }
                ].map((slot) => (
                  <div key={slot.key}>
                    <label className="block text-[10px] text-[#9ca3af] mb-1">{slot.label}</label>
                    <select
                      value={draft[slot.key]}
                      onChange={(e) => setDraft({ ...draft, [slot.key]: e.target.value })}
                      className="w-full px-2 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
                    >
                      {ABILITY_KEYS.map((k) => (
                        <option key={k} value={k}>
                          {k} {selectedBg?.allowedStats.includes(k) ? '✓' : '(No permitido)'}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}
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
                  {bonus !== 0 ? `${bonus > 0 ? '+' : ''}${bonus} bono` : 'Sin bono'}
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
            const selected = draft.spells.includes(sp.name);
            const classIds = [draft.primaryClassId, draft.secondaryClassId].filter(Boolean);
            const onList = classIds.some((id) => sp.classes.includes(id)) || sp.classes.includes(selectedBg?.magicInitiate);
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

      {/* Notas e Historia (soporta [[Enlaces]]) */}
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
