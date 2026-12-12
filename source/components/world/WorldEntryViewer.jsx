import React, { useMemo } from 'react';
import { ChevronRight, Edit3, Link2, Trash2 } from 'lucide-react';
import LinkedText from '../common/LinkedText';

export default function WorldEntryViewer({
  activeEntry,
  allEntries = [],
  entries = [],
  isDM = true,
  onEdit,
  onDelete,
  onSelectWikiLink
}) {
  const worldList = allEntries.length ? allEntries : entries;

  const backlinks = useMemo(() => {
    if (!activeEntry?.name) return [];
    const target = `[[${activeEntry.name.toLowerCase()}]]`;
    return worldList.filter(
      (e) =>
        e.id !== activeEntry.id &&
        ((e.summary || '').toLowerCase().includes(target) ||
          (e.renownNotes || '').toLowerCase().includes(target))
    );
  }, [activeEntry, worldList]);

  if (!activeEntry) return null;

  return (
    <div className="bg-[#151922] border border-[#2a3142] rounded-xl p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#2a3142]">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#d4af37]">
            Ficha de Campaña
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#ece6d8]">{activeEntry.name}</h3>
        </div>
        {isDM && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEdit?.(activeEntry)}
              className="px-3 py-1.5 rounded-lg bg-[#1e2433] hover:bg-[#283044] text-xs font-semibold text-[#d4af37] flex items-center gap-1.5"
            >
              <Edit3 className="w-3.5 h-3.5" /> Editar
            </button>
            <button
              type="button"
              onClick={() => onDelete?.(activeEntry.id)}
              className="px-3 py-1.5 rounded-lg bg-[#1e2433] hover:bg-[#ef4444]/20 text-xs font-semibold text-[#ef4444] flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" /> Eliminar
            </button>
          </div>
        )}
      </div>

      {isDM && activeEntry.flaw && activeEntry.category !== 'npcs' && (
        <div className="p-3 rounded-lg bg-[#ef4444]/10 border border-[#ef4444]/30 text-xs">
          <span className="text-[#ef4444] font-semibold">Secreto / Defecto (Solo DM):</span>{' '}
          <span className="text-[#ece6d8]">{activeEntry.flaw}</span>
        </div>
      )}

      {activeEntry.category === 'settlements' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-xs">
          <div>
            <span className="text-[#9ca3af] block text-[10px]">Clasificación DMG</span>
            <strong className="text-[#d4af37]">{activeEntry.settlementType}</strong>
          </div>
          <div>
            <span className="text-[#9ca3af] block text-[10px]">Población</span>
            <strong className="text-[#ece6d8]">{Number(activeEntry.population || 0).toLocaleString()} hab.</strong>
          </div>
          <div>
            <span className="text-[#9ca3af] block text-[10px]">Gobierno</span>
            <strong className="text-[#ece6d8]">{activeEntry.government}</strong>
          </div>
          <div className="col-span-2 sm:col-span-3 pt-2 border-t border-[#2a3142]">
            <span className="text-[#9ca3af]">Defensa:</span> {activeEntry.defense} |{' '}
            <span className="text-[#9ca3af]">Comercio:</span> {activeEntry.commerce}
          </div>
        </div>
      )}

      {activeEntry.category === 'npcs' && (
        <div className="p-3.5 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-xs space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div>
              <span className="text-[#9ca3af] block text-[10px]">Rol / Ocupación</span>
              <strong className="text-[#d4af37]">{activeEntry.role || activeEntry.npcRole || 'PNJ'}</strong>
            </div>
            <div>
              <span className="text-[#9ca3af] block text-[10px]">Alineamiento</span>
              <strong className="text-[#ece6d8]">{activeEntry.alignment || 'N'}</strong>
            </div>
            {activeEntry.location && (
              <div>
                <span className="text-[#9ca3af] block text-[10px]">Ubicación</span>
                <strong className="text-[#ece6d8]">{activeEntry.location}</strong>
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[#2a3142]">
            {activeEntry.appearance && <div><span className="text-[#9ca3af]">Apariencia:</span> {activeEntry.appearance}</div>}
            {activeEntry.mannerism && <div><span className="text-[#9ca3af]">Manierismo:</span> {activeEntry.mannerism}</div>}
            {activeEntry.ideal && <div><span className="text-[#9ca3af]">Ideal:</span> {activeEntry.ideal}</div>}
            {activeEntry.bond && <div><span className="text-[#9ca3af]">Vínculo:</span> {activeEntry.bond}</div>}
            {isDM && activeEntry.flaw && (
              <div className="sm:col-span-2">
                <span className="text-[#ef4444] font-semibold">Defecto / Secreto (Solo DM):</span> {activeEntry.flaw}
              </div>
            )}
          </div>
        </div>
      )}

      {activeEntry.category === 'deities' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-xs">
          <div>
            <span className="text-[#9ca3af] block text-[10px]">Alineamiento</span>
            <strong className="text-[#d4af37]">{activeEntry.alignment}</strong>
          </div>
          <div>
            <span className="text-[#9ca3af] block text-[10px]">Plano Nativo</span>
            <strong className="text-[#ece6d8]">{activeEntry.plane}</strong>
          </div>
          <div>
            <span className="text-[#9ca3af] block text-[10px]">Rango Divino</span>
            <strong className="text-[#ece6d8]">{activeEntry.divineRank}</strong>
          </div>
          <div className="col-span-2 sm:col-span-3 pt-2 border-t border-[#2a3142]">
            <span className="text-[#9ca3af]">Dominios Oficiales:</span>{' '}
            <strong className="text-[#10b981]">{(activeEntry.domains || []).join(', ')}</strong>
          </div>
        </div>
      )}

      {activeEntry.category === 'factions' && (
        <div className="p-3.5 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-xs space-y-1">
          <div>
            <span className="text-[#9ca3af]">Tipo:</span> <strong>{activeEntry.factionType}</strong> |{' '}
            <span className="text-[#9ca3af]">Renombre Clave:</span>{' '}
            <strong className="text-[#10b981]">Nivel {activeEntry.renownTarget}</strong>
          </div>
          {activeEntry.renownNotes && (
            <div className="text-[#9ca3af] pt-1">
              <LinkedText text={activeEntry.renownNotes} entries={worldList} onLinkClick={onSelectWikiLink} />
            </div>
          )}
        </div>
      )}

      <div className="text-sm leading-relaxed text-[#ece6d8] bg-[#0d0f14]/60 p-4 rounded-xl border border-[#2a3142]">
        <LinkedText text={activeEntry.summary} entries={worldList} onLinkClick={onSelectWikiLink} />
      </div>

      <div className="pt-4 border-t border-[#2a3142]">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#d4af37] mb-2 flex items-center gap-1.5">
          <Link2 className="w-4 h-4" /> Referencias Entrantes / Backlinks ({backlinks.length})
        </h4>
        {backlinks.length === 0 ? (
          <p className="text-xs text-[#9ca3af]">
            Ninguna otra entrada menciona aún a <code className="text-[#d4af37]">[[{activeEntry.name}]]</code>.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {backlinks.map((bl) => (
              <button
                key={bl.id}
                type="button"
                onClick={() => onSelectWikiLink?.(bl.name)}
                className="px-3 py-1.5 rounded-lg bg-[#1e2433] hover:bg-[#283044] border border-[#2a3142] text-xs font-semibold text-[#ece6d8] flex items-center gap-1.5"
              >
                <ChevronRight className="w-3.5 h-3.5 text-[#d4af37]" />
                {bl.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}