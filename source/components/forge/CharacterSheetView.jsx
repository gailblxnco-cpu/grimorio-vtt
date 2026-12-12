import React, { useMemo, useState } from 'react';
import {
  Edit3,
  Heart,
  Moon,
  Shield,
  Sparkles,
  Sun,
  Swords
} from 'lucide-react';
import {
  ABILITY_KEYS,
  ABILITY_NAMES,
  BACKGROUNDS_2024,
  CLASSES_DATA,
  PROFICIENCY_BONUS,
  SPECIES_DATA,
  SPELLS_CATALOG
} from '../../data';
import { DEFAULT_CLASS_LOADOUT, SKILLS_2024 } from '../../data/skillsAndCombat';
import { formatMod, getAbilityModifier } from '../../logic';
import { EQUIPMENT_CATALOG } from '../../data/equipmentCatalog';

const HIT_DIE_MAX = { d6: 6, d8: 8, d10: 10, d12: 12 };

export default function CharacterSheetView({ draft, setDraft, validation, onSwitchToEdit }) {
  const [activeSubTab, setActiveSubTab] = useState('actions'); // 'actions' | 'spells' | 'features' | 'background' | 'notes'
  const [actionFilter, setActionFilter] = useState('ALL');
  const [hpDelta, setHpDelta] = useState(1);
  const [lastRoll, setLastRoll] = useState(null);

  const species = SPECIES_DATA.find((s) => s.id === draft.speciesId) || SPECIES_DATA[0];
  const primaryClass = CLASSES_DATA.find((c) => c.id === draft.primaryClassId) || CLASSES_DATA[0];
  const secondaryClass = CLASSES_DATA.find((c) => c.id === draft.secondaryClassId);
  const background = BACKGROUNDS_2024.find((b) => b.id === draft.backgroundId);
  const loadout = DEFAULT_CLASS_LOADOUT[primaryClass.id] || DEFAULT_CLASS_LOADOUT.guerrero;

  const lvl1 = Number(draft.primaryLevel || 1);
  const lvl2 = secondaryClass ? Number(draft.secondaryLevel || 0) : 0;
  const totalLevel = lvl1 + lvl2;
  const profBonus = PROFICIENCY_BONUS[Math.min(20, Math.max(1, totalLevel))];

  const finalStats = validation.finalStats;
  const mods = useMemo(() => {
    const map = {};
    ABILITY_KEYS.forEach((k) => {
      map[k] = getAbilityModifier(finalStats[k]);
    });
    return map;
  }, [finalStats]);

  // Cálculo oficial de PG Máximos (PHB 2024)
  const maxHP = useMemo(() => {
    const hd1 = HIT_DIE_MAX[primaryClass.hitDie] || 8;
    const avg1 = Math.floor(hd1 / 2) + 1;
    let total = hd1 + mods.CON + Math.max(0, lvl1 - 1) * (avg1 + mods.CON);

    if (secondaryClass && lvl2 > 0) {
      const hd2 = HIT_DIE_MAX[secondaryClass.hitDie] || 8;
      const avg2 = Math.floor(hd2 / 2) + 1;
      total += lvl2 * (avg2 + mods.CON);
    }
    if (species.id === 'enano') {
      total += totalLevel; // Dureza enana (+1 PG por nivel)
    }
    return Math.max(1, total);
  }, [primaryClass, secondaryClass, lvl1, lvl2, mods.CON, species.id, totalLevel]);

  const currentHP = draft.currentHP !== undefined ? draft.currentHP : maxHP;
  const tempHP = Number(draft.tempHP || 0);
  const heroicInspiration = Boolean(draft.heroicInspiration);

  // Cálculo de Clase de Armadura (CA)
  const armorClass = useMemo(() => {
    if (loadout.fixedAC) return loadout.fixedAC;
    if (loadout.acUnarmoredStat) {
      return 10 + mods.DES + mods[loadout.acUnarmoredStat];
    }
    return loadout.acBase + mods.DES;
  }, [loadout, mods]);

  // Competencias de Habilidades (Trasfondo + selección manual del jugador)
  const proficientSkills = useMemo(() => {
    const set = new Set(background?.skills || []);
    (draft.customSkills || []).forEach((sk) => set.add(sk));
    return set;
  }, [background, draft.customSkills]);

  const toggleSkillProficiency = (skillName) => {
    const current = new Set(draft.customSkills || []);
    if (current.has(skillName)) {
      current.delete(skillName);
    } else {
      current.add(skillName);
    }
    setDraft({ ...draft, customSkills: Array.from(current) });
  };

  const getSkillBonus = (skill) => {
    const base = mods[skill.stat];
    return proficientSkills.has(skill.name) ? base + profBonus : base;
  };

  const passivePerception = 10 + getSkillBonus(SKILLS_2024.find((s) => s.id === 'percepcion'));
  const passiveInvestigation = 10 + getSkillBonus(SKILLS_2024.find((s) => s.id === 'investigacion'));
  const passiveInsight = 10 + getSkillBonus(SKILLS_2024.find((s) => s.id === 'perspicacia'));

  // Tirador de dados D20
  const rollD20 = (label, bonus) => {
    const natural = Math.floor(Math.random() * 20) + 1;
    const total = natural + bonus;
    setLastRoll({
      label,
      natural,
      bonus,
      total,
      isCrit: natural === 20,
      isFumble: natural === 1
    });
  };

  const handleHeal = () => {
    const amount = Math.max(1, Number(hpDelta || 1));
    setDraft({ ...draft, currentHP: Math.min(maxHP, currentHP + amount) });
  };

  const handleDamage = () => {
    const amount = Math.max(1, Number(hpDelta || 1));
    let remaining = amount;
    let nextTemp = tempHP;
    if (nextTemp > 0) {
      const absorbed = Math.min(nextTemp, remaining);
      nextTemp -= absorbed;
      remaining -= absorbed;
    }
    setDraft({
      ...draft,
      tempHP: nextTemp,
      currentHP: Math.max(0, currentHP - remaining)
    });
  };

  const handleShortRest = () => {
    const hdMax = HIT_DIE_MAX[primaryClass.hitDie] || 8;
    const recovered = Math.max(1, Math.floor(hdMax / 2) + 1 + mods.CON);
    setDraft({ ...draft, currentHP: Math.min(maxHP, currentHP + recovered) });
    rollD20(`Descanso Corto (+${recovered} PG recuperados)`, 0);
  };

  const handleLongRest = () => {
    setDraft({
      ...draft,
      currentHP: maxHP,
      tempHP: 0,
      heroicInspiration: species.id === 'humano' ? true : heroicInspiration
    });
  };

  const weaponStatMod = mods[loadout.weapon.stat] || 0;
  const weaponAttackBonus = weaponStatMod + profBonus;
  const unarmedAttackBonus = mods.FUE + profBonus;

  const knownSpells = useMemo(() => {
    return (draft.spells || [])
      .map((name) => SPELLS_CATALOG.find((s) => s.name === name))
      .filter(Boolean);
  }, [draft.spells]);

  const classLine = secondaryClass
    ? `${species.name} • ${primaryClass.name} ${lvl1} / ${secondaryClass.name} ${lvl2}`
    : `${species.name} • ${primaryClass.name} ${lvl1}`;

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      {/* =========================================================
          CABECERA DE PERSONAJE (Retrato, Nivel, Descansos y Editar)
          ========================================================= */}
      <div className="bg-[#14100d] border border-[#42372e] rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#e8c688] to-[#8c6229] text-[#14100d] font-serif text-2xl font-bold flex items-center justify-center shrink-0 shadow-lg">
            {(draft.name || 'H').slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="font-serif text-2xl font-bold text-[#faf6ee]">
                {draft.name || 'Héroe sin nombre'}
              </h2>
              <button
                type="button"
                onClick={onSwitchToEdit}
                className="px-2.5 py-1 rounded bg-[#26201b] hover:bg-[#312923] border border-[#42372e] text-[10px] font-bold uppercase tracking-wider text-[#e8c688] flex items-center gap-1"
              >
                <Edit3 className="w-3 h-3" /> Gestionar / Editar
              </button>
            </div>
            <div className="text-xs text-[#c4b8a8] mt-0.5">{classLine}</div>
            <div className="mt-1.5 flex items-center gap-2 text-[10px] text-[#c4b8a8]">
              <span>NV. {totalLevel}</span>
              <div className="w-36 h-1.5 rounded-full bg-[#26201b] overflow-hidden">
                <div className="h-full bg-[#e8c688]" style={{ width: `${Math.min(100, (totalLevel / 20) * 100)}%` }} />
              </div>
              <span>{totalLevel < 20 ? `NV. ${totalLevel + 1}` : 'MAX'}</span>
            </div>
          </div>
        </div>

        {/* Botones de Descanso Corto / Largo */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleShortRest}
            className="px-3.5 py-2 rounded-lg bg-[#26201b] hover:bg-[#312923] border border-[#42372e] text-xs font-bold uppercase tracking-wider text-[#faf6ee] flex items-center gap-1.5"
          >
            <Sun className="w-3.5 h-3.5 text-[#e8c688]" /> Descanso Corto
          </button>
          <button
            type="button"
            onClick={handleLongRest}
            className="px-3.5 py-2 rounded-lg bg-[#26201b] hover:bg-[#312923] border border-[#42372e] text-xs font-bold uppercase tracking-wider text-[#faf6ee] flex items-center gap-1.5"
          >
            <Moon className="w-3.5 h-3.5 text-[#e8c688]" /> Descanso Largo
          </button>
        </div>
      </div>

      {/* =========================================================
          FILA SUPERIOR: 6 ATRIBUTOS + COMPETENCIA + VELOCIDAD + PG
          ========================================================= */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3">
        {/* Las 6 Cajas de Característica */}
        <div className="xl:col-span-6 grid grid-cols-3 sm:grid-cols-6 gap-2">
          {ABILITY_KEYS.map((k) => {
            const mod = mods[k];
            const score = finalStats[k];
            return (
              <button
                key={k}
                type="button"
                onClick={() => rollD20(`Prueba de ${ABILITY_NAMES[k]}`, mod)}
                className="group bg-[#26201b] hover:bg-[#312923] border-2 border-[#42372e] hover:border-[#e8c688] rounded-xl p-2 flex flex-col items-center justify-between transition-all"
                title={`Tirar 1d20 ${formatMod(mod)}`}
              >
                <span className="text-[9px] font-bold uppercase tracking-wider text-[#c4b8a8] group-hover:text-[#e8c688]">
                  {ABILITY_NAMES[k]}
                </span>
                <span className="text-2xl font-extrabold text-[#faf6ee] my-1">
                  {formatMod(mod)}
                </span>
                <span className="px-3 py-0.5 rounded-full bg-[#14100d] border border-[#42372e] text-xs font-bold text-[#e8c688]">
                  {score}
                </span>
              </button>
            );
          })}
        </div>

        {/* Competencia, Velocidad e Inspiración Heroica */}
        <div className="xl:col-span-2 grid grid-cols-3 gap-2">
          <div className="bg-[#26201b] border-2 border-[#42372e] rounded-xl p-2 flex flex-col items-center justify-between text-center">
            <span className="text-[9px] font-bold uppercase tracking-wider text-[#c4b8a8]">Competencia</span>
            <span className="text-xl font-extrabold text-[#e8c688]">{formatMod(profBonus)}</span>
            <span className="text-[9px] font-bold uppercase text-[#c4b8a8]">Bono</span>
          </div>
          <div className="bg-[#26201b] border-2 border-[#42372e] rounded-xl p-2 flex flex-col items-center justify-between text-center">
            <span className="text-[9px] font-bold uppercase tracking-wider text-[#c4b8a8]">Caminando</span>
            <span className="text-xl font-extrabold text-[#faf6ee]">{species.speed} ft.</span>
            <span className="text-[9px] font-bold uppercase text-[#c4b8a8]">Velocidad</span>
          </div>
          <button
            type="button"
            onClick={() => setDraft({ ...draft, heroicInspiration: !heroicInspiration })}
            className={`border-2 rounded-xl p-2 flex flex-col items-center justify-between text-center transition-all ${
              heroicInspiration
                ? 'bg-[#e8c688]/20 border-[#e8c688]'
                : 'bg-[#26201b] border-[#42372e] hover:border-[#e8c688]/50'
            }`}
          >
            <Sparkles className={`w-5 h-5 mt-1 ${heroicInspiration ? 'text-[#e8c688]' : 'text-[#c4b8a8]/40'}`} />
            <span className="text-[9px] font-bold uppercase leading-tight text-[#faf6ee]">
              Inspiración Heroica
            </span>
          </button>
        </div>

        {/* Panel de Puntos de Golpe (PG) */}
        <div className="xl:col-span-4 bg-[#26201b] border-2 border-[#42372e] rounded-xl p-2.5 flex items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={handleHeal}
              className="px-2.5 py-1 rounded bg-[#7cd4a6]/15 hover:bg-[#7cd4a6]/25 border border-[#7cd4a6]/50 text-[10px] font-bold uppercase text-[#7cd4a6]"
            >
              Curar
            </button>
            <input
              type="number"
              min={1}
              value={hpDelta}
              onChange={(e) => setHpDelta(e.target.value)}
              className="w-16 text-center py-0.5 rounded bg-[#14100d] border border-[#42372e] text-xs font-bold text-[#faf6ee]"
            />
            <button
              type="button"
              onClick={handleDamage}
              className="px-2.5 py-1 rounded bg-[#f28b82]/15 hover:bg-[#f28b82]/25 border border-[#f28b82]/50 text-[10px] font-bold uppercase text-[#f28b82]"
            >
              Dañar
            </button>
          </div>

          <div className="flex-1 text-center">
            <div className="flex items-center justify-center gap-3 text-[10px] font-bold uppercase text-[#c4b8a8]">
              <span>Actual</span>
              <span>Máx</span>
            </div>
            <div className="text-2xl font-extrabold text-[#faf6ee] my-0.5">
              {currentHP} <span className="text-[#c4b8a8] font-normal">/</span> {maxHP}
            </div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#e8c688] flex items-center justify-center gap-1">
              <Heart className="w-3 h-3" /> Puntos de Golpe
            </div>
          </div>

          <div className="text-center border-l border-[#42372e] pl-3">
            <span className="block text-[10px] font-bold uppercase text-[#c4b8a8]">Temp</span>
            <input
              type="number"
              min={0}
              value={tempHP}
              onChange={(e) => setDraft({ ...draft, tempHP: Math.max(0, Number(e.target.value)) })}
              className="w-12 mt-1 text-center py-1 rounded bg-[#14100d] border border-[#42372e] text-sm font-bold text-[#e8c688]"
            />
          </div>
        </div>
      </div>

      {/* =========================================================
          CUERPO PRINCIPAL DE 3 COLUMNAS (Estilo D&D Beyond)
          ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* COLUMNA 1 (Izquierda): Salvaciones, Sentidos y Competencias */}
        <div className="lg:col-span-3 space-y-4">
          {/* Tiradas de Salvación */}
          <div className="bg-[#26201b] border-2 border-[#42372e] rounded-xl p-3.5 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {ABILITY_KEYS.map((k) => {
                const isProf = primaryClass.saves.includes(k);
                const saveBonus = mods[k] + (isProf ? profBonus : 0);
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => rollD20(`Salvación de ${ABILITY_NAMES[k]}`, saveBonus)}
                    className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#14100d] hover:bg-[#312923] border border-[#42372e] text-xs transition-colors"
                  >
                    <span className="flex items-center gap-1.5 font-bold text-[#c4b8a8]">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isProf ? 'bg-[#e8c688]' : 'border border-[#c4b8a8]/50'
                        }`}
                      />
                      {k}
                    </span>
                    <span className="font-bold text-[#faf6ee] px-1.5 py-0.5 rounded bg-[#26201b]">
                      {formatMod(saveBonus)}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="text-center text-[10px] font-bold uppercase tracking-wider text-[#e8c688] pt-1 border-t border-[#42372e]">
              Tiradas de Salvación
            </div>
          </div>

          {/* Sentidos Pasivos */}
          <div className="bg-[#26201b] border-2 border-[#42372e] rounded-xl p-3.5 space-y-2">
            {[
              { label: 'Percepción Pasiva', val: passivePerception },
              { label: 'Investigación Pasiva', val: passiveInvestigation },
              { label: 'Perspicacia Pasiva', val: passiveInsight }
            ].map((s) => (
              <div
                key={s.label}
                className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg bg-[#14100d] border border-[#42372e]"
              >
                <span className="w-7 h-7 rounded-full bg-[#26201b] border border-[#e8c688]/40 flex items-center justify-center text-xs font-extrabold text-[#e8c688]">
                  {s.val}
                </span>
                <span className="text-[11px] font-bold uppercase text-[#faf6ee]">{s.label}</span>
              </div>
            ))}
            <div className="text-center text-[10px] font-bold uppercase tracking-wider text-[#e8c688] pt-1 border-t border-[#42372e]">
              Sentidos
            </div>
          </div>

          {/* Competencias y Entrenamiento */}
          <div className="bg-[#26201b] border-2 border-[#42372e] rounded-xl p-3.5 space-y-2.5 text-xs">
            <div>
              <div className="text-[10px] font-bold uppercase text-[#c4b8a8]">Armadura</div>
              <div className="text-[#faf6ee]">{loadout.armorProf}</div>
            </div>
            <div className="pt-2 border-t border-[#42372e]">
              <div className="text-[10px] font-bold uppercase text-[#c4b8a8]">Armas</div>
              <div className="text-[#faf6ee]">{loadout.weaponProf}</div>
            </div>
            <div className="pt-2 border-t border-[#42372e]">
              <div className="text-[10px] font-bold uppercase text-[#c4b8a8]">Dote de Origen (2024)</div>
              <div className="text-[#e8c688] font-semibold">{background?.originFeat || 'Ninguna'}</div>
            </div>
            <div className="pt-2 border-t border-[#42372e]">
              <div className="text-[10px] font-bold uppercase text-[#c4b8a8]">Idiomas</div>
              <div className="text-[#faf6ee]">Común + 2 idiomas de campaña</div>
            </div>
            <div className="text-center text-[10px] font-bold uppercase tracking-wider text-[#e8c688] pt-1 border-t border-[#42372e]">
              Competencias y Entrenamiento
            </div>
          </div>
        </div>

        {/* COLUMNA 2 (Central): Las 18 Habilidades */}
        <div className="lg:col-span-4 bg-[#26201b] border-2 border-[#42372e] rounded-xl p-3.5">
          <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-[#c4b8a8] pb-2 border-b border-[#42372e]">
            <span>Comp. / Atrib. / Habilidad</span>
            <span>Bono</span>
          </div>

          <div className="divide-y divide-[#42372e]/60">
            {SKILLS_2024.map((sk) => {
              const isProf = proficientSkills.has(sk.name);
              const bonus = getSkillBonus(sk);
              return (
                <div key={sk.id} className="py-1.5 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <button
                      type="button"
                      onClick={() => toggleSkillProficiency(sk.name)}
                      title="Alternar competencia"
                      className={`w-3 h-3 rounded-full shrink-0 transition-colors ${
                        isProf ? 'bg-[#e8c688]' : 'border border-[#c4b8a8]/50 hover:border-[#e8c688]'
                      }`}
                    />
                    <span className="text-[10px] font-bold text-[#c4b8a8] w-7 shrink-0">{sk.stat}</span>
                    <button
                      type="button"
                      onClick={() => rollD20(`Habilidad: ${sk.name}`, bonus)}
                      className="text-[#faf6ee] hover:text-[#e8c688] truncate text-left font-medium"
                    >
                      {sk.name}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => rollD20(`Habilidad: ${sk.name}`, bonus)}
                    className="px-2 py-0.5 rounded bg-[#14100d] hover:bg-[#e8c688] hover:text-[#14100d] border border-[#42372e] font-bold text-[#faf6ee] text-xs shrink-0 transition-colors"
                  >
                    {formatMod(bonus)}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="text-center text-[10px] font-bold uppercase tracking-wider text-[#e8c688] pt-2 mt-1 border-t border-[#42372e]">
            Habilidades (Clic en círculo = Competencia)
          </div>
        </div>

        {/* COLUMNA 3 (Derecha): Iniciativa, CA, Defensas y Panel de Pestañas */}
        <div className="lg:col-span-5 space-y-4">
          {/* Fila superior: Iniciativa, CA, Defensas y Condiciones */}
          <div className="grid grid-cols-12 gap-2.5">
            <button
              type="button"
              onClick={() => rollD20('Iniciativa', mods.DES)}
              className="col-span-3 bg-[#26201b] hover:bg-[#312923] border-2 border-[#42372e] hover:border-[#e8c688] rounded-xl p-2.5 flex flex-col items-center justify-center transition-all"
            >
              <span className="text-[9px] font-bold uppercase text-[#c4b8a8]">Iniciativa</span>
              <span className="text-2xl font-extrabold text-[#faf6ee] mt-1">{formatMod(mods.DES)}</span>
            </button>

            <div className="col-span-3 bg-[#26201b] border-2 border-[#42372e] rounded-xl p-2.5 flex flex-col items-center justify-center">
              <span className="text-[9px] font-bold uppercase text-[#c4b8a8]">Armadura</span>
              <span className="text-2xl font-extrabold text-[#e8c688] mt-0.5">{armorClass}</span>
              <span className="text-[9px] font-bold uppercase text-[#c4b8a8]">Clase</span>
            </div>

            <div className="col-span-6 bg-[#26201b] border-2 border-[#42372e] rounded-xl p-2.5 flex flex-col justify-between text-xs">
              <div>
                <div className="text-[9px] font-bold uppercase text-[#c4b8a8]">Defensas y Condiciones</div>
                <div className="text-[11px] text-[#faf6ee] mt-1">
                  {species.id === 'enano'
                    ? 'Resistencia: Veneno'
                    : species.id === 'aasimar'
                      ? 'Resistencia: Necrótico y Radiante'
                      : 'Sin resistencias activas'}
                </div>
              </div>
              <div className="text-[10px] text-[#7cd4a6] font-semibold">Estado: Saludable</div>
            </div>
          </div>

          {/* Contenedor Principal de Pestañas (Acciones, Conjuros, Rasgos, Trasfondo, Notas) */}
          <div className="bg-[#26201b] border-2 border-[#42372e] rounded-xl overflow-hidden">
            <div className="flex flex-wrap border-b border-[#42372e] bg-[#14100d] px-2 pt-2 gap-1">
              {[
                { id: 'actions', label: 'Acciones' },
                { id: 'spells', label: `Conjuros (${knownSpells.length})` },
                { id: 'features', label: 'Rasgos' },
                { id: 'background', label: 'Trasfondo' },
                { id: 'notes', label: 'Notas' }
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveSubTab(t.id)}
                  className={`px-3 py-2 text-[11px] font-bold uppercase tracking-wider border-b-2 transition-colors ${
                    activeSubTab === t.id
                      ? 'border-[#e8c688] text-[#e8c688]'
                      : 'border-transparent text-[#c4b8a8] hover:text-[#faf6ee]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-4 space-y-4 text-xs">
              {/* PESTAÑA 1: ACCIONES */}
              {activeSubTab === 'actions' && (
                <>
                  <div className="flex flex-wrap gap-1.5">
                    {['ALL', 'ATAQUE', 'ACCIÓN', 'ADICIONAL', 'REACCIÓN'].map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setActionFilter(f)}
                        className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase ${
                          actionFilter === f
                            ? 'bg-[#e8c688] text-[#14100d]'
                            : 'bg-[#14100d] text-[#c4b8a8] hover:text-[#faf6ee]'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>

                  {(actionFilter === 'ALL' || actionFilter === 'ATAQUE') && (
                    <div className="space-y-2">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#e8c688]">
                        Ataques • Ataques por Acción: {primaryClass.id === 'guerrero' && lvl1 >= 5 ? 2 : 1}
                      </div>

                      {/* Arma Principal de Clase */}
                      <div className="p-2.5 rounded-lg bg-[#14100d] border border-[#42372e] flex items-center justify-between gap-2">
                        <div>
                          <div className="font-bold text-sm text-[#faf6ee] flex items-center gap-1.5">
                            <Swords className="w-3.5 h-3.5 text-[#e8c688]" />
                            {loadout.weapon.name}
                          </div>
                          <div className="text-[11px] text-[#c4b8a8]">{loadout.weapon.notes}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => rollD20(`Ataque: ${loadout.weapon.name}`, weaponAttackBonus)}
                            className="px-2.5 py-1 rounded bg-[#26201b] hover:bg-[#e8c688] hover:text-[#14100d] border border-[#e8c688]/50 font-bold text-[#e8c688]"
                          >
                            {formatMod(weaponAttackBonus)}
                          </button>
                          <span className="px-2 py-1 rounded bg-[#26201b] font-mono text-[#faf6ee]">
                            {loadout.weapon.die}
                            {weaponStatMod !== 0 ? formatMod(weaponStatMod) : ''}
                          </span>
                        </div>
                      </div>

                      {/* Golpe Desarmado */}
                      <div className="p-2.5 rounded-lg bg-[#14100d] border border-[#42372e] flex items-center justify-between gap-2">
                        <div>
                          <div className="font-bold text-sm text-[#faf6ee]">Golpe Desarmado</div>
                          <div className="text-[11px] text-[#c4b8a8]">Daño, Agarrar o Empujar (CD {8 + profBonus + mods.FUE})</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => rollD20('Golpe Desarmado', unarmedAttackBonus)}
                            className="px-2.5 py-1 rounded bg-[#26201b] hover:bg-[#e8c688] hover:text-[#14100d] border border-[#e8c688]/50 font-bold text-[#e8c688]"
                          >
                            {formatMod(unarmedAttackBonus)}
                          </button>
                          <span className="px-2 py-1 rounded bg-[#26201b] font-mono text-[#faf6ee]">
                            {Math.max(1, 1 + mods.FUE)} contundente
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {(actionFilter === 'ALL' || actionFilter === 'ACCIÓN') && (
                    <div className="pt-2 border-t border-[#42372e] space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#e8c688]">
                        Acciones en Combate
                      </div>
                      <p className="text-[#c4b8a8] leading-relaxed">
                        Atacar, Correr, Destrabarse, Esquivar, Ayudar, Esconderse, Influir, Magia, Preparar, Buscar, Estudiar, Utilizar.
                      </p>
                    </div>
                  )}

                  {(actionFilter === 'ALL' || actionFilter === 'REACCIÓN') && (
                    <div className="pt-2 border-t border-[#42372e] space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#e8c688]">
                        Reacciones
                      </div>
                      <p className="text-[#c4b8a8]">
                        <strong className="text-[#faf6ee]">Ataque de Oportunidad:</strong> cuando una criatura hostil sale de tu alcance.
                      </p>
                    </div>
                  )}
                </>
              )}

              {/* PESTAÑA 2: CONJUROS */}
              {activeSubTab === 'spells' && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] text-[#c4b8a8]">
                    <span>Nivel máximo de espacio oficial:</span>
                    <strong className="text-[#e8c688]">Nivel {validation.maxSpellLevel}</strong>
                  </div>
                  {knownSpells.length === 0 ? (
                    <p className="text-[#c4b8a8] py-4 text-center">
                      No hay conjuros preparados. Pulsa <strong>Gestionar / Editar</strong> para añadir conjuros al grimorio.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {knownSpells.map((sp) => (
                        <div
                          key={sp.name}
                          className="p-2.5 rounded-lg bg-[#14100d] border border-[#42372e] flex items-center justify-between"
                        >
                          <div>
                            <div className="font-bold text-[#faf6ee]">{sp.name}</div>
                            <div className="text-[11px] text-[#c4b8a8]">{sp.school}</div>
                          </div>
                          <span className="px-2 py-0.5 rounded bg-[#26201b] text-[#e8c688] font-mono text-[11px]">
                            {sp.level === 0 ? 'Truco' : `Nivel ${sp.level}`}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* PESTAÑA 3: RASGOS DE ESPECIE Y CLASE */}
              {activeSubTab === 'features' && (
                <div className="space-y-3">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#e8c688] mb-1">
                      Rasgos de Especie: {species.name} (PHB 2024)
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-[#faf6ee]">
                      {(species.traits2024 || []).map((t, i) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-[#42372e]">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#e8c688] mb-1">
                      Clase: {primaryClass.name} (Nivel {lvl1})
                    </div>
                    <p className="text-[#c4b8a8]">{primaryClass.desc}</p>
                  </div>
                </div>
              )}

              {/* PESTAÑA 4: TRASFONDO */}
              {activeSubTab === 'background' && background && (
                <div className="space-y-2">
                  <div className="font-serif text-lg font-bold text-[#faf6ee]">{background.name}</div>
                  <div className="text-[#e8c688] font-semibold">
                    Dote de Origen: {background.originFeat}
                  </div>
                  <div className="text-[#c4b8a8]">
                    Habilidades otorgadas: <strong className="text-[#faf6ee]">{background.skills.join(', ')}</strong>
                  </div>
                  <div className="text-[#c4b8a8]">
                    Atributos permitidos (2024): {background.allowedStats.join(', ')}
                  </div>
                </div>
              )}

              {/* PESTAÑA 5: NOTAS */}
              {activeSubTab === 'notes' && (
                <div className="space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#e8c688]">
                    Historia y Vínculos de Campaña
                  </div>
                  <p className="text-[#faf6ee] whitespace-pre-wrap leading-relaxed">
                    {draft.notes || 'Sin notas registradas todavía.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          BANDEJA FLOTANTE DE RESULTADO DE DADO (d20)
          ========================================================= */}
      {lastRoll && (
        <div className="fixed bottom-5 left-5 z-50 bg-[#14100d] border-2 border-[#e8c688] rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-4">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center font-extrabold text-xl ${
              lastRoll.isCrit
                ? 'bg-[#7cd4a6] text-[#14100d]'
                : lastRoll.isFumble
                  ? 'bg-[#f28b82] text-[#14100d]'
                  : 'bg-[#e8c688] text-[#14100d]'
            }`}
          >
            {lastRoll.total}
          </div>
          <div>
            <div className="text-xs font-bold text-[#faf6ee]">{lastRoll.label}</div>
            <div className="text-[11px] text-[#c4b8a8]">
              d20 ({lastRoll.natural}) {lastRoll.bonus !== 0 ? formatMod(lastRoll.bonus) : ''}
              {lastRoll.isCrit && <span className="ml-2 text-[#7cd4a6] font-bold">¡CRÍTICO!</span>}
              {lastRoll.isFumble && <span className="ml-2 text-[#f28b82] font-bold">¡PIFIA!</span>}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setLastRoll(null)}
            className="text-xs text-[#c4b8a8] hover:text-[#faf6ee] ml-2"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}