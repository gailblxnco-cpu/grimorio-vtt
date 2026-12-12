export const SPECIES_DATA = [
  {
    id: 'humano',
    name: 'Humano',
    size: 'Mediano o Pequeño',
    speed: 30,
    traits2024: [
      'Ingenioso (Inspiración Heroica tras descanso largo)',
      'Hábil (1 competencia en habilidad adicional)',
      'Versátil (1 Dote de Origen adicional)'
    ],
    traits2014: ['+1 a todas las puntuaciones de característica', 'Idioma adicional'],
    legacyBonus: { FUE: 1, DES: 1, CON: 1, INT: 1, SAB: 1, CAR: 1 }
  },
  {
    id: 'elfo',
    name: 'Elfo',
    size: 'Mediano',
    speed: 30,
    traits2024: [
      'Visión en la oscuridad (60 pies)',
      'Linaje Élfico (Drow, Alto Elfo o Elfo de los Bosques)',
      'Ascendencia Feérica',
      'Sentidos Agudos',
      'Trance (4 horas)'
    ],
    traits2014: ['+2 Destreza', 'Visión en la oscuridad', 'Sentidos Agudos', 'Ascendencia Feérica', 'Trance'],
    legacyBonus: { DES: 2, INT: 1 }
  },
  {
    id: 'enano',
    name: 'Enano',
    size: 'Mediano',
    speed: 30,
    traits2024: [
      'Visión en la oscuridad (120 pies)',
      'Resistencia Enana (veneno)',
      'Temple Enano (+1 PG por nivel)',
      'Sentido de la Piedra (Tremorsense 60 pies)'
    ],
    traits2014: ['+2 Constitución', 'Resistencia Enana', 'Afinidad con la Piedra'],
    legacyBonus: { CON: 2, SAB: 1 }
  },
  {
    id: 'mediano',
    name: 'Mediano',
    size: 'Pequeño',
    speed: 30,
    traits2024: [
      'Valiente (ventaja vs asustado)',
      'Agilidad de Mediano',
      'Afortunado (repetir 1 en d20)',
      'Sigiloso por Naturaleza'
    ],
    traits2014: ['+2 Destreza', 'Afortunado', 'Valiente', 'Agilidad de Mediano'],
    legacyBonus: { DES: 2, CAR: 1 }
  },
  {
    id: 'draconido',
    name: 'Dracónido',
    size: 'Mediano',
    speed: 30,
    traits2024: [
      'Linaje Dracónico',
      'Arma de Aliento (1d10 escalable)',
      'Resistencia al Daño elemental',
      'Visión en la oscuridad (60 pies)',
      'Vuelo Dracónico (Nivel 5)'
    ],
    traits2014: ['+2 Fuerza, +1 Carisma', 'Arma de Aliento', 'Resistencia al Daño'],
    legacyBonus: { FUE: 2, CAR: 1 }
  },
  {
    id: 'gnomo',
    name: 'Gnomo',
    size: 'Pequeño',
    speed: 30,
    traits2024: [
      'Visión en la oscuridad (60 pies)',
      'Astucia Gnoma (ventaja en salvaciones INT, SAB, CAR)',
      'Linaje Gnomo (Bosque o Roca)'
    ],
    traits2014: ['+2 Inteligencia', 'Astucia Gnoma'],
    legacyBonus: { INT: 2, DES: 1 }
  },
  {
    id: 'goliat',
    name: 'Goliat',
    size: 'Mediano',
    speed: 35,
    traits2024: [
      'Ascendencia de Gigante (Nube, Fuego, Escarcha, Colina, Piedra, Tormenta)',
      'Forma Grande (Nivel 5)',
      'Complexión Poderosa'
    ],
    traits2014: ['+2 Fuerza, +1 Constitución', 'Atleta Natural', 'Aguante de Piedra'],
    legacyBonus: { FUE: 2, CON: 1 }
  },
  {
    id: 'orco',
    name: 'Orco',
    size: 'Mediano',
    speed: 30,
    traits2024: [
      'Subidón de Adrenalina (Correr como acción adicional + PG temp)',
      'Visión en la oscuridad (120 pies)',
      'Aguante Implacable (quedarse a 1 PG 1/descanso largo)'
    ],
    traits2014: ['+2 Fuerza, +1 Constitución', 'Amenazador', 'Aguante Implacable', 'Ataques Salvajes'],
    legacyBonus: { FUE: 2, CON: 1 }
  },
  {
    id: 'tiefling',
    name: 'Tiefling',
    size: 'Mediano o Pequeño',
    speed: 30,
    traits2024: [
      'Visión en la oscuridad (60 pies)',
      'Legado Feérico/Infernal/Abisal',
      'Presencia Sobrenatural (Taumaturgia)'
    ],
    traits2014: ['+2 Carisma, +1 Inteligencia', 'Resistencia Infernal', 'Legado Infernal'],
    legacyBonus: { CAR: 2, INT: 1 }
  }
];

export const CLASSES_DATA = [
  { id: 'barbaro', name: 'Bárbaro', hitDie: 'd12', primary: ['FUE'], saves: ['FUE', 'CON'], multiclassReq: { type: 'AND', stats: ['FUE'] }, casterType: 'none', desc: 'Guerrero feroz que canaliza su Furia primigenia.' },
  { id: 'bardo', name: 'Bardo', hitDie: 'd8', primary: ['CAR'], saves: ['DES', 'CAR'], multiclassReq: { type: 'AND', stats: ['CAR'] }, casterType: 'full', desc: 'Lanzador inspirador cuyo poder resuena con las palabras de la creación.' },
  { id: 'brujo', name: 'Brujo', hitDie: 'd8', primary: ['CAR'], saves: ['SAB', 'CAR'], multiclassReq: { type: 'AND', stats: ['CAR'] }, casterType: 'pact', desc: 'Practicante de magia otorgada por un pacto con una entidad sobrenatural.' },
  { id: 'clerigo', name: 'Clérigo', hitDie: 'd8', primary: ['SAB'], saves: ['SAB', 'CAR'], multiclassReq: { type: 'AND', stats: ['SAB'] }, casterType: 'full', desc: 'Campeón sacerdotal que blande magia divina al servicio de un poder superior.' },
  { id: 'druida', name: 'Druida', hitDie: 'd8', primary: ['SAB'], saves: ['INT', 'SAB'], multiclassReq: { type: 'AND', stats: ['SAB'] }, casterType: 'full', desc: 'Sacerdote de la Antigua Fe que adopta formas animales y domina la naturaleza.' },
  { id: 'explorador', name: 'Explorador', hitDie: 'd10', primary: ['DES', 'SAB'], saves: ['FUE', 'DES'], multiclassReq: { type: 'AND', stats: ['DES', 'SAB'] }, casterType: 'half', desc: 'Cazador y rastreador de las tierras salvajes con magia natural.' },
  { id: 'guerrero', name: 'Guerrero', hitDie: 'd10', primary: ['FUE', 'DES'], saves: ['FUE', 'CON'], multiclassReq: { type: 'OR', stats: ['FUE', 'DES'] }, casterType: 'none', desc: 'Maestro de las armas, armaduras y tácticas marciales.' },
  { id: 'hechicero', name: 'Hechicero', hitDie: 'd6', primary: ['CAR'], saves: ['CON', 'CAR'], multiclassReq: { type: 'AND', stats: ['CAR'] }, casterType: 'full', desc: 'Lanzador innato cuya magia fluye directamente de su linaje arcano.' },
  { id: 'mago', name: 'Mago', hitDie: 'd6', primary: ['INT'], saves: ['INT', 'SAB'], multiclassReq: { type: 'AND', stats: ['INT'] }, casterType: 'full', desc: 'Erudito de lo arcano capaz de manipular la estructura misma de la realidad.' },
  { id: 'monje', name: 'Monje', hitDie: 'd8', primary: ['DES', 'SAB'], saves: ['FUE', 'DES'], multiclassReq: { type: 'AND', stats: ['DES', 'SAB'] }, casterType: 'none', desc: 'Maestro de las artes marciales que canaliza la energía del cuerpo (Concentración/Ki).' },
  { id: 'paladin', name: 'Paladín', hitDie: 'd10', primary: ['FUE', 'CAR'], saves: ['SAB', 'CAR'], multiclassReq: { type: 'AND', stats: ['FUE', 'CAR'] }, casterType: 'half', desc: 'Guerrero sagrado ligado a un juramento inviolable.' },
  { id: 'picaro', name: 'Pícaro', hitDie: 'd8', primary: ['DES'], saves: ['DES', 'INT'], multiclassReq: { type: 'AND', stats: ['DES'] }, casterType: 'none', desc: 'Especialista en sigilo, astucia y ataques furtivos precisos.' }
];

export const BACKGROUNDS_2024 = [
  { id: 'acolito', name: 'Acólito', allowedStats: ['INT', 'SAB', 'CAR'], originFeat: 'Iniciado en la Magia (Clérigo)', magicInitiate: 'clerigo', skills: ['Perspicacia', 'Religión'] },
  { id: 'artesano', name: 'Artesano', allowedStats: ['FUE', 'DES', 'INT'], originFeat: 'Fabricante (Crafter)', skills: ['Investigación', 'Persuasión'] },
  { id: 'charlatan', name: 'Charlatán', allowedStats: ['DES', 'CON', 'CAR'], originFeat: 'Habilidoso (Skilled)', skills: ['Engaño', 'Juego de Manos'] },
  { id: 'criminal', name: 'Criminal', allowedStats: ['DES', 'CON', 'INT'], originFeat: 'Alerta (Alert)', skills: ['Juego de Manos', 'Sigilo'] },
  { id: 'animador', name: 'Animador', allowedStats: ['FUE', 'DES', 'CAR'], originFeat: 'Músico (Musician)', skills: ['Acrobacias', 'Interpretación'] },
  { id: 'granjero', name: 'Granjero', allowedStats: ['FUE', 'CON', 'SAB'], originFeat: 'Duro (Tough)', skills: ['Trato con Animales', 'Naturaleza'] },
  { id: 'guardia', name: 'Guardia', allowedStats: ['FUE', 'INT', 'SAB'], originFeat: 'Alerta (Alert)', skills: ['Atletismo', 'Percepción'] },
  { id: 'guia', name: 'Guía', allowedStats: ['DES', 'CON', 'SAB'], originFeat: 'Iniciado en la Magia (Druida)', magicInitiate: 'druida', skills: ['Sigilo', 'Supervivencia'] },
  { id: 'ermitano', name: 'Ermitaño', allowedStats: ['CON', 'SAB', 'CAR'], originFeat: 'Sanador (Healer)', skills: ['Medicina', 'Religión'] },
  { id: 'mercader', name: 'Mercader', allowedStats: ['CON', 'INT', 'CAR'], originFeat: 'Afortunado (Lucky)', skills: ['Trato con Animales', 'Persuasión'] },
  { id: 'noble', name: 'Noble', allowedStats: ['FUE', 'INT', 'CAR'], originFeat: 'Habilidoso (Skilled)', skills: ['Historia', 'Persuasión'] },
  { id: 'sabio', name: 'Sabio', allowedStats: ['CON', 'INT', 'SAB'], originFeat: 'Iniciado en la Magia (Mago)', magicInitiate: 'mago', skills: ['Arcanos', 'Historia'] },
  { id: 'marinero', name: 'Marinero', allowedStats: ['FUE', 'DES', 'SAB'], originFeat: 'Camorrista de Taberna', skills: ['Acrobacias', 'Percepción'] },
  { id: 'escriba', name: 'Escriba', allowedStats: ['DES', 'INT', 'SAB'], originFeat: 'Habilidoso (Skilled)', skills: ['Investigación', 'Percepción'] },
  { id: 'soldado', name: 'Soldado', allowedStats: ['FUE', 'DES', 'CON'], originFeat: 'Atacante Salvaje', skills: ['Atletismo', 'Intimidación'] },
  { id: 'caminante', name: 'Caminante (Wayfarer)', allowedStats: ['DES', 'SAB', 'CAR'], originFeat: 'Afortunado (Lucky)', skills: ['Perspicacia', 'Sigilo'] }
];

export const EMPTY_CHARACTER = {
  id: '',
  name: '',
  speciesId: 'humano',
  primaryClassId: 'guerrero',
  primaryLevel: 1,
  secondaryClassId: '',
  secondaryLevel: 0,
  backgroundId: 'soldado',
  statMethod: 'pointBuy', // 'pointBuy' | 'standard' | 'manual'
  baseStats: { FUE: 15, DES: 14, CON: 13, INT: 12, SAB: 10, CAR: 8 },
  bgBonusMode: '2-1', // '2-1' | '1-1-1'
  bgPlus2: 'FUE',
  bgPlus1A: 'CON',
  bgPlus1B: 'DES',
  bgPlus1C: '',
  spells: [],
  notes: ''
};
