export const TAB_ROUTES = {
  RULES: 'rules',
  CHARACTERS: 'characters',
  WORLD: 'world',
  MAP: 'map',
  ENCOUNTERS: 'encounters'
};

export function getNavigationItems({ charactersCount = 0, worldEntriesCount = 0 } = {}) {
  return [
    { id: TAB_ROUTES.RULES, label: 'Reglas 2024', subtitle: 'PHB 2024 & DMG' },
    { id: TAB_ROUTES.CHARACTERS, label: 'Forja de Personajes', subtitle: `${charactersCount} héroes` },
    { id: TAB_ROUTES.WORLD, label: 'Mundo y Wiki', subtitle: `${worldEntriesCount} entradas` },
    { id: TAB_ROUTES.MAP, label: 'Cartografía', subtitle: 'Escalas DMG' },
    { id: TAB_ROUTES.ENCOUNTERS, label: 'Encuentros y Tiempo', subtitle: 'PX DMG' }
  ];
}