// DMG Reglas de Construcción de Mundos y Cartografía
export const GOVERNMENT_FORMS = [
  { name: 'Autocracia', desc: 'Un único gobernante detenta el poder ilimitado de forma hereditaria o vitalicia.' },
  { name: 'Burocracia', desc: 'Varios departamentos y funcionarios administran distintos aspectos del gobierno.' },
  { name: 'Confederación', desc: 'Ciudades o naciones independientes unidas por defensa mutua o comercio.' },
  { name: 'Democracia', desc: 'Los ciudadanos o sus representantes electos ejercen el poder legislativo.' },
  { name: 'Dictadura', desc: 'Un gobernante supremo mantiene el control absoluto mediante la fuerza militar.' },
  { name: 'Feudalismo', desc: 'Señores y vasallos intercambian tierras y protección por servicio militar y tributos.' },
  { name: 'Gerontocracia', desc: 'Un consejo de los ancianos más sabios preside la sociedad.' },
  { name: 'Jerarquía', desc: 'Estructura piramidal estricta donde cada rango rinde cuentas al superior.' },
  { name: 'Cleptocracia', desc: 'El gobierno está compuesto por ladrones o funcionarios corruptos que saquean las arcas.' },
  { name: 'Magocracia', desc: 'El poder reside en los lanzadores de conjuros más poderosos.' },
  { name: 'Matriarcado', desc: 'Las mujeres ejercen la autoridad política, familiar y de herencia.' },
  { name: 'Patriarcado', desc: 'Los hombres ostentan la autoridad primaria en el gobierno y la familia.' },
  { name: 'Meritocracia', desc: 'Los puestos de poder se asignan estrictamente según talento, pruebas y logros.' },
  { name: 'Militocracia', desc: 'Los líderes de las fuerzas armadas dirigen el estado bajo ley marcial.' },
  { name: 'Monarquía', desc: 'Un soberano hereditario (rey o reina) gobierna auxiliado por consejeros.' },
  { name: 'Oligarquía', desc: 'Un pequeño grupo de familias nobles o élites monopoliza el poder.' },
  { name: 'Plutocracia', desc: 'Los ciudadanos más acaudalados gobiernan y compran influencia política.' },
  { name: 'República', desc: 'Representantes elegidos gobiernan en nombre de la ciudadanía bajo leyes escritas.' },
  { name: 'Satrapía', desc: 'Conquistadores o gobernadores extranjeros administran provincias subyugadas.' },
  { name: 'Teocracia', desc: 'El clero gobierna directamente en nombre de una deidad o panteón.' }
];

export const CLERIC_DOMAINS = [
  'Muerte', 'Conocimiento', 'Vida', 'Luz', 'Naturaleza', 'Tormenta', 'Superchería', 'Guerra'
];

export const RENOWN_THRESHOLDS = [
  { points: 1, rank: 'Iniciado / Asociado', desc: 'Acceso básico a suministros y contactos locales de la facción.' },
  { points: 3, rank: 'Agente / Miembro Pleno', desc: 'Misiones oficiales y apoyo logístico menor.' },
  { points: 10, rank: 'Veterano / Oficial', desc: 'Autoridad sobre reclutas menores y acceso a recursos raros.' },
  { points: 25, rank: 'Campeón / Comandante', desc: 'Voz en el consejo regional y respaldo político o militar.' },
  { points: 50, rank: 'Paragón / Líder Supremo', desc: 'Máximo rango alcanzable; influencia continental en la facción.' }
];

export const OUTER_PLANES = [
  { name: 'Monte Celestia', alignment: 'LB', category: 'Plano Exterior', desc: 'Montaña sagrada de siete niveles de justicia, bondad y orden.' },
  { name: 'Bytopia', alignment: 'NB/LB', category: 'Plano Exterior', desc: 'Planos gemelos de trabajo honesto, artesanía y armonía pastoral.' },
  { name: 'Elíseo', alignment: 'NB', category: 'Plano Exterior', desc: 'Plano de bondad pura sin ataduras legales, lleno de paz y belleza.' },
  { name: 'Tierras Bestiales', alignment: 'NB/CB', category: 'Plano Exterior', desc: 'Naturaleza indómita y eterna cacería bajo tres estados del sol.' },
  { name: 'Arbórea', alignment: 'CB', category: 'Plano Exterior', desc: 'Bosques colosales de pasión, emociones intensas y hogar élfico (Arvandor).' },
  { name: 'Ysgard', alignment: 'CN/CB', category: 'Plano Exterior', desc: 'Tierra de héroes caídos, glaciares, fiordos y batallas gloriosas.' },
  { name: 'Limbo', alignment: 'CN', category: 'Plano Exterior', desc: 'Sopa primordial de caos elemental moldeada solo por la voluntad.' },
  { name: 'Pandemonio', alignment: 'CN/CM', category: 'Plano Exterior', desc: 'Cavernas subterráneas azotadas por vientos aullantes que llevan a la locura.' },
  { name: 'El Abismo', alignment: 'CM', category: 'Plano Exterior', desc: 'Capas infinitas de horror demoníaco, corrupción y destrucción pura.' },
  { name: 'Carceri', alignment: 'NM/CM', category: 'Plano Exterior', desc: 'Seis esferas concéntricas que sirven como prisión inescapable de traidores.' },
  { name: 'Hades', alignment: 'NM', category: 'Plano Exterior', desc: 'Los Tres Páramos Grises de desesperanza, apatía y drenaje emocional.' },
  { name: 'Gehena', alignment: 'NM/LM', category: 'Plano Exterior', desc: 'Cuatro volcanes flotantes de egoísmo extremo y traición mercenaria.' },
  { name: 'Nueve Infiernos', alignment: 'LM', category: 'Plano Exterior', desc: 'Jerarquía implacable de tiranía diabólica gobernada por Asmodeo.' },
  { name: 'Aqueronte', alignment: 'LN/LM', category: 'Plano Exterior', desc: 'Cubos de hierro colosales que chocan en guerra eterna sin propósito.' },
  { name: 'Mecanus', alignment: 'LN', category: 'Plano Exterior', desc: 'Engranajes infinitos de ley absoluta, precisión matemática y Modrones.' },
  { name: 'Arcadia', alignment: 'LN/LB', category: 'Plano Exterior', desc: 'Huertos simétricos y armonía perfecta donde el bien sirve al orden.' },
  { name: 'Feywild (Paraje Feérico)', alignment: 'Eco', category: 'Plano Transitorio / Eco', desc: 'Reflejo vibrante, mágico y emocional del Plano Material.' },
  { name: 'Shadowfell (Páramo Sombrío)', alignment: 'Eco', category: 'Plano Transitorio / Eco', desc: 'Reflejo lúgubre, descolorido y melancólico del Plano Material.' },
  { name: 'Planos Interiores (Elementales)', alignment: 'N', category: 'Planos Interiores', desc: 'Fuego, Agua, Tierra, Aire y el Caos Elemental.' }
];

export const EARTHSHAKE_CATEGORIES = [
  'Surgimiento o caída de un líder / dinastía',
  'Desastre cataclísmico natural o mágico',
  'Invasión o guerra a gran escala',
  'Rebelión, revolución o golpe de estado',
  'Extinción o agotamiento de un recurso/especie',
  'Surgimiento de una nueva organización o culto',
  'Descubrimiento arcano, tecnológico o geográfico',
  'Cumplimiento de una profecía antigua',
  'Nacimiento de un mito o leyenda viviente',
  'Apertura de una brecha planar'
];

export const MAP_SCALES = [
  { id: 'provincial', name: 'Escala Provincial', detail: '1 hexágono = 1 milla', milesPerHex: 1 },
  { id: 'kingdom', name: 'Escala de Reino', detail: '1 hexágono = 6 millas', milesPerHex: 6 },
  { id: 'continental', name: 'Escala Continental', detail: '1 hexágono = 60 millas', milesPerHex: 60 }
];

export const TRAVEL_PACES = {
  slow: { label: 'Lento (18 mi/día — Sigilo)', milesPerDay: 18 },
  normal: { label: 'Normal (24 mi/día)', milesPerDay: 24 },
  fast: { label: 'Rápido (30 mi/día — -5 Perc.)', milesPerDay: 30 }
};

export const EMPTY_WORLD_ENTRY = {
  id: '',
  category: 'settlements',
  name: '',
  settlementType: 'Aldea',
  population: 500,
  government: 'Monarquía',
  defense: 'Milicia local',
  commerce: 'Agricultura y trueque',
  isMetropolisException: false,
  factionType: 'Gremio',
  renownTarget: 10,
  renownNotes: '',
  alignment: 'LB',
  plane: 'Monte Celestia',
  domains: ['Luz'],
  divineRank: 'Deidad Intermedia',
  role: 'Aliado / PNJ',
  location: '',
  appearance: '',
  highAbility: '',
  lowAbility: '',
  talent: '',
  mannerism: '',
  interactionTrait: '',
  ideal: '',
  bond: '',
  flaw: '',
  summary: ''
};
