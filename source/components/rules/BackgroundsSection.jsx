import React from 'react';
import { BACKGROUNDS_2024 } from '../../data';

export default function BackgroundsSection({ matches }) {
  return (
    <section className="space-y-4">
      <h3 className="font-serif text-xl font-bold text-[#d4af37]">
        Los 16 Trasfondos Oficiales (PHB 2024 — +2/+1 o +1/+1/+1 y Dote de Origen)
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {BACKGROUNDS_2024.filter(
          (b) => matches(b.name) || matches(b.originFeat) || matches(b.allowedStats.join(' '))
        ).map((bg) => (
          <div key={bg.id} className="bg-[#151922] border border-[#2a3142] rounded-xl p-3.5">
            <h4 className="font-bold text-sm text-[#ece6d8]">{bg.name}</h4>
            <div className="mt-2 flex flex-wrap gap-1">
              {bg.allowedStats.map((st) => (
                <span
                  key={st}
                  className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#d4af37]/15 text-[#d4af37]"
                >
                  {st}
                </span>
              ))}
            </div>
            <div className="mt-2 text-xs text-[#10b981] font-medium">Dote: {bg.originFeat}</div>
            <div className="mt-1 text-[11px] text-[#9ca3af]">Habilidades: {bg.skills.join(', ')}</div>
          </div>
        ))}
      </div>
    </section>
  );
}