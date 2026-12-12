// Progresión de espacios de conjuro por nivel de lanzador (1-20)
export const FULL_CASTER_SLOTS = {
  1: [2], 2: [3], 3: [4, 2], 4: [4, 3], 5: [4, 3, 2],
  6: [4, 3, 3], 7: [4, 3, 3, 1], 8: [4, 3, 3, 2], 9: [4, 3, 3, 3, 1], 10: [4, 3, 3, 3, 2],
  11: [4, 3, 3, 3, 2, 1], 12: [4, 3, 3, 3, 2, 1], 13: [4, 3, 3, 3, 2, 1, 1], 14: [4, 3, 3, 3, 2, 1, 1],
  15: [4, 3, 3, 3, 2, 1, 1, 1], 16: [4, 3, 3, 3, 2, 1, 1, 1], 17: [4, 3, 3, 3, 2, 1, 1, 1, 1],
  18: [4, 3, 3, 3, 3, 1, 1, 1, 1], 19: [4, 3, 3, 3, 3, 2, 1, 1, 1], 20: [4, 3, 3, 3, 3, 2, 2, 1, 1]
};

export const HALF_CASTER_SLOTS = {
  1: [], 2: [2], 3: [3], 4: [3], 5: [4, 2],
  6: [4, 2], 7: [4, 3], 8: [4, 3], 9: [4, 3, 2], 10: [4, 3, 2],
  11: [4, 3, 3], 12: [4, 3, 3], 13: [4, 3, 3, 1], 14: [4, 3, 3, 1],
  15: [4, 3, 3, 2], 16: [4, 3, 3, 2], 17: [4, 3, 3, 3, 1], 18: [4, 3, 3, 3, 1],
  19: [4, 3, 3, 3, 2], 20: [4, 3, 3, 3, 2]
};

export const WARLOCK_SLOTS = {
  1: { slots: 1, level: 1 }, 2: { slots: 2, level: 1 }, 3: { slots: 2, level: 2 }, 4: { slots: 2, level: 2 },
  5: { slots: 2, level: 3 }, 6: { slots: 2, level: 3 }, 7: { slots: 2, level: 4 }, 8: { slots: 2, level: 4 },
  9: { slots: 2, level: 5 }, 10: { slots: 2, level: 5 }, 11: { slots: 3, level: 5 }, 12: { slots: 3, level: 5 },
  13: { slots: 3, level: 5 }, 14: { slots: 3, level: 5 }, 15: { slots: 3, level: 5 }, 16: { slots: 3, level: 5 },
  17: { slots: 4, level: 5 }, 18: { slots: 4, level: 5 }, 19: { slots: 4, level: 5 }, 20: { slots: 4, level: 5 }
};

export const SPELLS_CATALOG = [
  // Trucos (Nivel 0)
  { name: 'Saeta de fuego', level: 0, school: 'Evocación', classes: ['mago', 'hechicero'] },
  { name: 'Estallido arcano', level: 0, school: 'Evocación', classes: ['brujo'] },
  { name: 'Llama sagrada', level: 0, school: 'Evocación', classes: ['clerigo'] },
  { name: 'Orientación divina', level: 0, school: 'Adivinación', classes: ['clerigo', 'druida'] },
  { name: 'Prestidigitación', level: 0, school: 'Transmutación', classes: ['bardo', 'brujo', 'hechicero', 'mago'] },
  { name: 'Burla cruel', level: 0, school: 'Encantamiento', classes: ['bardo'] },
  // Nivel 1
  { name: 'Proyectil mágico', level: 1, school: 'Evocación', classes: ['mago', 'hechicero'] },
  { name: 'Escudo', level: 1, school: 'Abjuración', classes: ['mago', 'hechicero'] },
  { name: 'Curar heridas', level: 1, school: 'Abjuración', classes: ['bardo', 'clerigo', 'druida', 'paladin', 'explorador'] },
  { name: 'Bendecir', level: 1, school: 'Encantamiento', classes: ['clerigo', 'paladin'] },
  { name: 'Mal de ojo', level: 1, school: 'Encantamiento', classes: ['brujo'] },
  { name: 'Marca del cazador', level: 1, school: 'Adivinación', classes: ['explorador'] },
  // Nivel 2
  { name: 'Paso brumoso', level: 2, school: 'Conjuración', classes: ['brujo', 'hechicero', 'mago'] },
  { name: 'Arma espiritual', level: 2, school: 'Evocación', classes: ['clerigo'] },
  { name: 'Inmovilizar persona', level: 2, school: 'Encantamiento', classes: ['bardo', 'brujo', 'clerigo', 'druida', 'hechicero', 'mago'] },
  { name: 'Pasar sin dejar rastro', level: 2, school: 'Abjuración', classes: ['druida', 'explorador'] },
  // Nivel 3
  { name: 'Bola de fuego', level: 3, school: 'Evocación', classes: ['hechicero', 'mago'] },
  { name: 'Contraconjuro', level: 3, school: 'Abjuración', classes: ['brujo', 'hechicero', 'mago'] },
  { name: 'Espíritus guardianes', level: 3, school: 'Conjuración', classes: ['clerigo'] },
  { name: 'Revivir', level: 3, school: 'Nigromancia', classes: ['clerigo', 'druida', 'paladin', 'explorador'] },
  // Nivel 4
  { name: 'Puerta dimensional', level: 4, school: 'Conjuración', classes: ['bardo', 'brujo', 'hechicero', 'mago'] },
  { name: 'Destierro', level: 4, school: 'Abjuración', classes: ['brujo', 'clerigo', 'hechicero', 'mago', 'paladin'] },
  { name: 'Polimorfar', level: 4, school: 'Transmutación', classes: ['bardo', 'druida', 'hechicero', 'mago'] },
  // Nivel 5
  { name: 'Muro de fuerza', level: 5, school: 'Evocación', classes: ['mago'] },
  { name: 'Curar heridas en masa', level: 5, school: 'Abjuración', classes: ['bardo', 'clerigo', 'druida'] },
  { name: 'Golpe destructor', level: 5, school: 'Evocación', classes: ['paladin'] },
  // Nivel 6
  { name: 'Desintegrar', level: 6, school: 'Transmutación', classes: ['hechicero', 'mago'] },
  { name: 'Sanar', level: 6, school: 'Abjuración', classes: ['clerigo', 'druida'] },
  // Nivel 7
  { name: 'Teleportar', level: 7, school: 'Conjuración', classes: ['bardo', 'hechicero', 'mago'] },
  { name: 'Resurrección', level: 7, school: 'Nigromancia', classes: ['bardo', 'clerigo'] },
  // Nivel 8
  { name: 'Mente en blanco', level: 8, school: 'Abjuración', classes: ['bardo', 'mago'] },
  { name: 'Terremoto', level: 8, school: 'Transmutación', classes: ['clerigo', 'druida', 'hechicero'] },
  // Nivel 9
  { name: 'Deseo', level: 9, school: 'Conjuración', classes: ['hechicero', 'mago'] },
  { name: 'Resurrección verdadera', level: 9, school: 'Nigromancia', classes: ['clerigo', 'druida'] },
  { name: 'Tromba de meteoritos', level: 9, school: 'Evocación', classes: ['hechicero', 'mago'] }
];