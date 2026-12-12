import React from 'react';
import { CLASSES_DATA, SPECIES_DATA } from '../../data';

export default function SpeciesAndClassesSection({ edition, matches }) {
  return (
    <section className="space-y-4">
      <h3 className="font-serif text-xl font-bold text-[#d4af37]">
        Especies Oficiales ({edition === '2024' ? 'PHB 2024' : 'PHB 2014'})
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SPECIES_DATA.filter((sp) => matches(sp.name) || matches(sp.traits2024.join(' '))).map((sp) => (
          <div key={sp.id} className="bg-[#151922] border border-[#2a3142] rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-[#ece6d8]">{sp.name}</h4>
              <span className="text-[11px] px-2 py-0.5 rounded bg-[#1e2433] text-[#d4af37]">
                {sp.size} • {sp.speed} pies
              </span>
            </div>
            <ul className="text-xs text-[#9ca3af] space-y-1 list-disc list-inside">
              {(edition === '2024' ? sp.traits2024 : sp.traits2014).map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="font-serif text-xl font-bold text-[#d4af37] pt-4">
        Las 12 Clases Oficiales y Requisitos de Multiclase (&ge; 13)
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CLASSES_DATA.filter((c) => matches(c.name) || matches(c.desc)).map((cls) => (
          <div
            key={cls.id}
            className="bg-[#151922] border border-[#2a3142] rounded-xl p-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="font-bold text-[#ece6d8]">{cls.name}</h4>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#d4af37]/15 text-[#d4af37]">
                  DG {cls.hitDie}
                </span>
              </div>
              <p className="text-xs text-[#9ca3af] mb-3">{cls.desc}</p>
            </div>
            <div className="pt-2 border-t border-[#2a3142] text-[11px] space-y-1">
              <div>
                <span className="text-[#9ca3af]">Atributo Primario:</span>{' '}
                <span className="text-[#ece6d8] font-semibold">{cls.primary.join(' / ')}</span>
              </div>
              <div>
                <span className="text-[#9ca3af]">Req. Multiclase:</span>{' '}
                <span className="text-[#10b981] font-semibold">
                  {cls.multiclassReq.stats.join(cls.multiclassReq.type === 'OR' ? ' o ' : ' y ')} &ge; 13
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
