import React from 'react';
import { XP_THRESHOLDS } from '../../data';

export default function XpThresholdsSection() {
  return (
    <section className="bg-[#151922] border border-[#2a3142] rounded-xl p-5 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <h3 className="font-serif text-lg font-bold text-[#d4af37]">
          Tabla Oficial de Umbrales de PX por Nivel de Personaje (DMG Cap. 3)
        </h3>
        <div className="text-xs text-[#9ca3af]">
          Multiplicadores:{' '}
          <span className="text-[#ece6d8]">1: x1 | 2: x1.5 | 3-6: x2 | 7-10: x2.5 | 11-14: x3 | 15+: x4</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-center border-collapse">
          <thead>
            <tr className="bg-[#1e2433] text-[#d4af37]">
              <th className="p-2 border border-[#2a3142]">Nivel PJ</th>
              <th className="p-2 border border-[#2a3142] text-[#10b981]">Fácil</th>
              <th className="p-2 border border-[#2a3142] text-blue-400">Medio</th>
              <th className="p-2 border border-[#2a3142] text-amber-400">Difícil</th>
              <th className="p-2 border border-[#2a3142] text-[#ef4444]">Mortal</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(XP_THRESHOLDS).map(([lvl, vals]) => (
              <tr key={lvl} className="hover:bg-[#1e2433]/40">
                <td className="p-1.5 border border-[#2a3142] font-bold">Nivel {lvl}</td>
                <td className="p-1.5 border border-[#2a3142]">{vals.easy.toLocaleString()} PX</td>
                <td className="p-1.5 border border-[#2a3142]">{vals.medium.toLocaleString()} PX</td>
                <td className="p-1.5 border border-[#2a3142]">{vals.hard.toLocaleString()} PX</td>
                <td className="p-1.5 border border-[#2a3142] font-semibold text-[#fca5a5]">
                  {vals.deadly.toLocaleString()} PX
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
