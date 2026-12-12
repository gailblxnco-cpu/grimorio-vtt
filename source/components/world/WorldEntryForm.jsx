import React from 'react';
import { AlertTriangle, CheckCircle2, Save } from 'lucide-react';
import {
  CLERIC_DOMAINS,
  GOVERNMENT_FORMS,
  OUTER_PLANES,
  RENOWN_THRESHOLDS
} from '../../data';

const ALIGNMENTS = ['LB', 'NB', 'CB', 'LN', 'N', 'CN', 'LM', 'NM', 'CM'];

export default function WorldEntryForm({
  draft,
  setDraft,
  isEditing,
  validation,
  canSave,
  onSave
}) {
  const toggleDomain = (dom) => {
    const current = draft.domains || [];
    const updated = current.includes(dom) ? current.filter((d) => d !== dom) : [...current, dom];
    setDraft({ ...draft, domains: updated });
  };

  return (
    <div className="bg-[#151922] border border-[#2a3142] rounded-xl p-5 space-y-4">
      <h3 className="font-serif text-lg font-bold text-[#d4af37]">
        {isEditing ? `Editando: ${draft.name}` : 'Crear Nueva Entrada en el Mundo'}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#9ca3af] mb-1">Categoría DMG</label>
          <select
            value={draft.category}
            onChange={(e) => setDraft({ ...draft, category: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-xs text-[#ece6d8]"
          >
            <option value="settlements">Asentamiento (Aldea / Pueblo / Ciudad)</option>
            <option value="factions">Facción u Organización</option>
            <option value="deities">Deidad o Poder Planar</option>
            <option value="npcs">PNJ / Villano / Localización</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#9ca3af] mb-1">Nombre de la Entrada *</label>
          <input
            type="text"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            placeholder="Ej. Bastión del Alba"
            className="w-full px-3 py-2 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-xs text-[#ece6d8]"
          />
        </div>
      </div>

      {/* Campos específicos: Asentamientos */}
      {draft.category === 'settlements' && (
        <div className="p-3.5 rounded-lg bg-[#0d0f14] border border-[#2a3142] space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Tipo de Asentamiento</label>
              <select
                value={draft.settlementType}
                onChange={(e) => setDraft({ ...draft, settlementType: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              >
                <option value="Aldea">Aldea (hasta 1,000)</option>
                <option value="Pueblo">Pueblo (hasta 6,000)</option>
                <option value="Ciudad">Ciudad (hasta 25,000)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Población</label>
              <input
                type="number"
                min={1}
                value={draft.population}
                onChange={(e) => setDraft({ ...draft, population: Number(e.target.value) })}
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Forma de Gobierno (19 DMG)</label>
              <select
                value={draft.government}
                onChange={(e) => setDraft({ ...draft, government: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              >
                {GOVERNMENT_FORMS.map((g) => (
                  <option key={g.name} value={g.name}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Defensa y Guarnición</label>
              <input
                type="text"
                value={draft.defense}
                onChange={(e) => setDraft({ ...draft, defense: e.target.value })}
                placeholder="Ej. Milicia local / Guardia profesional"
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Comercio Principal</label>
              <input
                type="text"
                value={draft.commerce}
                onChange={(e) => setDraft({ ...draft, commerce: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              />
            </div>
          </div>
        </div>
      )}

      {/* Campos específicos: PNJs (Cap. 4 DMG) */}
      {draft.category === 'npcs' && (
        <div className="p-3.5 rounded-lg bg-[#0d0f14] border border-[#2a3142] space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Rol / Ocupación</label>
              <input
                type="text"
                value={draft.role || ''}
                onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                placeholder="Ej. Capitán de la Guardia"
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Alineamiento</label>
              <select
                value={draft.alignment || 'N'}
                onChange={(e) => setDraft({ ...draft, alignment: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              >
                {ALIGNMENTS.map((al) => (
                  <option key={al} value={al}>
                    {al}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Ubicación Habitual</label>
              <input
                type="text"
                value={draft.location || ''}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                placeholder="Ej. Oakhaven"
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Apariencia</label>
              <input
                type="text"
                value={draft.appearance || ''}
                onChange={(e) => setDraft({ ...draft, appearance: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Rasgo de Interacción</label>
              <input
                type="text"
                value={draft.interactionTrait || ''}
                onChange={(e) => setDraft({ ...draft, interactionTrait: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Talento</label>
              <input
                type="text"
                value={draft.talent || ''}
                onChange={(e) => setDraft({ ...draft, talent: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Manierismo</label>
              <input
                type="text"
                value={draft.mannerism || ''}
                onChange={(e) => setDraft({ ...draft, mannerism: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Ideal</label>
              <input
                type="text"
                value={draft.ideal || ''}
                onChange={(e) => setDraft({ ...draft, ideal: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Vínculo</label>
              <input
                type="text"
                value={draft.bond || ''}
                onChange={(e) => setDraft({ ...draft, bond: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] text-[#9ca3af] mb-1">Defecto o Secreto</label>
              <input
                type="text"
                value={draft.flaw || ''}
                onChange={(e) => setDraft({ ...draft, flaw: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              />
            </div>
          </div>
        </div>
      )}

      {/* Campos específicos: Deidades y Planos */}
      {draft.category === 'deities' && (
        <div className="p-3.5 rounded-lg bg-[#0d0f14] border border-[#2a3142] space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Alineamiento</label>
              <select
                value={draft.alignment}
                onChange={(e) => setDraft({ ...draft, alignment: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              >
                {ALIGNMENTS.map((al) => (
                  <option key={al} value={al}>
                    {al}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Plano de Residencia (DMG)</label>
              <select
                value={draft.plane}
                onChange={(e) => setDraft({ ...draft, plane: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              >
                {OUTER_PLANES.map((p) => (
                  <option key={p.name} value={p.name}>
                    {p.name} ({p.alignment})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-[#9ca3af] mb-1">Rango Divino</label>
              <select
                value={draft.divineRank}
                onChange={(e) => setDraft({ ...draft, divineRank: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
              >
                <option value="Deidad Mayor">Deidad Mayor</option>
                <option value="Deidad Intermedia">Deidad Intermedia</option>
                <option value="Deidad Menor">Deidad Menor</option>
                <option value="Cuasideidad / Semidiós">Cuasideidad / Semidiós</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[11px] text-[#9ca3af] mb-1.5">
              Dominios de Clérigo (8 Oficiales DMG)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {CLERIC_DOMAINS.map((dom) => {
                const active = (draft.domains || []).includes(dom);
                return (
                  <button
                    key={dom}
                    type="button"
                    onClick={() => toggleDomain(dom)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold border ${
                      active
                        ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#d4af37]'
                        : 'bg-[#151922] border-[#2a3142] text-[#9ca3af]'
                    }`}
                  >
                    {dom}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Campos específicos: Facciones */}
      {draft.category === 'factions' && (
        <div className="p-3.5 rounded-lg bg-[#0d0f14] border border-[#2a3142] grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] text-[#9ca3af] mb-1">Tipo de Organización</label>
            <input
              type="text"
              value={draft.factionType}
              onChange={(e) => setDraft({ ...draft, factionType: e.target.value })}
              className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] text-[#9ca3af] mb-1">Umbral de Renombre Oficial (DMG)</label>
            <select
              value={draft.renownTarget}
              onChange={(e) => setDraft({ ...draft, renownTarget: Number(e.target.value) })}
              className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
            >
              {RENOWN_THRESHOLDS.map((r) => (
                <option key={r.points} value={r.points}>
                  Renombre {r.points} — {r.rank}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Descripción con soporte [[Enlaces]] */}
      <div>
        <label className="block text-xs font-semibold text-[#9ca3af] mb-1">
          Descripción y Lore (usa <code className="text-[#d4af37]">[[Nombre]]</code> para vincular)
        </label>
        <textarea
          rows={4}
          value={draft.summary}
          onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
          placeholder="Describe la historia, relaciones con [[Oakhaven]], etc..."
          className="w-full px-3 py-2 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-xs text-[#ece6d8]"
        />
      </div>

      {/* Panel de validación DMG */}
      <div
        className={`p-3.5 rounded-lg border ${
          validation.isValid
            ? 'bg-[#12221c]/60 border-[#10b981]/50 text-[#6ee7b7]'
            : 'bg-[#1e1518] border-[#ef4444] text-[#fca5a5]'
        }`}
      >
        {validation.isValid ? (
          <div className="flex items-center gap-2 text-xs">
            <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
            <span>Coherente con las directrices de la Guía del Dungeon Master (DMG).</span>
          </div>
        ) : (
          <ul className="space-y-1.5 text-xs">
            {validation.errors.map((err, i) => (
              <li key={i} className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-[#ef4444] shrink-0 mt-0.5" />
                <span>{err}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        type="button"
        disabled={!canSave}
        onClick={onSave}
        className={`w-full py-2.5 px-4 rounded-lg font-bold text-xs flex items-center justify-center gap-2 ${
          canSave
            ? 'bg-[#d4af37] hover:bg-[#e5c158] text-[#0d0f14] cursor-pointer'
            : 'bg-[#2a3142] text-[#9ca3af] cursor-not-allowed opacity-60'
        }`}
      >
        <Save className="w-4 h-4" />
        {canSave ? 'Guardar Entrada en el Mundo' : 'Guardado Bloqueado por Infracción DMG'}
      </button>
    </div>
  );
}
