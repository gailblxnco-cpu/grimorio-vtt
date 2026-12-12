import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Coins,
  Package,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserCheck
} from 'lucide-react';
import {
  ABILITY_KEYS,
  ABILITY_NAMES,
  BACKGROUNDS_2024,
  CLASSES_DATA,
  SPECIES_DATA,
  SPELLS_CATALOG
} from '../../data';
import {
  ALIGNMENTS_2024,
  EQUIPMENT_CATALOG,
  LIFESTYLES_2024,
  NAME_SUGGESTIONS
} from '../../data/equipmentCatalog';
import { formatMod, getAbilityModifier } from '../../logic';
import { useCampaign } from '../../context/CampaignContext';

const BUILDER_STEPS = [
  { id: 'settings', label: 'AJUSTES', icon: Settings },
  { id: 'class', label: '1. CLASE' },
  { id: 'background', label: '2. TRASFONDO' },
  { id: 'species', label: '3. ESPECIE' },
  { id: 'abilities', label: '4. ATRIBUTOS' },
  { id: 'equipment', label: '5. EQUIPO' },
  { id: 'next', label: 'QUÉ SIGUE ▸' }
];

const ITEM_TYPE_FILTERS = [
  { id: 'ALL', label: 'Todos' },
  { id: 'ARMOR', label: 'Armadura' },
  { id: 'SHIELD', label: 'Escudo' },
  { id: 'WEAPON', label: 'Arma' },
  { id: 'POTION', label: 'Poción' },
  { id: 'RING', label: 'Anillo' },
  { id: 'SCROLL', label: 'Pergamino' },
  { id: 'WAND', label: 'Foco/Varita' },
  { id: 'WONDROUS', label: 'Maravilloso' },
  { id: 'OTHER', label: 'Equipo' }
];

export default function CharacterForm({
  draft,
  setDraft,
  validation,
  pbInfo,
  totalLevel,
  profBonus,
  selectedBg,
  onSave,
  canSave
}) {
  const { strictMode, setStrictMode, userRole } = useCampaign();
  const [stepIndex, setStepIndex] = useState(1); // Inicia en 1. CLASE
  const [itemSearch, setItemSearch] = useState('');
  const [itemTypeFilter, setItemTypeFilter] = useState('ALL');

  const currentStep = BUILDER_STEPS[stepIndex];
  const isDM = userRole === 'dm';

  const suggestRandomName = () => {
    const candidates = NAME_SUGGESTIONS.filter((n) => n !== draft.name);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    setDraft({ ...draft, name: chosen });
  };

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
      bgPlus2: bg?.allowedStats?.[0] || 'FUE',
      bgPlus1A: bg?.allowedStats?.[1] || 'DES',
      bgPlus1B: bg?.allowedStats?.[2] || 'CON',
      bgPlus1C: bg?.allowedStats?.[2] || 'CON'
    });
  };

  const toggleSpell = (spellName) => {
    const currentSpells = draft.spells || [];
    const exists = currentSpells.includes(spellName);
    const updated = exists ? currentSpells.filter((s) => s !== spellName) : [...currentSpells, spellName];
    setDraft({ ...draft, spells: updated });
  };

  // Inventario y Monedas
  const inventory = draft.inventory || [];
  const currency = draft.currency || { pp: 0, gp: 0, ep: 0, sp: 0, cp: 0 };

  const totalGoldGP = useMemo(() => {
    const total =
      Number(currency.pp || 0) * 10 +
      Number(currency.gp || 0) +
      Number(currency.ep || 0) * 0.5 +
      Number(currency.sp || 0) * 0.1 +
      Number(currency.cp || 0) * 0.01;
    return Number(total.toFixed(2));
  }, [currency]);

  const totalWeightLb = useMemo(() => {
    return inventory.reduce((acc, entry) => {
      const item = EQUIPMENT_CATALOG.find((i) => i.id === entry.id);
      return acc + (item?.weight || 0) * Number(entry.qty || 1);
    }, 0);
  }, [inventory]);

  const addItemToInventory = (itemId) => {
    const exists = inventory.find((i) => i.id === itemId);
    const updated = exists
      ? inventory.map((i) => (i.id === itemId ? { ...i, qty: Number(i.qty || 1) + 1 } : i))
      : [...inventory, { id: itemId, qty: 1, equipped: false }];
    setDraft({ ...draft, inventory: updated });
  };

  const toggleEquipItem = (itemId) => {
    const updated = inventory.map((i) => (i.id === itemId ? { ...i, equipped: !i.equipped } : i));
    setDraft({ ...draft, inventory: updated });
  };

  const removeInventoryItem = (itemId) => {
    const updated = inventory.filter((i) => i.id !== itemId);
    setDraft({ ...draft, inventory: updated });
  };

  const updateCurrency = (coin, val) => {
    setDraft({
      ...draft,
      currency: {
        ...currency,
        [coin]: Math.max(0, Number(val || 0))
      }
    });
  };

  const filteredCatalog = useMemo(() => {
    const q = itemSearch.trim().toLowerCase();
    return EQUIPMENT_CATALOG.filter((item) => {
      const matchesType = itemTypeFilter === 'ALL' || item.type === itemTypeFilter;
      const matchesQuery =
        !q || item.name.toLowerCase().includes(q) || item.notes.toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [itemSearch, itemTypeFilter]);

  return (
    <div className="lg:col-span-2 space-y-5">
      {/* =========================================================
          BARRA DE PASOS DEL CONSTRUCTOR (Estilo D&D Beyond)
          ========================================================= */}
      <div className="bg-[#14100d] border border-[#42372e] rounded-2xl p-3 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#42372e] pb-2.5">
          <div className="flex flex-wrap items-center gap-1">
            {BUILDER_STEPS.map((st, idx) => {
              const Icon = st.icon;
              const isActive = idx === stepIndex;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStepIndex(idx)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                    isActive
                      ? 'bg-[#e8c688] text-[#14100d] shadow'
                      : 'text-[#c4b8a8] hover:text-[#faf6ee] hover:bg-[#26201b]'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  {st.label}
                </button>
              );
            })}
          </div>

          {/* Flechas Anterior / Siguiente */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={stepIndex === 0}
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              className="p-1.5 rounded-lg bg-[#26201b] hover:bg-[#312923] disabled:opacity-35 border border-[#42372e] text-[#e8c688]"
              title="Paso anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={stepIndex === BUILDER_STEPS.length - 1}
              onClick={() => setStepIndex((i) => Math.min(BUILDER_STEPS.length - 1, i + 1))}
              className="p-1.5 rounded-lg bg-[#26201b] hover:bg-[#312923] disabled:opacity-35 border border-[#42372e] text-[#e8c688]"
              title="Paso siguiente"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cabecera persistente de Nombre + Retrato + Sugerencias */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-1">
          <div className="w-12 h-12 rounded-xl bg-[#26201b] border border-[#e8c688]/50 text-[#e8c688] font-serif text-lg font-bold flex items-center justify-center shrink-0">
            {(draft.name || '+').slice(0, 2).toUpperCase()}
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#c4b8a8]">
                Nombre del Personaje *
              </label>
              <button
                type="button"
                onClick={suggestRandomName}
                className="text-[10px] font-bold uppercase tracking-wider text-[#e8c688] hover:underline flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" /> Sugerir Nombre
              </button>
            </div>
            <input
              type="text"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              placeholder="Ej. Kaelen Sombraplata"
              className="w-full px-3 py-1.5 rounded-lg bg-[#26201b] border border-[#42372e] text-sm text-[#faf6ee] focus:outline-none focus:border-[#e8c688]"
            />
          </div>
        </div>
      </div>

      {/* =========================================================
          CONTENIDO DEL PASO ACTUAL
          ========================================================= */}
      <div className="bg-[#26201b] border border-[#42372e] rounded-2xl p-5 space-y-5">
        {/* PASO 0: AJUSTES */}
        {currentStep.id === 'settings' && (
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#faf6ee]">
              Preferencias de Creación (D&amp;D 2024)
            </h3>
            <p className="text-xs text-[#c4b8a8]">
              Configura las reglas de validación y fuentes aplicadas a este personaje.
            </p>

            <div className="p-4 rounded-xl bg-[#14100d] border border-[#42372e] flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-bold text-[#faf6ee]">Motor de Reglas Oficiales (PHB 2024)</div>
                <div className="text-xs text-[#c4b8a8]">
                  {strictMode
                    ? 'Activo: bloquea el guardado si hay errores de Compra de Puntos, Trasfondo o Conjuros.'
                    : 'Modo Homebrew: permite guardar excepciones caseras con advertencia.'}
                </div>
              </div>
              {isDM ? (
                <button
                  type="button"
                  onClick={() => setStrictMode(!strictMode)}
                  className="px-3.5 py-2 rounded-full bg-[#e8c688] text-[#14100d] font-bold text-xs shrink-0"
                >
                  {strictMode ? 'Cambiar a Homebrew' : 'Activar RAW'}
                </button>
              ) : (
                <span className="text-xs font-bold text-[#e8c688]">Configurado por el DM</span>
              )}
            </div>

            <div className="p-4 rounded-xl bg-[#14100d] border border-[#42372e] space-y-1 text-xs">
              <div className="font-bold text-[#faf6ee]">Libro Base Activo</div>
              <div className="text-[#7cd4a6] font-semibold">
                Player&apos;s Handbook (2024) / SRD 5.2 — 10 Especies, 12 Clases, 16 Trasfondos con Dotes de Origen.
              </div>
            </div>
          </div>
        )}

        {/* PASO 1: CLASE Y CONJUROS */}
        {currentStep.id === 'class' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-bold text-[#faf6ee]">Elige una Clase</h3>
              <span className="text-xs font-bold text-[#e8c688]">
                Nivel Total: {totalLevel} • Competencia {formatMod(profBonus)}
              </span>
            </div>

            {/* Tarjetas visuales de Clase estilo D&D Beyond */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CLASSES_DATA.map((cls) => {
                const isSelected = draft.primaryClassId === cls.id;
                return (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() => setDraft({ ...draft, primaryClassId: cls.id })}
                    className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                      isSelected
                        ? 'bg-[#e8c688]/15 border-[#e8c688]'
                        : 'bg-[#14100d] border-[#42372e] hover:border-[#e8c688]/60'
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <div className="font-bold text-sm text-[#faf6ee] flex items-center gap-2">
                        {cls.name}
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#26201b] text-[#e8c688]">
                          DG {cls.hitDie}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#c4b8a8] truncate mt-0.5">{cls.desc}</div>
                    </div>
                    <ChevronRight className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#e8c688]' : 'text-[#c4b8a8]/40'}`} />
                  </button>
                );
              })}
            </div>

            {/* Nivel y Multiclase */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-[#14100d] border border-[#42372e]">
              <div>
                <label className="block text-[11px] font-semibold text-[#c4b8a8] mb-1">Nivel Clase Principal</label>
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
                  className="w-full px-2.5 py-2 rounded bg-[#26201b] border border-[#42372e] text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#c4b8a8] mb-1">Multiclase (Req. &ge; 13)</label>
                <select
                  value={draft.secondaryClassId}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      secondaryClassId: e.target.value,
                      secondaryLevel: e.target.value ? Math.max(1, draft.secondaryLevel) : 0
                    })
                  }
                  className="w-full px-2.5 py-2 rounded bg-[#26201b] border border-[#42372e] text-xs"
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
                <div>
                  <label className="block text-[11px] font-semibold text-[#c4b8a8] mb-1">Nivel Clase 2</label>
                  <input
                    type="number"
                    min={1}
                    max={Math.max(1, 20 - Number(draft.primaryLevel || 1))}
                    value={draft.secondaryLevel}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        secondaryLevel: Math.max(
                          1,
                          Math.min(Math.max(1, 20 - Number(draft.primaryLevel || 1)), Number(e.target.value))
                        )
                      })
                    }
                    className="w-full px-2.5 py-2 rounded bg-[#26201b] border border-[#42372e] text-xs font-bold"
                  />
                </div>
              )}
            </div>

            {/* Grimorio de Conjuros */}
            <div className="space-y-2 pt-2 border-t border-[#42372e]">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#e8c688]">Conjuros Conocidos / Preparados</label>
                <span className="text-[11px] text-[#c4b8a8]">
                  Espacio máximo oficial: <strong className="text-[#faf6ee]">Nivel {validation.maxSpellLevel}</strong>
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-h-44 overflow-y-auto p-2 rounded-xl bg-[#14100d] border border-[#42372e]">
                {SPELLS_CATALOG.map((sp) => {
                  const selected = (draft.spells || []).includes(sp.name);
                  const classIds = [draft.primaryClassId, draft.secondaryClassId].filter(Boolean);
                  const onList =
                    classIds.some((id) => sp.classes.includes(id)) ||
                    (selectedBg?.magicInitiate && sp.classes.includes(selectedBg.magicInitiate) && sp.level <= 1);
                  const tooHigh = sp.level > validation.maxSpellLevel || !onList;
                  return (
                    <button
                      key={sp.name}
                      type="button"
                      onClick={() => toggleSpell(sp.name)}
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded text-left text-xs border transition-all ${
                        selected
                          ? tooHigh
                            ? 'bg-[#f28b82]/20 border-[#f28b82] text-[#f28b82]'
                            : 'bg-[#7cd4a6]/20 border-[#7cd4a6] text-[#7cd4a6]'
                          : 'bg-[#26201b] border-[#42372e] text-[#faf6ee]/80 hover:border-[#e8c688]/50'
                      }`}
                    >
                      <span className="truncate">{sp.name}</span>
                      <span className="text-[10px] font-mono ml-1 shrink-0 px-1.5 py-0.5 rounded bg-[#14100d]">
                        Nv.{sp.level}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* PASO 2: TRASFONDO, DETALLES, APARIENCIA, PERSONALIDAD Y NOTAS */}
        {currentStep.id === 'background' && (
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#faf6ee]">
                Origen: Trasfondo y Descripción del Personaje
              </h3>
              <p className="text-xs text-[#c4b8a8] mt-0.5">
                Define el trasfondo 2024 (+2/+1 o +1/+1/+1 y Dote de Origen), rasgos físicos, personalidad y vínculos.
              </p>
            </div>

            {/* Selector de Trasfondo y Bonos */}
            <div className="p-4 rounded-xl bg-[#14100d] border border-[#42372e] space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#c4b8a8] mb-1">
                    Trasfondo Oficial (PHB 2024)
                  </label>
                  <select
                    value={draft.backgroundId}
                    onChange={(e) => handleBackgroundChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#26201b] border border-[#42372e] text-xs"
                  >
                    {BACKGROUNDS_2024.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name} ({(b.allowedStats || []).join(', ')})
                      </option>
                    ))}
                  </select>
                </div>
                {selectedBg && (
                  <div className="flex flex-col justify-center text-xs">
                    <span className="text-[#7cd4a6] font-bold">Dote de Origen: {selectedBg.originFeat}</span>
                    <span className="text-[#c4b8a8] text-[11px]">
                      Habilidades: {(selectedBg.skills || []).join(', ')}
                    </span>
                  </div>
                )}
              </div>

              {/* Bonos de Trasfondo */}
              <div className="pt-2 border-t border-[#42372e] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#e8c688]">Mejoras de Característica (2024):</span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, bgBonusMode: '2-1' })}
                      className={`px-2.5 py-1 rounded text-[11px] font-bold ${
                        draft.bgBonusMode === '2-1' ? 'bg-[#e8c688] text-[#14100d]' : 'bg-[#26201b] text-[#c4b8a8]'
                      }`}
                    >
                      +2 / +1
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, bgBonusMode: '1-1-1' })}
                      className={`px-2.5 py-1 rounded text-[11px] font-bold ${
                        draft.bgBonusMode === '1-1-1' ? 'bg-[#e8c688] text-[#14100d]' : 'bg-[#26201b] text-[#c4b8a8]'
                      }`}
                    >
                      +1 / +1 / +1
                    </button>
                  </div>
                </div>

                {draft.bgBonusMode === '2-1' ? (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] text-[#c4b8a8] mb-1">Atributo +2</label>
                      <select
                        value={draft.bgPlus2}
                        onChange={(e) => setDraft({ ...draft, bgPlus2: e.target.value })}
                        className="w-full px-2.5 py-1.5 rounded bg-[#26201b] border border-[#42372e] text-xs"
                      >
                        {ABILITY_KEYS.map((k) => (
                          <option key={k} value={k}>
                            {k} {selectedBg?.allowedStats?.includes(k) ? '✓' : '(No permitido)'}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] text-[#c4b8a8] mb-1">Atributo +1</label>
                      <select
                        value={draft.bgPlus1A}
                        onChange={(e) => setDraft({ ...draft, bgPlus1A: e.target.value })}
                        className="w-full px-2.5 py-1.5 rounded bg-[#26201b] border border-[#42372e] text-xs"
                      >
                        {ABILITY_KEYS.map((k) => (
                          <option key={k} value={k}>
                            {k} {selectedBg?.allowedStats?.includes(k) ? '✓' : '(No permitido)'}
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
                        <label className="block text-[10px] text-[#c4b8a8] mb-1">{slot.label}</label>
                        <select
                          value={draft[slot.key]}
                          onChange={(e) => setDraft({ ...draft, [slot.key]: e.target.value })}
                          className="w-full px-2 py-1.5 rounded bg-[#26201b] border border-[#42372e] text-xs"
                        >
                          {ABILITY_KEYS.map((k) => (
                            <option key={k} value={k}>
                              {k} {selectedBg?.allowedStats?.includes(k) ? '✓' : '(No permitido)'}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Detalles del Personaje: Alineamiento, Fe, Estilo de Vida */}
            <div className="p-4 rounded-xl bg-[#14100d] border border-[#42372e] space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#e8c688]">
                Detalles del Personaje • Alineamiento, Fe y Estilo de Vida
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#c4b8a8] mb-1">Alineamiento</label>
                  <select
                    value={draft.alignment || 'Neutral Bueno'}
                    onChange={(e) => setDraft({ ...draft, alignment: e.target.value })}
                    className="w-full px-2.5 py-2 rounded-lg bg-[#26201b] border border-[#42372e] text-xs"
                  >
                    {ALIGNMENTS_2024.map((al) => (
                      <option key={al} value={al}>
                        {al}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#c4b8a8] mb-1">Fe / Deidad</label>
                  <input
                    type="text"
                    value={draft.faith || ''}
                    onChange={(e) => setDraft({ ...draft, faith: e.target.value })}
                    placeholder="Ej. Pelor, La Llama Eterna"
                    className="w-full px-2.5 py-2 rounded-lg bg-[#26201b] border border-[#42372e] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#c4b8a8] mb-1">Estilo de Vida</label>
                  <select
                    value={draft.lifestyle || 'modesto'}
                    onChange={(e) => setDraft({ ...draft, lifestyle: e.target.value })}
                    className="w-full px-2.5 py-2 rounded-lg bg-[#26201b] border border-[#42372e] text-xs"
                  >
                    {LIFESTYLES_2024.map((ls) => (
                      <option key={ls.id} value={ls.id}>
                        {ls.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Características Físicas */}
            <div className="p-4 rounded-xl bg-[#14100d] border border-[#42372e] space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#e8c688]">
                Características Físicas • Cabello, Piel, Ojos, Altura, Peso, Edad y Género
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { key: 'hair', label: 'Cabello', placeholder: 'Negro largo' },
                  { key: 'skin', label: 'Piel', placeholder: 'Bronceada' },
                  { key: 'eyes', label: 'Ojos', placeholder: 'Ámbar' },
                  { key: 'gender', label: 'Género', placeholder: 'Femenino / Masculino' },
                  { key: 'height', label: 'Altura', placeholder: '1.78 m' },
                  { key: 'weight', label: 'Peso (lb)', placeholder: '155 lb' },
                  { key: 'age', label: 'Edad (Años)', placeholder: '26' }
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block text-[11px] font-semibold text-[#c4b8a8] mb-1">{field.label}</label>
                    <input
                      type="text"
                      value={draft[field.key] || ''}
                      onChange={(e) => setDraft({ ...draft, [field.key]: e.target.value })}
                      placeholder={field.placeholder}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#26201b] border border-[#42372e] text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Características Personales */}
            <div className="p-4 rounded-xl bg-[#14100d] border border-[#42372e] space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#e8c688]">
                Características Personales • Rasgos, Ideales, Vínculos y Defectos
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { key: 'personalityTraits', label: 'Rasgos de Personalidad', placeholder: 'Siempre analizo las salidas antes de entrar...' },
                  { key: 'ideals', label: 'Ideales', placeholder: 'El conocimiento debe proteger a los inocentes.' },
                  { key: 'bonds', label: 'Vínculos', placeholder: 'Jure proteger el archivo de [[Oakhaven]].' },
                  { key: 'flaws', label: 'Defectos', placeholder: 'Desconfío de cualquier autoridad arcana.' }
                ].map((item) => (
                  <div key={item.key}>
                    <label className="block text-[11px] font-semibold text-[#c4b8a8] mb-1">{item.label}</label>
                    <textarea
                      rows={2}
                      value={draft[item.key] || ''}
                      onChange={(e) => setDraft({ ...draft, [item.key]: e.target.value })}
                      placeholder={item.placeholder}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#26201b] border border-[#42372e] text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Notas Estructuradas */}
            <div className="p-4 rounded-xl bg-[#14100d] border border-[#42372e] space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#e8c688]">
                Notas • Organizaciones, Aliados, Enemigos e Historia (usa [[Nombre]])
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#c4b8a8] mb-1">Organizaciones</label>
                  <input
                    type="text"
                    value={draft.organizations || ''}
                    onChange={(e) => setDraft({ ...draft, organizations: e.target.value })}
                    placeholder="[[El Pacto de la Brújula]]"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#26201b] border border-[#42372e] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#c4b8a8] mb-1">Aliados</label>
                  <input
                    type="text"
                    value={draft.allies || ''}
                    onChange={(e) => setDraft({ ...draft, allies: e.target.value })}
                    placeholder="[[Maestre Aldric]]"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#26201b] border border-[#42372e] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#c4b8a8] mb-1">Enemigos</label>
                  <input
                    type="text"
                    value={draft.enemies || ''}
                    onChange={(e) => setDraft({ ...draft, enemies: e.target.value })}
                    placeholder="[[Culto de la Ceniza]]"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#26201b] border border-[#42372e] text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#c4b8a8] mb-1">Historia de Origen (Backstory)</label>
                <textarea
                  rows={3}
                  value={draft.notes || ''}
                  onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                  placeholder="Relata la historia de tu personaje y sus conexiones con el mundo..."
                  className="w-full px-3 py-2 rounded-lg bg-[#26201b] border border-[#42372e] text-xs"
                />
              </div>
            </div>
          </div>
        )}

        {/* PASO 3: ESPECIE (PHB 2024) */}
        {currentStep.id === 'species' && (
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#faf6ee]">
              Elige una Especie (PHB 2024)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SPECIES_DATA.map((sp) => {
                const isSelected = draft.speciesId === sp.id;
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => setDraft({ ...draft, speciesId: sp.id })}
                    className={`p-3.5 rounded-xl border text-left transition-all space-y-2 ${
                      isSelected
                        ? 'bg-[#e8c688]/15 border-[#e8c688]'
                        : 'bg-[#14100d] border-[#42372e] hover:border-[#e8c688]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-[#faf6ee]">{sp.name}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#26201b] text-[#e8c688]">
                        {sp.size} • {sp.speed} ft.
                      </span>
                    </div>
                    <ul className="text-[11px] text-[#c4b8a8] space-y-0.5 list-disc list-inside">
                      {(sp.traits2024 || []).map((t, idx) => (
                        <li key={idx}>{t}</li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* PASO 4: ATRIBUTOS Y CÁLCULOS DETALLADOS (Estilo D&D Beyond) */}
        {currentStep.id === 'abilities' && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#faf6ee]">
                  Puntuaciones de Característica
                </h3>
                <p className="text-xs text-[#c4b8a8]">
                  Selecciona el método de generación y revisa el desglose completo por atributo.
                </p>
              </div>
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
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                      draft.statMethod === m.id
                        ? 'bg-[#e8c688] text-[#14100d] border-[#e8c688]'
                        : 'bg-[#14100d] border-[#42372e] text-[#c4b8a8]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tarjetas de Desglose por Atributo (Total, Modificador, Base, Bono Trasfondo, Extra) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {ABILITY_KEYS.map((k) => {
                const base = draft.baseStats[k];
                const finalVal = validation.finalStats[k];
                const bgBonus = finalVal - base;
                const mod = getAbilityModifier(finalVal);

                return (
                  <div
                    key={k}
                    className="rounded-xl overflow-hidden border border-[#42372e] bg-[#14100d] text-xs"
                  >
                    <div className="bg-[#e8c688] text-[#14100d] px-3 py-1.5 font-extrabold uppercase tracking-wider text-center">
                      {ABILITY_NAMES[k]}
                    </div>
                    <div className="divide-y divide-[#42372e]">
                      <div className="px-3 py-1.5 flex items-center justify-between bg-[#26201b]">
                        <span className="font-bold text-[#faf6ee]">Puntuación Total</span>
                        <span className="font-extrabold text-sm text-[#e8c688]">{finalVal}</span>
                      </div>
                      <div className="px-3 py-1.5 flex items-center justify-between bg-[#26201b]/60">
                        <span className="font-bold text-[#c4b8a8]">Modificador</span>
                        <span className="font-bold text-[#faf6ee]">{formatMod(mod)}</span>
                      </div>
                      <div className="px-3 py-1.5 flex items-center justify-between">
                        <span className="text-[#c4b8a8]">Puntuación Base</span>
                        <input
                          type="number"
                          min={draft.statMethod === 'manual' ? 3 : 8}
                          max={draft.statMethod === 'manual' ? 18 : 15}
                          value={base}
                          onChange={(e) => handleBaseStatChange(k, e.target.value)}
                          className="w-16 text-center font-bold bg-[#26201b] border border-[#42372e] rounded py-0.5 text-[#faf6ee]"
                        />
                      </div>
                      <div className="px-3 py-1.5 flex items-center justify-between">
                        <span className="text-[#c4b8a8]">Bono Trasfondo</span>
                        <span className="font-mono text-[#7cd4a6]">
                          {bgBonus >= 0 ? `+${bgBonus}` : bgBonus}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PASO 5: EQUIPO, INVENTARIO Y MONEDAS (Estilo D&D Beyond) */}
        {currentStep.id === 'equipment' && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#faf6ee]">Equipo Inicial e Inventario</h3>
                <p className="text-xs text-[#c4b8a8]">
                  Elige entre equipo inicial o piezas de oro, administra tu mochila y lleva el control de monedas.
                </p>
              </div>
              <div className="flex items-center gap-1.5 bg-[#14100d] p-1 rounded-full border border-[#42372e]">
                <button
                  type="button"
                  onClick={() => setDraft({ ...draft, startingEquipmentMode: 'equipment' })}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase ${
                    draft.startingEquipmentMode !== 'gold'
                      ? 'bg-[#e8c688] text-[#14100d]'
                      : 'text-[#c4b8a8]'
                  }`}
                >
                  Equipo Inicial
                </button>
                <button
                  type="button"
                  onClick={() => setDraft({ ...draft, startingEquipmentMode: 'gold' })}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase ${
                    draft.startingEquipmentMode === 'gold'
                      ? 'bg-[#e8c688] text-[#14100d]'
                      : 'text-[#c4b8a8]'
                  }`}
                >
                  Oro Inicial
                </button>
              </div>
            </div>

            {/* Inventario Actual y Peso Total */}
            <div className="p-4 rounded-xl bg-[#14100d] border border-[#42372e] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#e8c688] flex items-center gap-1.5">
                  <Package className="w-4 h-4" /> Inventario Actual ({inventory.length})
                </span>
                <span className="text-xs font-mono text-[#c4b8a8]">
                  Peso Total: <strong className="text-[#faf6ee]">{totalWeightLb.toFixed(1)} lb</strong>
                </span>
              </div>

              {inventory.length === 0 ? (
                <p className="text-xs text-[#c4b8a8] py-2">
                  Tu inventario está vacío. Añade armas, armaduras o equipo desde el catálogo inferior.
                </p>
              ) : (
                <div className="divide-y divide-[#42372e]">
                  {inventory.map((entry) => {
                    const item = EQUIPMENT_CATALOG.find((i) => i.id === entry.id);
                    if (!item) return null;
                    return (
                      <div key={entry.id} className="py-2 flex items-center justify-between gap-2 text-xs">
                        <div>
                          <div className="font-bold text-[#faf6ee]">
                            {item.name} <span className="text-[#c4b8a8] font-normal">×{entry.qty}</span>
                          </div>
                          <div className="text-[11px] text-[#c4b8a8]">
                            {item.notes} • {item.weight * entry.qty} lb
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {(item.type === 'WEAPON' || item.type === 'ARMOR' || item.type === 'SHIELD') && (
                            <button
                              type="button"
                              onClick={() => toggleEquipItem(entry.id)}
                              className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase border ${
                                entry.equipped
                                  ? 'bg-[#7cd4a6]/20 border-[#7cd4a6] text-[#7cd4a6]'
                                  : 'bg-[#26201b] border-[#42372e] text-[#c4b8a8]'
                              }`}
                            >
                              {entry.equipped ? 'Equipado' : 'Equipar'}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => removeInventoryItem(entry.id)}
                            className="p-1 text-[#c4b8a8] hover:text-[#f28b82]"
                            title="Quitar objeto"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Calculadora de Monedas (PP, GP, EP, SP, CP -> Total GP) */}
            <div className="p-4 rounded-xl bg-[#14100d] border border-[#42372e] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#e8c688] flex items-center gap-1.5">
                  <Coins className="w-4 h-4" /> Monedas (Divisa)
                </span>
                <span className="text-xs font-bold text-[#faf6ee]">
                  Total en Oro: <span className="text-[#e8c688]">{totalGoldGP} PO</span>
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {[
                  { key: 'pp', label: 'Platino (PP)', sub: '= 10 PO' },
                  { key: 'gp', label: 'Oro (PO)', sub: 'Base' },
                  { key: 'ep', label: 'Electrum (PE)', sub: '= 0.5 PO' },
                  { key: 'sp', label: 'Plata (PP)', sub: '= 0.1 PO' },
                  { key: 'cp', label: 'Cobre (PC)', sub: '= 0.01 PO' }
                ].map((coin) => (
                  <div key={coin.key} className="p-2.5 rounded-lg bg-[#26201b] border border-[#42372e] text-center">
                    <div className="text-[11px] font-bold text-[#faf6ee]">{coin.label}</div>
                    <div className="text-[10px] text-[#c4b8a8] mb-1">{coin.sub}</div>
                    <input
                      type="number"
                      min={0}
                      value={currency[coin.key] ?? 0}
                      onChange={(e) => updateCurrency(coin.key, e.target.value)}
                      className="w-full text-center font-bold text-xs py-1 rounded bg-[#14100d] border border-[#42372e] text-[#e8c688]"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Añadir Objetos del Catálogo con Buscador y Filtros */}
            <div className="p-4 rounded-xl bg-[#14100d] border border-[#42372e] space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#e8c688]">
                Añadir Objetos al Inventario
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#c4b8a8] absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={itemSearch}
                  onChange={(e) => setItemSearch(e.target.value)}
                  placeholder="Buscar Espada Larga, Armadura de Placas, Poción..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#26201b] border border-[#42372e] text-xs"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {ITEM_TYPE_FILTERS.map((ft) => (
                  <button
                    key={ft.id}
                    type="button"
                    onClick={() => setItemTypeFilter(ft.id)}
                    className={`px-2 py-1 rounded text-[10px] font-bold uppercase border ${
                      itemTypeFilter === ft.id
                        ? 'bg-[#e8c688] text-[#14100d] border-[#e8c688]'
                        : 'bg-[#26201b] border-[#42372e] text-[#c4b8a8]'
                    }`}
                  >
                    {ft.label}
                  </button>
                ))}
              </div>

              <div className="max-h-52 overflow-y-auto divide-y divide-[#42372e]">
                {filteredCatalog.map((item) => (
                  <div key={item.id} className="py-2 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <div className="font-bold text-[#faf6ee]">{item.name}</div>
                      <div className="text-[11px] text-[#c4b8a8]">
                        {item.notes} • {item.weight} lb
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => addItemToInventory(item.id)}
                      className="px-2.5 py-1 rounded bg-[#7cd4a6]/20 hover:bg-[#7cd4a6]/30 border border-[#7cd4a6]/50 text-[#7cd4a6] text-[10px] font-bold uppercase flex items-center gap-1 shrink-0"
                    >
                      <Plus className="w-3 h-3" /> Añadir
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PASO 6: QUÉ SIGUE (Resumen y Guardado) */}
        {currentStep.id === 'next' && (
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#faf6ee]">
              ¿Qué sigue? Revisa y Abre tu Hoja de Personaje
            </h3>
            <p className="text-xs text-[#c4b8a8]">
              Tu héroe está listo para entrar en campaña. Verifica el estado de auditoría en el panel derecho y guarda para abrir su hoja interactiva.
            </p>
            <div className="p-4 rounded-xl bg-[#14100d] border border-[#42372e] space-y-2 text-xs">
              <div>
                <span className="text-[#c4b8a8]">Personaje:</span>{' '}
                <strong className="text-[#faf6ee]">{draft.name || 'Sin nombre'}</strong> (Nivel {totalLevel})
              </div>
              <div>
                <span className="text-[#c4b8a8]">Trasfondo y Alineamiento:</span>{' '}
                <strong className="text-[#e8c688]">{selectedBg?.name}</strong> • {draft.alignment || 'Neutral Bueno'}
              </div>
              <div>
                <span className="text-[#c4b8a8]">Equipo y Riqueza:</span>{' '}
                <strong className="text-[#faf6ee]">{inventory.length} objetos</strong> ({totalWeightLb.toFixed(1)} lb) •{' '}
                <strong className="text-[#e8c688]">{totalGoldGP} PO</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={onSave}
              disabled={!canSave}
              className={`w-full py-3 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 ${
                canSave
                  ? 'bg-[#e8c688] hover:bg-[#f0d39c] text-[#14100d] shadow-lg'
                  : 'bg-[#14100d] text-[#c4b8a8]/40 cursor-not-allowed border border-[#42372e]'
              }`}
            >
              <UserCheck className="w-4 h-4" /> Guardar y Ver Hoja de Personaje
            </button>
          </div>
        )}
      </div>
    </div>
  );
}