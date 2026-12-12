import React, { useState } from 'react';
import { Dices, Edit3, RefreshCw, Save, Sparkles, X } from 'lucide-react';
import {
  generateRandomNpc,
  NPC_ABILITIES,
  NPC_APPEARANCES,
  NPC_BONDS,
  NPC_FIRST_NAMES,
  NPC_FLAWS,
  NPC_IDEALS_BY_ALIGNMENT,
  NPC_INTERACTION_TRAITS,
  NPC_MANNERISMS,
  NPC_ROLES,
  NPC_SURNAMES,
  NPC_TALENTS
} from '../../data/npcGeneratorData';
import { newId } from '../../lib/ids';

const ALIGNMENTS = ['LB', 'NB', 'CB', 'LN', 'N', 'CN', 'LM', 'NM', 'CM'];
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export default function NpcGeneratorPanel({ settlementNames = [], onSaveDirect, onEditInForm, onClose }) {
  const [npc, setNpc] = useState(() => generateRandomNpc());
  const [usefulKnowledge, setUsefulKnowledge] = useState('');

  const handleRerollAll = () => {
    setNpc((prev) =>
      generateRandomNpc({
        alignment: prev.alignment,
        location: prev.location
      })
    );
  };

  const handleRerollName = () => {
    setNpc((prev) => ({
      ...prev,
      name: `${pick(NPC_FIRST_NAMES)} ${pick(NPC_SURNAMES)}`
    }));
  };

  const handleRerollAbilities = () => {
    const highIdx = Math.floor(Math.random() * NPC_ABILITIES.length);
    let lowIdx = Math.floor(Math.random() * NPC_ABILITIES.length);
    if (lowIdx === highIdx) lowIdx = (highIdx + 1) % NPC_ABILITIES.length;
    setNpc((prev) => ({
      ...prev,
      highAbility: NPC_ABILITIES[highIdx].high,
      lowAbility: NPC_ABILITIES[lowIdx].low
    }));
  };

  const handleAlignmentChange = (newAlign) => {
    setNpc((prev) => ({
      ...prev,
      alignment: newAlign,
      ideal: pick(NPC_IDEALS_BY_ALIGNMENT[newAlign] || NPC_IDEALS_BY_ALIGNMENT.N)
    }));
  };

  const buildWikiEntry = () => {
    const locLink = npc.location ? ` Reside o actúa en [[${npc.location}]].` : '';
    const knowledgeText = usefulKnowledge.trim() ? ` Conocimiento útil: ${usefulKnowledge.trim()}.` : '';
    const autoSummary =
      `${npc.role} (${npc.alignment}).${locLink} ` +
      `Destaca por ${npc.appearance.toLowerCase()} y suele mostrarse ${npc.interactionTrait.toLowerCase()}.${knowledgeText}`;

    return {
      ...npc,
      id: newId('w'),
      category: 'npcs',
      summary: autoSummary
    };
  };

  return (
    <div className="bg-[#151922] border border-[#d4af37]/50 rounded-xl p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#2a3142]">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#d4af37] flex items-center gap-2">
            <Sparkles className="w-5 h-5" /> Generador de PNJ (DMG Cap. 4)
          </h3>
          <p className="text-xs text-[#9ca3af]">
            Tira todos los rasgos a la vez o vuelve a lanzar tablas individuales antes de guardarlo en tu Wiki.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRerollAll}
            className="px-3 py-1.5 rounded-lg bg-[#d4af37] hover:bg-[#e5c158] text-[#0d0f14] font-bold text-xs flex items-center gap-1.5"
          >
            <Dices className="w-4 h-4" /> Tirar Todo
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-[#9ca3af] hover:text-[#ece6d8]"
            title="Cerrar generador"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Identidad, Rol, Alineamiento y Ubicación */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-3.5 rounded-lg bg-[#0d0f14] border border-[#2a3142]">
        <div>
          <label className="block text-[10px] text-[#9ca3af] mb-1">Nombre del PNJ</label>
          <div className="flex gap-1">
            <input
              type="text"
              value={npc.name}
              onChange={(e) => setNpc({ ...npc, name: e.target.value })}
              className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs text-[#ece6d8]"
            />
            <button
              type="button"
              onClick={handleRerollName}
              className="px-2 rounded bg-[#1e2433] hover:bg-[#283044] text-[#d4af37]"
              title="Tirar otro nombre"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-[10px] text-[#9ca3af] mb-1">Ocupación / Rol</label>
          <div className="flex gap-1">
            <input
              type="text"
              value={npc.role}
              onChange={(e) => setNpc({ ...npc, role: e.target.value })}
              className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs text-[#ece6d8]"
            />
            <button
              type="button"
              onClick={() => setNpc({ ...npc, role: pick(NPC_ROLES) })}
              className="px-2 rounded bg-[#1e2433] hover:bg-[#283044] text-[#d4af37]"
              title="Tirar otro rol"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-[10px] text-[#9ca3af] mb-1">Alineamiento</label>
          <select
            value={npc.alignment}
            onChange={(e) => handleAlignmentChange(e.target.value)}
            className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs text-[#ece6d8]"
          >
            {ALIGNMENTS.map((al) => (
              <option key={al} value={al}>
                {al}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10px] text-[#9ca3af] mb-1">Asentamiento / Ubicación</label>
          <input
            type="text"
            list="npc-settlements-list"
            value={npc.location}
            onChange={(e) => setNpc({ ...npc, location: e.target.value })}
            placeholder="Ej. Oakhaven"
            className="w-full px-2.5 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs text-[#ece6d8]"
          />
          <datalist id="npc-settlements-list">
            {settlementNames.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
        </div>
      </div>

      {/* Tablas del Capítulo 4 del DMG */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <TraitCard
          label="Apariencia (d20)"
          value={npc.appearance}
          onReroll={() => setNpc({ ...npc, appearance: pick(NPC_APPEARANCES) })}
        />
        <TraitCard
          label="Rasgo de Interacción (d12)"
          value={npc.interactionTrait}
          onReroll={() => setNpc({ ...npc, interactionTrait: pick(NPC_INTERACTION_TRAITS) })}
        />
        <TraitCard
          label="Característica Alta / Baja (d6)"
          value={`Alta: ${npc.highAbility} | Baja: ${npc.lowAbility}`}
          onReroll={handleRerollAbilities}
        />
        <TraitCard
          label="Talento (d20)"
          value={npc.talent}
          onReroll={() => setNpc({ ...npc, talent: pick(NPC_TALENTS) })}
        />
        <TraitCard
          label="Manierismo (d20)"
          value={npc.mannerism}
          onReroll={() => setNpc({ ...npc, mannerism: pick(NPC_MANNERISMS) })}
        />
        <TraitCard
          label={`Ideal (${npc.alignment} — d6)`}
          value={npc.ideal}
          onReroll={() =>
            setNpc({
              ...npc,
              ideal: pick(NPC_IDEALS_BY_ALIGNMENT[npc.alignment] || NPC_IDEALS_BY_ALIGNMENT.N)
            })
          }
        />
        <TraitCard
          label="Vínculo (d10)"
          value={npc.bond}
          onReroll={() => setNpc({ ...npc, bond: pick(NPC_BONDS) })}
        />
        <TraitCard
          label="Defecto o Secreto (d12)"
          value={npc.flaw}
          onReroll={() => setNpc({ ...npc, flaw: pick(NPC_FLAWS) })}
        />
      </div>

      <div>
        <label className="block text-[11px] font-semibold text-[#9ca3af] mb-1">
          Conocimiento Útil o Gancho de Aventura (Opcional)
        </label>
        <input
          type="text"
          value={usefulKnowledge}
          onChange={(e) => setUsefulKnowledge(e.target.value)}
          placeholder="Ej. Conoce la entrada secreta a las catacumbas bajo el templo..."
          className="w-full px-3 py-2 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-xs text-[#ece6d8]"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
        <button
          type="button"
          onClick={() => onSaveDirect(buildWikiEntry())}
          className="flex-1 py-2.5 px-4 rounded-lg bg-[#d4af37] hover:bg-[#e5c158] text-[#0d0f14] font-bold text-xs flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" /> Guardar Directo en la Wiki
        </button>
        <button
          type="button"
          onClick={() => onEditInForm(buildWikiEntry())}
          className="flex-1 py-2.5 px-4 rounded-lg bg-[#1e2433] hover:bg-[#283044] border border-[#2a3142] text-[#ece6d8] font-bold text-xs flex items-center justify-center gap-2"
        >
          <Edit3 className="w-4 h-4 text-[#d4af37]" /> Pasar al Editor para Personalizar
        </button>
      </div>
    </div>
  );
}

function TraitCard({ label, value, onReroll }) {
  return (
    <div className="p-3 rounded-lg bg-[#0d0f14] border border-[#2a3142] flex items-start justify-between gap-2">
      <div>
        <span className="block text-[10px] uppercase tracking-wider text-[#d4af37] font-semibold mb-0.5">
          {label}
        </span>
        <span className="text-[#ece6d8] leading-snug">{value}</span>
      </div>
      <button
        type="button"
        onClick={onReroll}
        className="p-1.5 rounded bg-[#151922] hover:bg-[#1e2433] border border-[#2a3142] text-[#9ca3af] hover:text-[#d4af37] shrink-0"
        title="Volver a tirar este rasgo"
      >
        <RefreshCw className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}