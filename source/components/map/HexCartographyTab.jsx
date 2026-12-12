import React, { useState } from 'react';
import { Upload } from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';
import HexMapCanvas from './HexMapCanvas';
import TravelScaleCalculator from './TravelScaleCalculator';
import { newId } from '../../lib/ids';

const MAX_MAP_IMAGE_BYTES = 1.5 * 1024 * 1024;

/** Pestaña 4: Cartografía Hexagonal y Calculadora de Escalas (DMG Cap. 1). */
export default function HexCartographyTab() {
  const { campaign, updateMapData, navigateToWikiEntry, notify } = useCampaign();
  const { mapData, worldEntries } = campaign;
  const [selectedEntryId, setSelectedEntryId] = useState(worldEntries[0]?.id || '');

  const handleAddPin = (x, y) => {
    const linkedEntry = worldEntries.find((ent) => ent.id === selectedEntryId);
    const newPin = {
      id: newId('pin'),
      x,
      y,
      entryId: linkedEntry?.id || '',
      label: linkedEntry?.name || `Marcador (${x}%, ${y}%)`,
      color: '#d4af37'
    };

    updateMapData({
      ...mapData,
      pins: [...(mapData.pins || []), newPin]
    });
  };

  const handleRemovePin = (e, pinId) => {
    e.stopPropagation();
    updateMapData({
      ...mapData,
      pins: mapData.pins.filter((p) => p.id !== pinId)
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) {
      notify('Formato no admitido. Usa PNG, JPG, WEBP o GIF.', 'error');
      return;
    }
    if (file.size > MAX_MAP_IMAGE_BYTES) {
      notify(`La imagen pesa ${(file.size / 1048576).toFixed(1)} MB; el máximo es 1.5 MB para que quepa en el navegador.`, 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      updateMapData({ ...mapData, customImage: ev.target.result });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#2a3142]">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#d4af37]">
            Cartografía Hexagonal y Escalas DMG
          </h2>
          <p className="text-sm text-[#9ca3af] mt-1">
            Haz clic en cualquier punto del mapa para colocar pines vinculados a tus Asentamientos, Facciones o PNJs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="px-3 py-2 rounded-lg bg-[#151922] hover:bg-[#1e2433] border border-[#2a3142] text-xs font-semibold text-[#ece6d8] cursor-pointer flex items-center gap-1.5">
            <Upload className="w-3.5 h-3.5 text-[#d4af37]" /> Subir Imagen de Mapa
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
          {mapData.customImage && (
            <button
              onClick={() => updateMapData({ ...mapData, customImage: '' })}
              className="px-3 py-2 rounded-lg bg-[#151922] border border-[#2a3142] text-xs text-[#9ca3af] hover:text-[#ece6d8]"
            >
              Usar Mapa Vectorial
            </button>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <HexMapCanvas
          mapData={mapData}
          worldEntries={worldEntries}
          selectedEntryId={selectedEntryId}
          setSelectedEntryId={setSelectedEntryId}
          onAddPin={handleAddPin}
          onRemovePin={handleRemovePin}
          onNavigateEntry={navigateToWikiEntry}
        />

        <TravelScaleCalculator
          scale={mapData.scale}
          onChangeScale={(scale) => updateMapData({ ...mapData, scale })}
        />
      </div>
    </div>
  );
}
