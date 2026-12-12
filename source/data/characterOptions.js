export const SPECIES_DATA = [
  {
    id: 'enano',
    name: 'Enano',
    size: 'Mediano',
    speed: 25,
    abilityBonus: { CON: 2 },
    bonusLabel: '+2 CON',
    traits: [
      'Visión en la oscuridad (60 pies)',
      'Resistencia enana (ventaja y resistencia vs veneno)',
      'Entrenamiento de combate enano',
      'Afinidad con la piedra'
    ],
    subraces: [
      {
        id: 'enano-colinas',
        name: 'Enano de las colinas',
        abilityBonus: { SAB: 1 },
        bonusLabel: '+1 SAB',
        traits: ['Aguante enano (+1 PG máximo por nivel)']
      },
      {
        id: 'enano-montanas',
        name: 'Enano de las montañas',
        abilityBonus: { FUE: 2 },
        bonusLabel: '+2 FUE',
        traits: ['Entrenamiento con armaduras enanas (ligeras y medias)']
      }
    ]
  },
  {
    id: 'elfo',
    name: 'Elfo',
    size: 'Mediano',
    speed: 30,
    abilityBonus: { DES: 2 },
    bonusLabel: '+2 DES',
    traits: [
      'Visión en la oscuridad (60 pies)',
      'Sentidos agudos (competencia en Percepción)',
      'Ascendencia feérica (ventaja vs hechizo, inmune a dormir por magia)',
      'Trance (4 horas de meditación)'
    ],
    subraces: [
      {
        id: 'alto-elfo',
        name: 'Alto elfo',
        abilityBonus: { INT: 1 },
        bonusLabel: '+1 INT',
        traits: ['Entrenamiento con armas élficas', 'Truco de mago adicional', 'Idioma adicional']
      },
      {
        id: 'elfo-bosques',
        name: 'Elfo de los bosques',
        abilityBonus: { SAB: 1 },
        bonusLabel: '+1 SAB',
        traits: ['Pies veloces (velocidad base 35 pies)', 'Máscara de la espesura']
      },
      {
        id: 'elfo-oscuro',
        name: 'Elfo oscuro (Drow)',
        abilityBonus: { CAR: 1 },
        bonusLabel: '+1 CAR',
        traits: ['Visión en la oscuridad superior (120 pies)', 'Sensibilidad a la luz solar', 'Magia drow']
      }
    ]
  },
  {
    id: 'mediano',
    name: 'Mediano',
    size: 'Pequeño',
    speed: 25,
    abilityBonus: { DES: 2 },
    bonusLabel: '+2 DES',
    traits: [
      'Afortunado (repetir 1 en d20 de ataque, prueba o salvación)',
      'Valiente (ventaja en salvaciones contra asustado)',
      'Agilidad de mediano (moverse a través del espacio de criaturas mayores)'
    ],
    subraces: [
      {
        id: 'mediano-piesligeros',
        name: 'Mediano piesligeros',
        abilityBonus: { CAR: 1 },
        bonusLabel: '+1 CAR',
        traits: ['Sigiloso por naturaleza (esconderse tras criaturas medianas o mayores)']
      },
      {
        id: 'mediano-fornido',
        name: 'Mediano fornido',
        abilityBonus: { CON: 1 },
        bonusLabel: '+1 CON',
        traits: ['Resistencia de los fornidos (ventaja y resistencia vs veneno)']
      }
    ]
  },
  {
    id: 'humano',
    name: 'Humano',
    size: 'Mediano',
    speed: 30,
    abilityBonus: { FUE: 1, DES: 1, CON: 1, INT: 1, SAB: 1, CAR: 1 },
    bonusLabel: '+1 a todas las características',
    traits: [
      '+1 a todas las puntuaciones de característica',
      'Idioma adicional a elección'
    ],
    subraces: []
  },
  {
    id: 'draconido',
    name: 'Dracónido',
    size: 'Mediano',
    speed: 30,
    abilityBonus: { FUE: 2, CAR: 1 },
    bonusLabel: '+2 FUE, +1 CAR',
    traits: [
      'Linaje dracónico (determina tipo de daño y forma del aliento)',
      'Arma de aliento (2d6 inicial, escalable)',
      'Resistencia al daño según linaje dracónico'
    ],
    subraces: []
  },
  {
    id: 'gnomo',
    name: 'Gnomo',
    size: 'Pequeño',
    speed: 25,
    abilityBonus: { INT: 2 },
    bonusLabel: '+2 INT',
    traits: [
      'Visión en la oscuridad (60 pies)',
      'Astucia gnoma (ventaja en salvaciones de INT, SAB y CAR contra magia)'
    ],
    subraces: [
      {
        id: 'gnomo-bosques',
        name: 'Gnomo de los bosques',
        abilityBonus: { DES: 1 },
        bonusLabel: '+1 DES',
        traits: ['Ilusionista nato (truco Ilusión menor)', 'Hablar con las bestias pequeñas']
      },
      {
        id: 'gnomo-rocas',
        name: 'Gnomo de las rocas',
        abilityBonus: { CON: 1 },
        bonusLabel: '+1 CON',
        traits: ['Saber de artífice', 'Manitas (mecanismos de relojería diminutos)']
      }
    ]
  },
  {
    id: 'semielfo',
    name: 'Semielfo',
    size: 'Mediano',
    speed: 30,
    abilityBonus: { CAR: 2 },
    bonusLabel: '+2 CAR y +1 a otras dos características',
    traits: [
      '+2 Carisma y +1 a otras dos características distintas a elección',
      'Visión en la oscuridad (60 pies)',
      'Ascendencia feérica',
      'Versatilidad con habilidades (competencia en 2 habilidades a elección)'
    ],
    subraces: []
  },
  {
    id: 'semiorco',
    name: 'Semiorco',
    size: 'Mediano',
    speed: 30,
    abilityBonus: { FUE: 2, CON: 1 },
    bonusLabel: '+2 FUE, +1 CON',
    traits: [
      'Visión en la oscuridad (60 pies)',
      'Amenazador (competencia en Intimidación)',
      'Aguante implacable (quedar a 1 PG en vez de 0 una vez por descanso largo)',
      'Ataques salvajes (un dado adicional de daño en golpes críticos cuerpo a cuerpo)'
    ],
    subraces: []
  },
  {
    id: 'tiefling',
    name: 'Tiefling',
    size: 'Mediano',
    speed: 30,
    abilityBonus: { CAR: 2, INT: 1 },
    bonusLabel: '+2 CAR, +1 INT',
    traits: [
      'Visión en la oscuridad (60 pies)',
      'Resistencia infernal (resistencia al daño de fuego)',
      'Legado infernal (Taumaturgia, Reprensión infernal nv. 3, Oscuridad nv. 5)'
    ],
    subraces: []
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
  { id: 'monje', name: 'Monje', hitDie: 'd8', primary: ['DES', 'SAB'], saves: ['FUE', 'DES'], multiclassReq: { type: 'AND', stats: ['DES', 'SAB'] }, casterType: 'none', desc: 'Maestro de las artes marciales que canaliza la energía del Ki.' },
  { id: 'paladin', name: 'Paladín', hitDie: 'd10', primary: ['FUE', 'CAR'], saves: ['SAB', 'CAR'], multiclassReq: { type: 'AND', stats: ['FUE', 'CAR'] }, casterType: 'half', desc: 'Guerrero sagrado ligado a un juramento inviolable.' },
  { id: 'picaro', name: 'Pícaro', hitDie: 'd8', primary: ['DES'], saves: ['DES', 'INT'], multiclassReq: { type: 'AND', stats: ['DES'] }, casterType: 'none', desc: 'Especialista en sigilo, astucia y ataques furtivos precisos.' }
];

export const BACKGROUNDS_2014 = [
  { id: 'acolito', name: 'Acólito', skills: ['Perspicacia', 'Religión'], toolsAndLanguages: 'Dos idiomas adicionales', feature: 'Refugio de los fieles' },
  { id: 'artesano-gremial', name: 'Artesano gremial', skills: ['Perspicacia', 'Persuasión'], toolsAndLanguages: 'Herramientas de artesano (1), 1 idioma', feature: 'Membresía gremial' },
  { id: 'artista', name: 'Artista', skills: ['Acrobacias', 'Interpretación'], toolsAndLanguages: 'Útiles de disfraz, instrumento musical (1)', feature: 'Por aclamación popular' },
  { id: 'charlatan', name: 'Charlatán', skills: ['Engaño', 'Juego de Manos'], toolsAndLanguages: 'Útiles de disfraz, kit de falsificación', feature: 'Identidad falsa' },
  { id: 'criminal', name: 'Criminal', skills: ['Engaño', 'Sigilo'], toolsAndLanguages: 'Un tipo de juego, herramientas de ladrón', feature: 'Contacto criminal' },
  { id: 'ermitano', name: 'Ermitaño', skills: ['Medicina', 'Religión'], toolsAndLanguages: 'Útiles de herborista, 1 idioma', feature: 'Descubrimiento' },
  { id: 'forastero', name: 'Forastero', skills: ['Atletismo', 'Supervivencia'], toolsAndLanguages: 'Instrumento musical (1), 1 idioma', feature: 'Vagabundo' },
  { id: 'heroe-pueblo', name: 'Héroe del pueblo', skills: ['Supervivencia', 'Trato con Animales'], toolsAndLanguages: 'Herramientas de artesano (1), vehículos (tierra)', feature: 'Hospitalidad rústica' },
  { id: 'huerfano', name: 'Huérfano', skills: ['Juego de Manos', 'Sigilo'], toolsAndLanguages: 'Útiles de disfraz, herramientas de ladrón', feature: 'Secretos de la ciudad' },
  { id: 'marinero', name: 'Marinero', skills: ['Atletismo', 'Percepción'], toolsAndLanguages: 'Herramientas de navegante, vehículos (agua)', feature: 'Pasaje en barco' },
  { id: 'noble', name: 'Noble', skills: ['Historia', 'Persuasión'], toolsAndLanguages: 'Un tipo de juego, 1 idioma', feature: 'Posición privilegiada' },
  { id: 'sabio', name: 'Sabio', skills: ['Conocimiento Arcano', 'Historia'], toolsAndLanguages: 'Dos idiomas adicionales', feature: 'Investigador' },
  { id: 'soldado', name: 'Soldado', skills: ['Atletismo', 'Intimidación'], toolsAndLanguages: 'Un tipo de juego, vehículos (tierra)', feature: 'Rango militar' }
];

// Alias de compatibilidad por si algún módulo secundario lo referencia
export const BACKGROUNDS_2024 = BACKGROUNDS_2014;

export const EMPTY_CHARACTER = {
  id: '',
  name: '',
  speciesId: 'humano',
  subraceId: '',
  halfElfBonuses: ['DES', 'CON'],
  primaryClassId: 'guerrero',
  primaryLevel: 1,
  secondaryClassId: '',
  secondaryLevel: 0,
  backgroundId: 'soldado',
  statMethod: 'pointBuy', // 'pointBuy' | 'standard' | 'manual'
  baseStats: { FUE: 15, DES: 14, CON: 13, INT: 12, SAB: 10, CAR: 8 },
  spells: [],
  notes: ''
};