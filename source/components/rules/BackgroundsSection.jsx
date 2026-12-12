import React from 'react';
import { BACKGROUNDS_2014 } from '../../data';

export default function BackgroundsSection({ matches }) {
  return (
    <section className="space-y-4">
      <h3 className="font-serif text-xl font-bold text-[#d4af37]">
        Los 13 Trasfondos Oficiales (PHB 2014)
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {BACKGROUNDS_2014.filter(
          (b) =>
            matches(b.name) ||
            matches(b.feature) ||
            matches(b.skills.join(' ')) ||
            matches(b.toolsAndLanguages)
        ).map((bg) => (
          <div key={bg.id} className="bg-[#151922] border border-[#2a3142] rounded-xl p-3.5 space-y-1.5">
            <h4 className="font-bold text-sm text-[#ece6d8]">{bg.name}</h4>
            <div className="text-xs text-[#10b981] font-medium">Rasgo: {bg.feature}</div>
            <div className="text-[11px] text-[#d4af37]">Habilidades: {bg.skills.join(', ')}</div>
            <div className="text-[11px] text-[#9ca3af]">{bg.toolsAndLanguages}</div>
          </div>
        ))}
      </div>
    </section>
  );
}