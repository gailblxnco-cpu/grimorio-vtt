import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import { MAP_SCALES, TRAVEL_PACES } from '../../data';

export default function TravelScaleCalculator({ scale, onChangeScale }) {
  const [hexDistance, setHexDistance] = useState(4);
  const [travelPace, setTravelPace] = useState('normal');

  const currentScale = MAP_SCALES.find((s) => s.id === (scale || 'kingdom')) || MAP_SCALES[1];
  const paceMilesPerDay = TRAVEL_PACES[travelPace].milesPerDay;
  const totalMiles = hexDistance * currentScale.milesPerHex;
  const travelDays = (totalMiles / paceMilesPerDay).toFixed(1);

  return (
    <div className="bg-[#151922] border border-[#2a3142] rounded-xl p-5 space-y-5">
      <div>
        <h3 className="font-serif text-lg font-bold text-[#d4af37] flex items-center gap-2">
          <Compass className="w-5 h-5" /> Calculadora de Escalas y Viaje
        </h3>
        <p className="text-xs text-[#9ca3af] mt-1">
          Basado en las tres escalas cartográficas y ritmos de marcha de la Guía del Dungeon Master.
        </p>
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-xs font-semibold text-[#9ca3af] mb-1.5">Escala Oficial del Mapa</label>
          <div className="space-y-1.5">
            {MAP_SCALES.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => onChangeScale(sc.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border text-xs transition-all ${
                  scale === sc.id
                    ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#d4af37] font-bold'
                    : 'bg-[#0d0f14] border-[#2a3142] text-[#ece6d8]'
                }`}
              >
                <span>{sc.name}</span>
                <span className="font-mono text-[11px]">{sc.detail}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div>
            <label className="block text-xs font-semibold text-[#9ca3af] mb-1">Distancia (Hexágonos)</label>
            <input
              type="number"
              min={1}
              max={500}
              value={hexDistance}
              onChange={(e) => setHexDistance(Math.max(1, Number(e.target.value)))}
              className="w-full px-3 py-2 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-sm font-bold text-[#ece6d8]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#9ca3af] mb-1">Ritmo de Marcha</label>
            <select
              value={travelPace}
              onChange={(e) => setTravelPace(e.target.value)}
              className="w-full px-2.5 py-2 rounded-lg bg-[#0d0f14] border border-[#2a3142] text-xs text-[#ece6d8]"
            >
              {Object.entries(TRAVEL_PACES).map(([key, info]) => (
                <option key={key} value={key}>
                  {info.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-[#0d0f14] border border-[#d4af37]/40 space-y-2.5">
        <div className="flex justify-between items-center text-xs">
          <span className="text-[#9ca3af]">Distancia Real Total:</span>
          <span className="text-lg font-bold text-[#d4af37] font-mono">{totalMiles.toLocaleString()} millas</span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="text-[#9ca3af]">Tiempo Estimado de Viaje:</span>
          <span className="text-base font-bold text-[#10b981] font-mono">{travelDays} días</span>
        </div>
        <div className="pt-2 border-t border-[#2a3142] text-[11px] text-[#9ca3af] space-y-1">
          <div>
            • Equivale a <strong className="text-[#ece6d8]">{totalMiles}</strong> hexágonos Provinciales (1 mi).
          </div>
          <div>
            • Equivale a <strong className="text-[#ece6d8]">{(totalMiles / 6).toFixed(2)}</strong> hexágonos de Reino (6 mi).
          </div>
          <div>
            • Equivale a <strong className="text-[#ece6d8]">{(totalMiles / 60).toFixed(2)}</strong> hexágonos Continentales (60 mi).
          </div>
        </div>
      </div>
    </div>
  );
}
