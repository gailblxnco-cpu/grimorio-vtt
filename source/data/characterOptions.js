export const SPECIES_DATA = [
  {
    id: 'aasimar',
    name: 'Aasimar',
    size: 'Mediano o Pequeño',
    speed: 30,
    traits2024: [
      'Resistencia celestial (necrótico y radiante)',
      'Visión en la oscuridad (60 pies)',
      'Manos sanadoras (curación igual al bonificador de competencia en d4)',
      'Portador de luz (truco Luz) y Revelación celestial (nv. 3)'
    ]
  },
  {
    id: 'draconido',
    name: 'Dracónido',
    size: 'Mediano',
    speed: 30,
    traits2024: [
      'Linaje dracónico (determina tipo de daño elemental)',
      'Arma de aliento (cono de 15 pies o línea de 30 pies, 1d10 inicial)',
      'Resistencia al daño de su linaje y Visión en la oscuridad (60 pies)',
      'Vuelo dracónico temporal a nivel 5'
    ]
  },
  {
    id: 'elfo',
    name: 'Elfo',
    size: 'Mediano',
    speed: 30,
    traits2024: [
      'Linaje élfico (Drow, Alto elfo o Elfo de los bosques con conjuros escalables)',
      'Visión en la oscuridad (60 pies)',
      'Ascendencia feérica y Trance (4 horas)',
      'Sentidos agudos (competencia en Perspicacia, Percepción o Supervivencia)'
    ]
  },
  {
    id: 'enano',
    name: 'Enano',
    size: 'Mediano',
    speed: 30,
    traits2024: [
      'Visión en la oscuridad superior (120 pies)',
      'Resistencia enana (ventaja y resistencia vs veneno)',
      'Dureza enana (+1 PG máximo por nivel)',
      'Sentido de la piedra (sentido sísmico de 60 pies sobre piedra como acción adicional)'
    ]
  },
  {
    id: 'gnomo',
    name: 'Gnomo',
    size: 'Pequeño',
    speed: 30,
    traits2024: [
      'Visión en la oscuridad (60 pies)',
      'Astucia gnoma (ventaja en salvaciones de INT, SAB y CAR)',
      'Linaje gnomo (Gnomo de los bosques o Gnomo de las rocas con trucos innatos)'
    ]
  },
  {
    id: 'goliat',
    name: 'Goliat',
    size: 'Mediano',
    speed: 35,
    traits2024: [
      'Linaje gigante (Nube, Fuego, Escarcha, Colina, Piedra o Tormenta)',
      'Forma grande (aumentar a tamaño Grande durante 10 min desde nv. 5)',
      'Complexión poderosa (ventaja para escapar de apresamientos y capacidad de carga)'
    ]
  },
  {
    id: 'humano',
    name: 'Humano',
    size: 'Mediano o Pequeño',
    speed: 30,
    traits2024: [
      'Ingenioso (ganas Inspiración Heroica tras cada descanso largo)',
      'Habilidoso (competencia en una habilidad adicional a elección)',
      'Versátil (ganas una Dote de Origen adicional a elección)'
    ]
  },
  {
    id: 'mediano',
    name: 'Mediano',
    size: 'Pequeño',
    speed: 30,
    traits2024: [
      'Valiente (ventaja en salvaciones contra la condición Asustado)',
      'Agilidad de mediano (moverse a través del espacio de criaturas de tamaño mayor)',
      'Afortunado (repetir cualquier 1 natural en d20 de prueba)',
      'Sigiloso por naturaleza (esconderse tras criaturas mayores)'
    ]
  },
  {
    id: 'orco',
    name: 'Orco',
    size: 'Mediano',
    speed: 30,
    traits2024: [
      'Subidón de adrenalina (Correr como acción adicional + PG temporales)',
      'Visión en la oscuridad superior (120 pies)',
      'Aguante implacable (quedar a 1 PG en vez de 0 una vez por descanso largo)'
    ]
  },
  {
    id: 'tiefling',
    name: 'Tiefling',
    size: 'Mediano o Pequeño',
    speed: 30,
    traits2024: [
      'Legado infernal (Abisal, Ctónico o Infernal con resistencias y conjuros)',
      'Visión en la oscuridad (60 pies)',
      'Presencia sobrenatural (truco Taumaturgia)'
    ]
  }
];

export const CLASSES_DATA = [
  { id: 'barbaro', name: 'Bárbaro', hitDie: 'd12', primary: ['FUE'], saves: ['FUE', 'CON'], multiclassReq: { type: 'AND', stats: ['FUE'] }, casterType: 'none', desc: 'Guerrero feroz que canaliza su Furia primigenia y Maestrías de Armas.' },
  { id: 'bardo', name: 'Bardo', hitDie: 'd8', primary: ['CAR'], saves: ['DES', 'CAR'], multiclassReq: { type: 'AND', stats: ['CAR'] }, casterType: 'full', desc: 'Lanzador inspirador cuyo poder resuena con las palabras de la creación.' },
  { id: 'brujo', name: 'Brujo', hitDie: 'd8', primary: ['CAR'], saves: ['SAB', 'CAR'], multiclassReq: { type: 'AND', stats: ['CAR'] }, casterType: 'pact', desc: 'Practicante de magia oculta otorgada por un pacto sobrenatural.' },
  { id: 'clerigo', name: 'Clérigo', hitDie: 'd8', primary: ['SAB'], saves: ['SAB', 'CAR'], multiclassReq: { type: 'AND', stats: ['SAB'] }, casterType: 'full', desc: 'Campeón sacerdotal que blande magia divina al servicio de un poder superior.' },
  { id: 'druida', name: 'Druida', hitDie: 'd8', primary: ['SAB'], saves: ['INT', 'SAB'], multiclassReq: { type: 'AND', stats: ['SAB'] }, casterType: 'full', desc: 'Sacerdote de la Antigua Fe que adopta formas animales y domina la naturaleza.' },
  { id: 'explorador', name: 'Explorador', hitDie: 'd10', primary: ['DES', 'SAB'], saves: ['FUE', 'DES'], multiclassReq: { type: 'AND', stats: ['DES', 'SAB'] }, casterType: 'half', desc: 'Cazador y rastreador de las tierras salvajes con conjuros desde nivel 1.' },
  { id: 'guerrero', name: 'Guerrero', hitDie: 'd10', primary: ['FUE', 'DES'], saves: ['FUE', 'CON'], multiclassReq: { type: 'OR', stats: ['FUE', 'DES'] }, casterType: 'none', desc: 'Maestro incomparable de las armas, armaduras y tácticas marciales.' },
  { id: 'hechicero', name: 'Hechicero', hitDie: 'd6', primary: ['CAR'], saves: ['CON', 'CAR'], multiclassReq: { type: 'AND', stats: ['CAR'] }, casterType: 'full', desc: 'Lanzador innato cuya magia fluye directamente de su linaje arcano.' },
  { id: 'mago', name: 'Mago', hitDie: 'd6', primary: ['INT'], saves: ['INT', 'SAB'], multiclassReq: { type: 'AND', stats: ['INT'] }, casterType: 'full', desc: 'Erudito de lo arcano capaz de manipular la estructura misma de la realidad.' },
  { id: 'monje', name: 'Monje', hitDie: 'd8', primary: ['DES', 'SAB'], saves: ['FUE', 'DES'], multiclassReq: { type: 'AND', stats: ['DES', 'SAB'] }, casterType: 'none', desc: 'Maestro de las artes marciales que canaliza su Concentración interior.' },
  { id: 'paladin', name: 'Paladín', hitDie: 'd10', primary: ['FUE', 'CAR'], saves: ['SAB', 'CAR'], multiclassReq: { type: 'AND', stats: ['FUE', 'CAR'] }, casterType: 'half', desc: 'Guerrero sagrado ligado a un juramento con magia divina desde nivel 1.' },
  { id: 'picaro', name: 'Pícaro', hitDie: 'd8', primary: ['DES'], saves: ['DES', 'INT'], multiclassReq: { type: 'AND', stats: ['DES'] }, casterType: 'none', desc: 'Especialista en sigilo, astucia y ataques furtivos precisos.' }
];

export const BACKGROUNDS_2024 = [
  { id: 'acolito', name: 'Acólito', allowedStats: ['INT', 'SAB', 'CAR'], originFeat: 'Iniciado en la magia (Clérigo)', magicInitiate: 'clerigo', skills: ['Perspicacia', 'Religión'] },
  { id: 'artesano', name: 'Artesano', allowedStats: ['FUE', 'DES', 'INT'], originFeat: 'Fabricante', skills: ['Investigación', 'Persuasión'] },
  { id: 'artista', name: 'Artista', allowedStats: ['FUE', 'DES', 'CAR'], originFeat: 'Músico', skills: ['Acrobacias', 'Interpretación'] },
  { id: 'charlatan', name: 'Charlatán', allowedStats: ['DES', 'CON', 'CAR'], originFeat: 'Habilidoso', skills: ['Engaño', 'Juego de Manos'] },
  { id: 'criminal', name: 'Criminal', allowedStats: ['DES', 'CON', 'INT'], originFeat: 'Alerta', skills: ['Juego de Manos', 'Sigilo'] },
  { id: 'ermitano', name: 'Ermitaño', allowedStats: ['CON', 'SAB', 'CAR'], originFeat: 'Sanador', skills: ['Medicina', 'Religión'] },
  { id: 'escriba', name: 'Escriba', allowedStats: ['DES', 'INT', 'SAB'], originFeat: 'Habilidoso', skills: ['Investigación', 'Percepción'] },
  { id: 'granjero', name: 'Granjero', allowedStats: ['FUE', 'CON', 'SAB'], originFeat: 'Duro', skills: ['Naturaleza', 'Trato con Animales'] },
  { id: 'guardia', name: 'Guardia', allowedStats: ['FUE', 'INT', 'SAB'], originFeat: 'Alerta', skills: ['Atletismo', 'Percepción'] },
  { id: 'guia', name: 'Guía', allowedStats: ['DES', 'CON', 'SAB'], originFeat: 'Iniciado en la magia (Druida)', magicInitiate: 'druida', skills: ['Sigilo', 'Supervivencia'] },
  { id: 'huerfano', name: 'Huérfano', allowedStats: ['DES', 'SAB', 'CAR'], originFeat: 'Afortunado', skills: ['Juego de Manos', 'Sigilo'] },
  { id: 'marinero', name: 'Marinero', allowedStats: ['FUE', 'DES', 'SAB'], originFeat: 'Pendenciero de taberna', skills: ['Acrobacias', 'Percepción'] },
  { id: 'mercader', name: 'Mercader', allowedStats: ['CON', 'INT', 'CAR'], originFeat: 'Afortunado', skills: ['Persuasión', 'Trato con Animales'] },
  { id: 'noble', name: 'Noble', allowedStats: ['FUE', 'INT', 'CAR'], originFeat: 'Habilidoso', skills: ['Historia', 'Persuasión'] },
  { id: 'sabio', name: 'Sabio', allowedStats: ['CON', 'INT', 'SAB'], originFeat: 'Iniciado en la magia (Mago)', magicInitiate: 'mago', skills: ['Conocimiento Arcano', 'Historia'] },
  { id: 'soldado', name: 'Soldado', allowedStats: ['FUE', 'DES', 'CON'], originFeat: 'Atacante salvaje', skills: ['Atletismo', 'Intimidación'] }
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
  bgBonusMode: '2-1', // '2-1' | '1-1-1'
  bgPlus2: 'FUE',
  bgPlus1A: 'CON',
  bgPlus1B: 'DES',
  bgPlus1C: 'CON',
  statMethod: 'pointBuy', // 'pointBuy' | 'standard' | 'manual'
  baseStats: { FUE: 15, DES: 14, CON: 13, INT: 12, SAB: 10, CAR: 8 },
  statOverrides: { FUE: '', DES: '', CON: '', INT: '', SAB: '', CAR: '' },
  statMiscBonuses: { FUE: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 },
  spells: [],
  customSkills: [],
  // Detalles y Apariencia (D&D Beyond Step 2)
  alignment: 'Neutral Bueno',
  faith: '',
  lifestyle: 'modesto',
  hair: '',
  skin: '',
  eyes: '',
  height: '',
  weight: '',
  age: '',
  gender: '',
  // Características Personales
  personalityTraits: '',
  ideals: '',
  bonds: '',
  flaws: '',
  // Notas Estructuradas
  organizations: '',
  allies: '',
  enemies: '',
  notes: '',
  otherNotes: '',
  // Equipo y Monedas (D&D Beyond Step 5)
  startingEquipmentMode: 'equipment', // 'equipment' | 'gold'
  inventory: [
    { id: 'espada_larga', qty: 1, equipped: true },
    { id: 'escudo', qty: 1, equipped: true },
    { id: 'paquete_explorador', qty: 1, equipped: false }
  ],
  currency: {
    pp: 0,
    gp: 15,
    ep: 0,
    sp: 0,
    cp: 0
  }
};