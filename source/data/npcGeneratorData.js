import { newId } from '../lib/ids';
// Tablas oficiales del Capítulo 4 de la Guía del Dungeon Master (DMG) para creación de PNJs

export const NPC_FIRST_NAMES = [
  'Aldric', 'Bram', 'Caelum', 'Darian', 'Edric', 'Faelan', 'Garrick', 'Hadrian',
  'Ivor', 'Joren', 'Kaelen', 'Lucian', 'Maelis', 'Nolan', 'Orin', 'Peren',
  'Alina', 'Brenna', 'Celine', 'Dahlia', 'Elara', 'Freya', 'Gwendolyn', 'Helena',
  'Isolde', 'Jaina', 'Kira', 'Lyra', 'Mira', 'Nadia', 'Ophelia', 'Rowena',
  'Seraphina', 'Talia', 'Valeria', 'Ysolde'
];

export const NPC_SURNAMES = [
  'Valen', 'Sombraplata', 'Hierrogris', 'Cuervo', 'Alba', 'Robledal', 'Vientonorte',
  'Piedrafría', 'Espina', 'Lanzaalta', 'Ríoclaro', 'Ceniza', 'Montenegro', 'Estrella',
  'Colmillorojo', 'Bruma', 'Halcón', 'Guardiafirme', 'Sendaoscura', 'Oropel'
];

export const NPC_ROLES = [
  'Posadero / Tabernero',
  'Capitán de la Guardia',
  'Mercader Ambulante',
  'Erudito / Archivista',
  'Sacerdote / Acólito',
  'Herrero / Artesano',
  'Noble Local / Magistrado',
  'Contrabandista / Informante',
  'Cazarrecompensas / Mercenario',
  'Alquimista / Herbolario',
  'Explorador / Guía de Caminos',
  'Líder de Gremio / Villano Menor'
];

export const NPC_APPEARANCES = [
  'Joyas llamativas: pendientes, collares, anillos o brazaletes ostentosos',
  'Piercings visibles en orejas, nariz, cejas o labios',
  'Ropas extravagantes, exóticas o de colores muy vivos',
  'Ropas formales, impecables y de corte distinguido',
  'Ropas andrajosas, sucias o llenas de remiendos',
  'Cicatriz pronunciada que cruza el rostro o el cuello',
  'Faltan varios dientes (visible al hablar o sonreír)',
  'Faltan uno o más dedos en una mano',
  'Color de ojos inusual (violeta, ámbar intenso, heterocromía)',
  'Tatuajes visibles con símbolos arcanos, tribales o náuticos',
  'Marca de nacimiento llamativa en el rostro o las manos',
  'Color de piel inusual o pálido como el mármol',
  'Completamente calvo, con la cabeza afeitada y pulida',
  'Barba o cabellera larga cuidadosamente trenzada',
  'Cabello de color inusual o con mechones plateados prematuros',
  'Tic nervioso ocular o movimiento involuntario en la mejilla',
  'Nariz aguileña pronunciada o visiblemente rota varias veces',
  'Postura encorvada, rígida o cojera marcada al caminar',
  'Belleza extraordinaria que atrae miradas al instante',
  'Fealdad marcada o rasgos severamente asimétricos'
];

export const NPC_ABILITIES = [
  { key: 'FUE', high: 'Fuerza (musculoso, corpulento, imponente)', low: 'Fuerza (débil, enclenque, frágil)' },
  { key: 'DES', high: 'Destreza (ágil, reflejos rápidos, grácil)', low: 'Destreza (torpe, patoso, rígido)' },
  { key: 'CON', high: 'Constitución (robusto, resistente, incansable)', low: 'Constitución (enfermizo, pálido, sin aliento)' },
  { key: 'INT', high: 'Inteligencia (erudito, analítico, mente aguda)', low: 'Inteligencia (lento de comprensión, ingenuo)' },
  { key: 'SAB', high: 'Sabiduría (perceptivo, intuitivo, sensato)', low: 'Sabiduría (distraído, imprudente, despistado)' },
  { key: 'CAR', high: 'Carisma (persuasivo, magnético, líder nato)', low: 'Carisma (aburrido, antipático, intimidante sin querer)' }
];

export const NPC_TALENTS = [
  'Toca un instrumento musical con maestría',
  'Habla varios idiomas con fluidez',
  'Increíblemente suertudo en juegos y situaciones cotidianas',
  'Memoria fotográfica / perfecta para rostros y datos',
  'Excelente trato con los animales',
  'Se lleva de maravilla con los niños',
  'Resuelve acertijos y enigmas con facilidad pasmosa',
  'Experto en un juego de mesa o de taberna (ajedrez, dados, cartas)',
  'Gran imitador de voces y acentos',
  'Dibuja retratos y mapas con gran precisión',
  'Pinta cuadros y miniaturas con talento artístico',
  'Canta con una voz melodiosa y potente',
  'Bebe más que nadie sin perder la compostura',
  'Carpintero y tallador experto',
  'Cocinero extraordinario capaz de improvisar banquetes',
  'Lanzador experto de dardos y cuchillos',
  'Malabarista y acróbata consumado',
  'Actor talentoso y maestro del disfraz',
  'Bailarín experimentado en danzas nobles y populares',
  'Conoce el argot de los ladrones y señales ocultas'
];

export const NPC_MANNERISMS = [
  'Propenso a cantar, silbar o tararear en voz baja',
  'Habla en rima o con cadencia poética peculiar',
  'Voz particularmente grave o extremadamente aguda',
  'Arrastra las palabras, cecea o tartamudea ligeramente',
  'Enuncia cada sílaba con excesiva claridad',
  'Habla casi a gritos incluso en conversaciones privadas',
  'Susurra constantemente obligando a acercarse para oírlo',
  'Usa discursos floridos y palabras rebuscadas',
  'Usa palabras cultas de forma equivocada con frecuencia',
  'Suelta juramentos y exclamaciones pintorescas sin parar',
  'Hace bromas o juegos de palabras constantemente',
  'Propenso a lanzar predicciones fatídicas sobre todo',
  'Inquieto: tamborilea los dedos o manipula una moneda',
  'Bizquea o entrecierra los ojos al mirar a alguien',
  'Mira al vacío como si escuchara voces lejanas',
  'Mastica hojas secas, tabaco o una ramita continuamente',
  'Golpea el suelo con el pie de forma rítmica',
  'Se retuerce un mechón de cabello o se tira de la barba',
  'Se frota las manos nervioso cada vez que habla',
  'Se muerde las uñas o los nudillos cuando piensa'
];

export const NPC_INTERACTION_TRAITS = [
  'Argumentativo (discute cualquier detalle)',
  'Arrogante (mira a los demás por encima del hombro)',
  'Ruidoso y fanfarrón',
  'Grosero y directo sin filtros',
  'Curioso (hace preguntas personales sin parar)',
  'Amistoso y hospitalario',
  'Honesto hasta la brutalidad',
  'Irascible (estalla con facilidad)',
  'Irritable y impaciente',
  'Ponderado y reflexivo antes de responder',
  'Tranquilo e imperturbable',
  'Suspicaz (desconfía de las intenciones de todos)'
];

export const NPC_IDEALS_BY_ALIGNMENT = {
  LB: ['Honor (el deber y la palabra dada están por encima de todo)', 'Equidad (la ley debe proteger por igual al débil y al poderoso)', 'Responsabilidad (cada cual debe cumplir su papel en la sociedad)'],
  NB: ['Caridad (ayudar a quien lo necesita es el mayor bien)', 'Bien Mayor (el bienestar colectivo supera el interés propio)', 'Vida (toda vida merece ser protegida y preservada)'],
  CB: ['Libertad (nadie debería vivir bajo cadenas ni tiranías)', 'Cambio (las viejas estructuras deben renovarse para mejorar)', 'Autosacrificio (darlo todo para liberar a otros)'],
  LN: ['Tradición (las costumbres ancestrales sostienen el mundo)', 'Lógica (las emociones nublan el juicio; solo importa la razón)', 'Comunidad (el orden social garantiza la supervivencia)'],
  N: ['Equilibrio (ni el bien ni el mal deben dominar por completo)', 'Conocimiento (comprender el mundo vale más que juzgarlo)', 'Vivir y dejar vivir (no entrometerse en asuntos ajenos)'],
  CN: ['Independencia (soy dueño único de mi destino)', 'Creatividad (romper las reglas para crear algo nuevo)', 'Capricho (seguir el impulso del momento sin ataduras)'],
  LM: ['Dominación (los fuertes deben gobernar y los débiles obedecer)', 'Poder (la autoridad absoluta es la única seguridad)', 'Retribución (toda afrenta debe castigarse con creces)'],
  NM: ['Codicia (haré cualquier cosa por acumular riqueza)', 'Aspiración (ascenderé sin importar a quién deba pisar)', 'Supervivencia (mi propio pellejo es lo único que importa)'],
  CM: ['Matanza (la destrucción y el caos revelan la verdadera naturaleza)', 'Dolor (el sufrimiento ajeno es mi mayor deleite)', 'Sin límites (ninguna ley ni moral puede detenerme)']
};

export const NPC_BONDS = [
  'Dedicado a cumplir una meta personal de por vida',
  'Protector feroz de sus familiares cercanos',
  'Protector leal de sus colegas, gremio o compatriotas',
  'Leal hasta la muerte a un benefactor, patrón o empleador',
  'Cautivado por un interés romántico secreto o imposible',
  'Atraído por un lugar especial al que jura regresar o defender',
  'Protector de un recuerdo sentimental de alguien perdido',
  'Protector de una posesión valiosa o reliquia familiar',
  'Consumido por la búsqueda de venganza contra un enemigo',
  'Endeudado con alguien poderoso que puede cobrar el favor en cualquier momento'
];

export const NPC_FLAWS = [
  'Susceptible a un romance prohibido o imprudente',
  'Disfruta en secreto de placeres decadentes o costosos',
  'Arrogancia desmedida que le hace subestimar peligros',
  'Envidia profundamente las posesiones o el puesto de otro',
  'Codicia abrumadora cuando ve oro o gemas',
  'Propenso a ataques de ira incontrolable',
  'Tiene un enemigo poderoso que lo busca activamente',
  'Fobia específica paralizante (oscuridad, fuego, magia, alturas)',
  'Oculta una historia pasada vergonzosa o escandalosa',
  'Cometió un crimen o fechoría secreta que podría arruinarlo',
  'Posesión de saber prohibido que atrae fuerzas peligrosas',
  'Temeridad imprudente: nunca retrocede ante un reto'
];

const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

/** Genera un PNJ completo siguiendo las tablas del Capítulo 4 del DMG. */
export function generateRandomNpc(overrides = {}) {
  const alignments = Object.keys(NPC_IDEALS_BY_ALIGNMENT);
  const alignment = overrides.alignment || pickRandom(alignments);
  const highIdx = Math.floor(Math.random() * NPC_ABILITIES.length);
  let lowIdx = Math.floor(Math.random() * NPC_ABILITIES.length);
  if (lowIdx === highIdx) lowIdx = (highIdx + 1) % NPC_ABILITIES.length;

  const firstName = pickRandom(NPC_FIRST_NAMES);
  const surname = pickRandom(NPC_SURNAMES);

  return {
    id: newId('w'),
    category: 'npcs',
    name: overrides.name || `${firstName} ${surname}`,
    role: overrides.role || pickRandom(NPC_ROLES),
    location: overrides.location || '',
    alignment,
    appearance: pickRandom(NPC_APPEARANCES),
    highAbility: NPC_ABILITIES[highIdx].high,
    lowAbility: NPC_ABILITIES[lowIdx].low,
    talent: pickRandom(NPC_TALENTS),
    mannerism: pickRandom(NPC_MANNERISMS),
    interactionTrait: pickRandom(NPC_INTERACTION_TRAITS),
    ideal: pickRandom(NPC_IDEALS_BY_ALIGNMENT[alignment] || NPC_IDEALS_BY_ALIGNMENT.N),
    bond: pickRandom(NPC_BONDS),
    flaw: pickRandom(NPC_FLAWS),
    summary: ''
  };
}