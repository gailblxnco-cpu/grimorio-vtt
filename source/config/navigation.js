import { Globe, Map as MapIcon, Scroll, Shield, Swords } from 'lucide-react';

export const TAB_ROUTES = {
  RULES: 'rules',
  FORGE: 'forge',
  WORLD: 'world',
  MAP: 'map',
  ENCOUNTERS: 'encounters'
};

/** Devuelve las pestañas/rutas de navegación principal del Grimorio VTT. */
export function getNavigationItems({ charactersCount, worldEntriesCount }) {
  return [
    { id: TAB_ROUTES.RULES, label: '1. Visor de Reglas', sub: 'PHB 2024 & DMG', icon: Scroll },
    { id: TAB_ROUTES.FORGE, label: '2. Forja de Personajes', sub: `${charactersCount} héroes`, icon: Shield },
    { id: TAB_ROUTES.WORLD, label: '3. Mundo y Wiki [[]]', sub: `${worldEntriesCount} entradas`, icon: Globe },
    { id: TAB_ROUTES.MAP, label: '4. Cartografía Hexagonal', sub: 'Escalas DMG Cap. 1', icon: MapIcon },
    { id: TAB_ROUTES.ENCOUNTERS, label: '5. Encuentros y Tiempo', sub: 'XP DMG Cap. 3', icon: Swords }
  ];
}
