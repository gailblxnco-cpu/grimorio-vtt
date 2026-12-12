import React, { useRef } from 'react';
import { MapPin } from 'lucide-react';

export default function HexMapCanvas({
  mapData,
  worldEntries,
  selectedEntryId,
  setSelectedEntryId,
  onAddPin,
  onRemovePin,
  onNavigateEntry
}) {
  const mapContainerRef = useRef(null);

  const handleMapClick = (e) => {
    if (!mapContainerRef.current) return;
    const rect = mapContainerRef.current.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    onAddPin(x, y);
  };

  return (
    <div className="lg:col-span-2 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#151922] p-3 rounded-xl border border-[#2a3142]">
        <div className="flex items-center gap-2 text-xs">
          <MapPin className="w-4 h-4 text-[#d4af37]" />
          <span className="text-[#9ca3af]">Entrada a fijar al hacer clic:</span>
        </div>
        <select
          value={selectedEntryId}
          onChange={(e) => setSelectedEntryId(e.target.value)}
          className="px-3 py-1.5 rounded bg-[#0d0f14] border border-[#2a3142] text-xs text-[#ece6d8]"
        >
          <option value="">-- Marcador libre sin vincular --</option>
          {worldEntries.map((ent) => (
            <option key={ent.id} value={ent.id}>
              {ent.name} ({ent.category})
            </option>
          ))}
        </select>
      </div>

      <div
        ref={mapContainerRef}
        onClick={handleMapClick}
        className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border-2 border-[#2a3142] bg-[#0b101b] cursor-crosshair select-none shadow-2xl"
      >
        {mapData.customImage ? (
          <img src={mapData.customImage} alt="Mapa de campaña" className="w-full h-full object-cover" />
        ) : (
          /* Mapa vectorial de campaña con cuadrícula hexagonal */
          <svg viewBox="0 0 800 500" className="w-full h-full">
            <defs>
              <pattern id="hexGrid" width="40" height="34.64" patternUnits="userSpaceOnUse">
                <polygon
                  points="20,0 40,11.55 40,23.09 20,34.64 0,23.09 0,11.55"
                  fill="none"
                  stroke="#d4af37"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                />
              </pattern>
              <radialGradient id="oceanGrad" cx="50%" cy="50%" r="70%">
                <stop offset="0%" stopColor="#142238" />
                <stop offset="100%" stopColor="#090d16" />
              </radialGradient>
            </defs>
            <rect width="800" height="500" fill="url(#oceanGrad)" />
            {/* Masa continental estilizada */}
            <path
              d="M 120,90 Q 260,40 430,85 T 690,140 Q 730,270 640,390 T 340,430 Q 150,400 100,260 Z"
              fill="#1a261d"
              stroke="#3b5241"
              strokeWidth="3"
            />
            {/* Cordilleras */}
            <path d="M 220,140 L 250,100 L 280,140 L 310,95 L 340,140" fill="none" stroke="#64748b" strokeWidth="2.5" />
            <path d="M 480,190 L 510,150 L 540,190 L 570,155 L 600,190" fill="none" stroke="#64748b" strokeWidth="2.5" />
            {/* Río */}
            <path d="M 280,140 Q 320,230 305,260 T 540,310" fill="none" stroke="#38bdf8" strokeWidth="3" strokeOpacity="0.6" />
            {/* Superposición Hexagonal */}
            <rect width="800" height="500" fill="url(#hexGrid)" />
          </svg>
        )}

        {/* Pines Interactivos */}
        {(mapData.pins || []).map((pin) => (
          <div
            key={pin.id}
            style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
            onClick={(e) => {
              e.stopPropagation();
              if (pin.entryId) {
                const ent = worldEntries.find((w) => w.id === pin.entryId);
                if (ent) onNavigateEntry(ent.name);
              }
            }}
            className="absolute -translate-x-1/2 -translate-y-full group cursor-pointer z-10"
          >
            <div className="flex flex-col items-center">
              <div className="px-2 py-0.5 rounded bg-[#0d0f14]/95 border border-[#d4af37] text-[11px] font-bold text-[#ece6d8] whitespace-nowrap shadow-lg flex items-center gap-1.5">
                <span>{pin.label}</span>
                <button
                  type="button"
                  onClick={(e) => onRemovePin(e, pin.id)}
                  className="text-[#ef4444] hover:text-red-300 font-bold"
                  title="Quitar pin"
                >
                  ×
                </button>
              </div>
              <div className="w-3.5 h-3.5 rounded-full bg-[#d4af37] border-2 border-[#0d0f14] shadow-md mt-0.5 group-hover:scale-125 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
