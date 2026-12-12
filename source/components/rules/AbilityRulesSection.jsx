import React from 'react';
import { Award, Scale } from 'lucide-react';
import { POINT_BUY_COSTS } from '../../data';
import { formatMod, getAbilityModifier } from '../../logic';

const POINT_BUY_SCORES = [8, 9, 10, 11, 12, 13, 14, 15];
const PROFICIENCY_TIERS = [
  { range: 'Niveles 1–4', bonus: '+2' },
  { range: 'Niveles 5–8', bonus: '+3' },
  { range: 'Niveles 9–12', bonus: '+4' },
  { range: 'Niveles 13–16', bonus: '+5' },
  { range: 'Niveles 17–20', bonus: '+6' }
];

export default function AbilityRulesSection() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-[#151922] border border-[#2a3142] rounded-xl p-5">
        <h3 className="font-serif text-lg font-bold text-[#d4af37] mb-2 flex items-center gap-2">
          <Scale className="w-5 h-5" /> Generación de Atributos (PHB)
        </h3>
        <p className="text-xs text-[#9ca3af] mb-4">
          <strong>Arreglo Estándar:</strong>{' '}
          <code className="text-[#d4af37] bg-[#0d0f14] px-1.5 py-0.5 rounded">[15, 14, 13, 12, 10, 8]</code>.{' '}
          <strong>Compra de Puntos:</strong> 27 puntos disponibles (rango base 8 a 15).
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-center border-collapse">
            <thead>
              <tr className="bg-[#1e2433] text-[#d4af37]">
                <th className="p-2 border border-[#2a3142]">Puntuación</th>
                {POINT_BUY_SCORES.map((s) => (
                  <th key={s} className="p-2 border border-[#2a3142]">
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2 border border-[#2a3142] font-semibold text-left">Coste en Puntos</td>
                {POINT_BUY_SCORES.map((s) => (
                  <td key={s} className="p-2 border border-[#2a3142] text-[#ece6d8]">
                    {POINT_BUY_COSTS[s]} pts
                  </td>
                ))}
              </tr>
              <tr className="bg-[#0d0f14]/50">
                <td className="p-2 border border-[#2a3142] font-semibold text-left">Modificador</td>
                {POINT_BUY_SCORES.map((s) => (
                  <td key={s} className="p-2 border border-[#2a3142] text-[#10b981] font-mono">
                    {formatMod(getAbilityModifier(s))}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-[#151922] border border-[#2a3142] rounded-xl p-5">
        <h3 className="font-serif text-lg font-bold text-[#d4af37] mb-2 flex items-center gap-2">
          <Award className="w-5 h-5" /> Bonificador de Competencia (Niveles 1–20)
        </h3>
        <p className="text-xs text-[#9ca3af] mb-4">
          Se determina por el nivel total del personaje (incluso en personajes multiclase).
        </p>
        <div className="grid grid-cols-5 gap-2 text-xs">
          {PROFICIENCY_TIERS.map((tier) => (
            <div key={tier.range} className="bg-[#0d0f14] border border-[#2a3142] rounded-lg p-3 text-center">
              <div className="text-[#9ca3af] text-[11px]">{tier.range}</div>
              <div className="text-xl font-bold text-[#d4af37] mt-1 font-mono">{tier.bonus}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
