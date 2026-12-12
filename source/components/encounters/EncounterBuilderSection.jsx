import React, { useMemo, useState } from 'react';
import { Plus, Skull, Users } from 'lucide-react';
import { SRD_MONSTERS } from '../../data';
import { calculateEncounterStats } from '../../logic';
import { newId } from '../../lib/ids';

export default function EncounterBuilderSection({ strictMode, characters }) {
  const [partyMembers, setPartyMembers] = useState([
    { id: 'pm-1', name: 'Aventurero 1', level: 5 },
    { id: 'pm-2', name: 'Aventurero 2', level: 5 },
    { id: 'pm-3', name: 'Aventurero 3', level: 5 },
    { id: 'pm-4', name: 'Aventurero 4', level: 5 }
  ]);
  const [encounterMonsters, setEncounterMonsters] = useState([
    { uid: 'm-1', name: 'Oso Lechuza', cr: 3, crLabel: '3', xp: 700, count: 2 }
  ]);
  const [selectedMonsterId, setSelectedMonsterId] = useState('trol');
  const [customMonster, setCustomMonster] = useState({ name: '', cr: 2, xp: 450 });

  const handleImportPartyFromForge = () => {
    if (characters.length === 0) return;
    setPartyMembers(
      characters.map((c) => ({
        id: c.id,
        name: c.name,
        level: Number(c.primaryLevel || 1) + (c.secondaryClassId ? Number(c.secondaryLevel || 0) : 0)
      }))
    );
  };

  const encounterStats = useMemo(
    () => calculateEncounterStats(partyMembers, encounterMonsters),
    [partyMembers, encounterMonsters]
  );

  const handleAddSrdMonster = () => {
    const m = SRD_MONSTERS.find((x) => x.id === selectedMonsterId);
    if (!m) return;
    const existing = encounterMonsters.find((em) => em.name === m.name);
    if (existing) {
      setEncounterMonsters(
        encounterMonsters.map((em) => (em.name === m.name ? { ...em, count: em.count + 1 } : em))
      );
    } else {
      setEncounterMonsters([
        ...encounterMonsters,
        { uid: newId('m'), name: m.name, cr: m.cr, crLabel: m.crLabel, xp: m.xp, count: 1 }
      ]);
    }
  };

  const handleAddCustomMonster = () => {
    if (!customMonster.name.trim()) return;
    setEncounterMonsters([
      ...encounterMonsters,
      {
        uid: newId('mc'),
        name: customMonster.name,
        cr: Number(customMonster.cr),
        crLabel: String(customMonster.cr),
        xp: Number(customMonster.xp),
        count: 1
      }
    ]);
    setCustomMonster({ name: '', cr: 2, xp: 450 });
  };

  return (
    <section className="space-y-4">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#2a3142]">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#d4af37]">
            Diseñador y Validador de Encuentros (DMG Cap. 3)
          </h2>
          <p className="text-xs text-[#9ca3af]">
            Calcula umbrales de PX, multiplicadores por cantidad/tamaño de grupo y riesgos por Valor de Desafío (CR).
          </p>
        </div>
        {characters.length > 0 && (
          <button
            onClick={handleImportPartyFromForge}
            className="px-3.5 py-2 rounded-lg bg-[#1e2433] hover:bg-[#283044] border border-[#d4af37]/50 text-xs font-semibold text-[#d4af37] flex items-center gap-1.5 self-start"
          >
            <Users className="w-4 h-4" /> Importar Héroes de la Forja ({characters.length})
          </button>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Grupo de Aventureros */}
        <div className="lg:col-span-4 bg-[#151922] border border-[#2a3142] rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-[#ece6d8]">Grupo de Aventureros ({partyMembers.length})</h3>
            <button
              onClick={() =>
                setPartyMembers([
                  ...partyMembers,
                  { id: newId('pm'), name: `PJ ${partyMembers.length + 1}`, level: 5 }
                ])
              }
              className="text-xs text-[#d4af37] hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Añadir PJ
            </button>
          </div>

          <div className="space-y-2 max-h-56 overflow-y-auto">
            {partyMembers.map((pm) => (
              <div key={pm.id} className="flex items-center gap-2 bg-[#0d0f14] p-2 rounded-lg border border-[#2a3142]">
                <input
                  type="text"
                  value={pm.name}
                  onChange={(e) =>
                    setPartyMembers(partyMembers.map((p) => (p.id === pm.id ? { ...p, name: e.target.value } : p)))
                  }
                  className="flex-1 min-w-0 bg-transparent text-xs text-[#ece6d8] focus:outline-none"
                />
                <span className="text-[10px] text-[#9ca3af]">Nv.</span>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={pm.level}
                  onChange={(e) =>
                    setPartyMembers(
                      partyMembers.map((p) =>
                        p.id === pm.id ? { ...p, level: Math.max(1, Math.min(20, Number(e.target.value))) } : p
                      )
                    )
                  }
                  className="w-12 bg-[#151922] border border-[#2a3142] rounded px-1.5 py-0.5 text-xs text-center"
                />
                <button
                  onClick={() => setPartyMembers(partyMembers.filter((p) => p.id !== pm.id))}
                  className="text-[#ef4444] hover:text-red-300 px-1"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          {/* Umbrales del Grupo */}
          <div className="pt-2 border-t border-[#2a3142] grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 rounded bg-[#0d0f14] border border-[#2a3142]">
              <span className="text-[#10b981] block text-[10px]">Fácil</span>
              <strong>{encounterStats.thresholds.easy.toLocaleString()} PX</strong>
            </div>
            <div className="p-2 rounded bg-[#0d0f14] border border-[#2a3142]">
              <span className="text-blue-400 block text-[10px]">Medio</span>
              <strong>{encounterStats.thresholds.medium.toLocaleString()} PX</strong>
            </div>
            <div className="p-2 rounded bg-[#0d0f14] border border-[#2a3142]">
              <span className="text-amber-400 block text-[10px]">Difícil</span>
              <strong>{encounterStats.thresholds.hard.toLocaleString()} PX</strong>
            </div>
            <div className="p-2 rounded bg-[#0d0f14] border border-[#2a3142]">
              <span className="text-[#ef4444] block text-[10px]">Mortal</span>
              <strong>{encounterStats.thresholds.deadly.toLocaleString()} PX</strong>
            </div>
          </div>
        </div>

        {/* Selección de Monstruos y Resultado */}
        <div className="lg:col-span-8 bg-[#151922] border border-[#2a3142] rounded-xl p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Añadir desde Bestiario SRD */}
            <div className="p-3 rounded-lg bg-[#0d0f14] border border-[#2a3142] space-y-2">
              <label className="block text-[11px] font-semibold text-[#d4af37]">Bestiario SRD Integrado</label>
              <div className="flex gap-2">
                <select
                  value={selectedMonsterId}
                  onChange={(e) => setSelectedMonsterId(e.target.value)}
                  className="flex-1 min-w-0 px-2 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
                >
                  {SRD_MONSTERS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} (CR {m.crLabel} • {m.xp} PX)
                    </option>
                  ))}
                </select>
                <button
                  onClick={handleAddSrdMonster}
                  className="px-3 py-1.5 rounded bg-[#d4af37] text-[#0d0f14] font-bold text-xs"
                >
                  + Añadir
                </button>
              </div>
            </div>

            {/* Añadir Monstruo Personalizado */}
            <div className="p-3 rounded-lg bg-[#0d0f14] border border-[#2a3142] space-y-2">
              <label className="block text-[11px] font-semibold text-[#9ca3af]">Monstruo Personalizado</label>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  placeholder="Nombre"
                  value={customMonster.name}
                  onChange={(e) => setCustomMonster({ ...customMonster, name: e.target.value })}
                  className="flex-1 min-w-0 px-2 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs"
                />
                <input
                  type="number"
                  placeholder="CR"
                  value={customMonster.cr}
                  onChange={(e) => setCustomMonster({ ...customMonster, cr: Number(e.target.value) })}
                  className="w-14 px-2 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs text-center"
                  title="Valor de Desafío (CR)"
                />
                <input
                  type="number"
                  placeholder="PX"
                  value={customMonster.xp}
                  onChange={(e) => setCustomMonster({ ...customMonster, xp: Number(e.target.value) })}
                  className="w-16 px-2 py-1.5 rounded bg-[#151922] border border-[#2a3142] text-xs text-center"
                  title="Puntos de Experiencia"
                />
                <button
                  onClick={handleAddCustomMonster}
                  className="px-2.5 py-1.5 rounded bg-[#1e2433] hover:bg-[#2a3347] text-[#d4af37] font-bold text-xs"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Lista de Monstruos en el Encuentro */}
          <div className="space-y-1.5">
            {encounterMonsters.map((m) => (
              <div
                key={m.uid}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-xs"
              >
                <div>
                  <strong className="text-[#ece6d8]">{m.name}</strong>{' '}
                  <span className="text-[#9ca3af]">
                    (CR {m.crLabel} • {m.xp.toLocaleString()} PX c/u)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setEncounterMonsters(
                        encounterMonsters
                          .map((x) => (x.uid === m.uid ? { ...x, count: x.count - 1 } : x))
                          .filter((x) => x.count > 0)
                      )
                    }
                    className="w-6 h-6 rounded bg-[#151922] border border-[#2a3142] font-bold"
                  >
                    -
                  </button>
                  <span className="font-mono font-bold w-6 text-center">{m.count}</span>
                  <button
                    onClick={() =>
                      setEncounterMonsters(
                        encounterMonsters.map((x) => (x.uid === m.uid ? { ...x, count: x.count + 1 } : x))
                      )
                    }
                    className="w-6 h-6 rounded bg-[#151922] border border-[#2a3142] font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Evaluación Final del Encuentro */}
          <div className="p-4 rounded-xl bg-[#0d0f14] border border-[#2a3142] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 text-xs">
              <div>
                PX Base: <strong className="text-[#ece6d8]">{encounterStats.rawXp.toLocaleString()} PX</strong> • Multiplicador Oficial:{' '}
                <strong className="text-[#d4af37]">×{encounterStats.multiplier}</strong>
              </div>
              <div className="text-sm">
                PX Ajustados (Dificultad):{' '}
                <strong className="text-lg text-[#d4af37] font-mono">
                  {encounterStats.adjustedXp.toLocaleString()} PX
                </strong>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase tracking-wider text-[#9ca3af] block">Clasificación DMG</span>
              <span
                className={`inline-block px-3 py-1 rounded-lg font-bold text-sm ${
                  encounterStats.difficulty === 'Mortal'
                    ? 'bg-[#ef4444]/20 text-[#ef4444] border border-[#ef4444]'
                    : encounterStats.difficulty === 'Difícil'
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500'
                    : 'bg-[#10b981]/20 text-[#10b981] border border-[#10b981]'
                }`}
              >
                {encounterStats.difficulty}
              </span>
            </div>
          </div>

          {/* Alertas del Cap. 3 del DMG */}
          {encounterStats.alerts.length > 0 && (
            <div className="p-3.5 rounded-xl bg-[#1e1518] border border-[#ef4444] space-y-1.5">
              <div className="text-xs font-bold text-[#ef4444] flex items-center gap-1.5">
                <Skull className="w-4 h-4" />
                {strictMode
                  ? 'Encuentro Bloqueado por Seguridad (Modo Estricto DMG)'
                  : 'Advertencia de Letalidad (Homebrew)'}
              </div>
              {encounterStats.alerts.map((al, i) => (
                <p key={i} className="text-xs text-[#fca5a5]">
                  • {al}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
