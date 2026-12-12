import React from 'react';
import { CLERIC_DOMAINS, OUTER_PLANES, RENOWN_THRESHOLDS } from '../../data';

export default function CosmologyRulesSection({ matches }) {
  return (
    <section className="space-y-4">
      <div className="bg-[#151922] border border-[#2a3142] rounded-xl p-5">
        <h3 className="font-serif text-lg font-bold text-[#d4af37] mb-2">
          Los 8 Dominios Divinos de Clérigo y Umbrales de Renombre (DMG Cap. 1)
        </h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {CLERIC_DOMAINS.map((dom) => (
            <span
              key={dom}
              className="px-3 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 text-xs font-semibold text-[#d4af37]"
            >
              Dominio de {dom}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
          {RENOWN_THRESHOLDS.map((r) => (
            <div key={r.points} className="p-3 rounded bg-[#0d0f14] border border-[#2a3142]">
              <div className="text-xs font-bold text-[#10b981]">Renombre {r.points}</div>
              <div className="text-xs font-semibold text-[#ece6d8]">{r.rank}</div>
              <p className="text-[11px] text-[#9ca3af] mt-1">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#151922] border border-[#2a3142] rounded-xl p-5">
        <h3 className="font-serif text-lg font-bold text-[#d4af37] mb-3">
          Cosmología de la Gran Rueda: Los 16 Planos Exteriores y Planos Transitorios (DMG Cap. 2)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {OUTER_PLANES.filter((p) => matches(p.name) || matches(p.alignment) || matches(p.desc)).map((plane) => (
            <div key={plane.name} className="p-3 rounded-lg bg-[#0d0f14] border border-[#2a3142]">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-[#ece6d8]">{plane.name}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1e2433] text-[#d4af37]">
                  {plane.alignment}
                </span>
              </div>
              <p className="text-[11px] text-[#9ca3af] mt-1">{plane.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
