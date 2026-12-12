import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';
import AbilityRulesSection from './AbilityRulesSection';
import SpeciesAndClassesSection from './SpeciesAndClassesSection';
import BackgroundsSection from './BackgroundsSection';
import WorldRulesSection from './WorldRulesSection';
import CosmologyRulesSection from './CosmologyRulesSection';
import XpThresholdsSection from './XpThresholdsSection';

/** Pestaña 1: Visor de Reglas Oficiales (Compendio Buscable). */
export default function RulesCompendiumTab() {
  const { edition } = useCampaign();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const q = searchQuery.toLowerCase().trim();
  const matches = (text) => !q || text.toLowerCase().includes(q);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#2a3142]">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#d4af37]">
            Compendio de Reglas Oficiales
          </h2>
          <p className="text-sm text-[#9ca3af] mt-1">
            Manual del Jugador ({edition === '2024' ? 'D&D 2024 / SRD 5.2' : 'D&D 2014 / 5e'}) y Guía del Dungeon Master (DMG).
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-[#9ca3af] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar regla, clase, plano, gobierno..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-72 pl-9 pr-3 py-2 rounded-lg bg-[#151922] border border-[#2a3142] text-sm text-[#ece6d8] focus:outline-none focus:border-[#d4af37]"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 rounded-lg bg-[#151922] border border-[#2a3142] text-sm text-[#ece6d8] focus:outline-none focus:border-[#d4af37]"
          >
            <option value="all">Todas las Categorías</option>
            <option value="phb">PHB: Atributos, Especies y Clases</option>
            <option value="backgrounds">PHB: Trasfondos 2024</option>
            <option value="dmg_world">DMG: Escalas, Asentamientos y Gobiernos</option>
            <option value="dmg_planes">DMG: Panteones, Dominios y Planos</option>
            <option value="dmg_encounters">DMG Cap. 3: Encuentros y PX</option>
          </select>
        </div>
      </header>

      {(categoryFilter === 'all' || categoryFilter === 'phb') && (
        <>
          <AbilityRulesSection />
          <SpeciesAndClassesSection edition={edition} matches={matches} />
        </>
      )}

      {(categoryFilter === 'all' || categoryFilter === 'backgrounds') && (
        <BackgroundsSection matches={matches} />
      )}

      {(categoryFilter === 'all' || categoryFilter === 'dmg_world') && (
        <WorldRulesSection matches={matches} />
      )}

      {(categoryFilter === 'all' || categoryFilter === 'dmg_planes') && (
        <CosmologyRulesSection matches={matches} />
      )}

      {(categoryFilter === 'all' || categoryFilter === 'dmg_encounters') && (
        <XpThresholdsSection />
      )}
    </div>
  );
}
