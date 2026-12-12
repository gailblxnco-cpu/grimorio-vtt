// Datos iniciales precargados de campaña ("Crónicas de Valoria")
export const INITIAL_CAMPAIGN_DATA = {
  worldName: 'Crónicas de Valoria',
  characters: [
    {
      id: 'char-1',
      name: 'Lyra Valenwood',
      level: 5,
      speciesId: 'elfo',
      primaryClassId: 'mago',
      primaryLevel: 5,
      secondaryClassId: '',
      secondaryLevel: 0,
      backgroundId: 'sabio',
      statMethod: 'pointBuy',
      baseStats: { FUE: 8, DES: 14, CON: 14, INT: 15, SAB: 12, CAR: 8 },
      bgBonusMode: '2-1',
      bgPlus2: 'INT',
      bgPlus1A: 'CON',
      bgPlus1B: 'SAB',
      bgPlus1C: '',
      spells: [
        'Descarga de Fuego',
        'Prestidigitación',
        'Proyectil Mágico',
        'Escudo (Shield)',
        'Paso Brumoso',
        'Bola de Fuego',
        'Contrahechizo'
      ],
      notes: 'Archivista de la [[Torre de Cuarzo]] en [[Oakhaven]]. Busca los sellos de [[Aurelion]].'
    },
    {
      id: 'char-2',
      name: 'Thrain Martillo de Hierro',
      level: 5,
      speciesId: 'enano',
      primaryClassId: 'clerigo',
      primaryLevel: 5,
      secondaryClassId: '',
      secondaryLevel: 0,
      backgroundId: 'guardia',
      statMethod: 'standard',
      baseStats: { FUE: 14, DES: 10, CON: 13, INT: 8, SAB: 15, CAR: 12 },
      bgBonusMode: '2-1',
      bgPlus2: 'SAB',
      bgPlus1A: 'FUE',
      bgPlus1B: 'INT',
      bgPlus1C: '',
      spells: [
        'Llama Sagrada',
        'Guía (Guidance)',
        'Curar Heridas',
        'Bendición (Bless)',
        'Arma Espiritual',
        'Espíritus Guardianes',
        'Revivir (Revivify)'
      ],
      notes: 'Sacerdote de [[Aurelion]] y protector del [[Bastión del Alba]].'
    }
  ],
  worldEntries: [
    {
      id: 'w-1',
      category: 'settlements',
      name: 'Oakhaven',
      settlementType: 'Pueblo',
      population: 4200,
      government: 'República',
      defense: 'Milicia ciudadana y guardia de muralla (120 efectivos)',
      commerce: 'Centro maderero y comercio fluvial',
      summary:
        'Próspero pueblo ribereño gobernado por un consejo mercantil. Alberga la [[Torre de Cuarzo]] y sirve de base para [[El Pacto de la Brújula]]. El comandante [[Lord Vane]] vigila la frontera norte.'
    },
    {
      id: 'w-2',
      category: 'settlements',
      name: 'Valoria Capital',
      settlementType: 'Ciudad',
      population: 21500,
      government: 'Monarquía',
      defense: 'Ejército profesional de la Guardia Real (1,500 soldados)',
      commerce: 'Puerto marítimo internacional y gremios arcanos',
      summary:
        'La joya de la corona del reino, sede del trono y del gran templo de [[Aurelion]]. Mantiene tensas relaciones diplomáticas con [[Oakhaven]].'
    },
    {
      id: 'w-3',
      category: 'factions',
      name: 'El Pacto de la Brújula',
      factionType: 'Gremio de Exploradores y Eruditos',
      renownTarget: 10,
      renownNotes:
        'Rango 1: Mapa regional; Rango 3: Acceso a archivos de [[Oakhaven]]; Rango 10: Oficial de Expedición; Rango 25: Maestre Explorador; Rango 50: Gran Cartógrafo.',
      summary:
        'Organización dedicada a cartografiar ruinas antiguas. Financia expediciones desde [[Oakhaven]] y [[Valoria Capital]].'
    },
    {
      id: 'w-4',
      category: 'deities',
      name: 'Aurelion',
      alignment: 'LB',
      plane: 'Monte Celestia',
      domains: ['Luz', 'Vida', 'Guerra'],
      divineRank: 'Deidad Mayor',
      summary:
        'Señor del Sol Inquebrantable y la Justicia. Su clero protege [[Valoria Capital]] y bendice a los guardianes de [[Oakhaven]].'
    },
    {
      id: 'w-5',
      category: 'npcs',
      name: 'Lord Vane',
      role: 'Comandante de la Guardia / Antagonista Potencial',
      alignment: 'LN',
      location: 'Oakhaven',
      summary:
        'Veterano estratega que dirige la defensa de [[Oakhaven]]. Desconfía de los magos de la [[Torre de Cuarzo]] y busca aumentar su renombre en [[El Pacto de la Brújula]].'
    },
    {
      id: 'w-6',
      category: 'npcs',
      name: 'Torre de Cuarzo',
      role: 'Enclave Arcano / Academia',
      alignment: 'N',
      location: 'Oakhaven',
      summary:
        'Aguja cristalina en las afueras de [[Oakhaven]] donde se estudian las resonancias planares vinculadas a [[Monte Celestia]].'
    }
  ],
  mapData: {
    scale: 'kingdom', // 'provincial' (1 mi), 'kingdom' (6 mi), 'continental' (60 mi)
    customImage: '',
    pins: [
      { id: 'pin-1', x: 38, y: 48, entryId: 'w-1', label: 'Oakhaven', color: '#d4af37' },
      { id: 'pin-2', x: 68, y: 62, entryId: 'w-2', label: 'Valoria Capital', color: '#10b981' },
      { id: 'pin-3', x: 35, y: 42, entryId: 'w-6', label: 'Torre de Cuarzo', color: '#60a5fa' }
    ]
  },
  calendar: {
    months: [
      'Hammer (Invierno Profundo)',
      'Alturiak (Garra del Invierno)',
      'Ches (Ocaso)',
      'Tarsakh (Tormentas)',
      'Mirtul (Deshielo)',
      'Kythorn (Flores)',
      'Flamerule (Solsticio)',
      'Eleasis (Sol Alto)',
      'Eleint (Marchitar)',
      'Marpenoth (Caída de Hoja)',
      'Uktar (Podredumbre)',
      'Nightal (Noche Larga)'
    ],
    holidays: [
      'Midwinter (Entre Hammer y Alturiak)',
      'Greengrass (Entre Tarsakh y Mirtul)',
      'Midsummer (Entre Flamerule y Eleasis)',
      'Highharvestide (Entre Eleint y Marpenoth)'
    ],
    events: [
      {
        id: 'ev-1',
        year: '1489 CV',
        month: 'Mirtul (Deshielo)',
        day: '14',
        title: 'La Fractura del Velo',
        category: 'Apertura de una brecha planar',
        desc: 'Una anomalía arcana iluminó la [[Torre de Cuarzo]] cerca de [[Oakhaven]].'
      },
      {
        id: 'ev-2',
        year: '1492 CV',
        month: 'Flamerule (Solsticio)',
        day: '1',
        title: 'Edicto de la Corona',
        category: 'Surgimiento o caída de un líder / dinastía',
        desc: 'El Rey de [[Valoria Capital]] otorga autonomía mercantil a [[Oakhaven]].'
      }
    ]
  }
};
