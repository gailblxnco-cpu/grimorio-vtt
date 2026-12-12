import {
  ABILITY_KEYS,
  ABILITY_NAMES,
  BACKGROUNDS_2014,
  CLASSES_DATA,
  FULL_CASTER_SLOTS,
  POINT_BUY_COSTS,
  SPECIES_DATA,
  SPELLS_CATALOG,
  STANDARD_ARRAY,
  WARLOCK_SLOTS
} from '../data';

/** Calcula el modificador de característica D&D a partir de la puntuación. */
export function getAbilityModifier(score) {
  return Math.floor((score - 10) / 2);
}

/** Formatea un modificador numérico con signo explícito (+N o -N). */
export function formatMod(mod) {
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

/** Calcula los puntos gastados en Compra de Puntos (rango oficial 8-15). */
export function calculatePointBuySpent(baseStats) {
  let total = 0;
  for (const key of ABILITY_KEYS) {
    const val = baseStats[key];
    if (val < 8 || val > 15) return { validRange: false, total: 999 };
    total += POINT_BUY_COSTS[val];
  }
  return { validRange: true, total };
}

/** Verifica que los atributos base coincidan exactamente con el Arreglo Estándar. */
export function validateStandardArray(baseStats) {
  const values = ABILITY_KEYS.map((k) => baseStats[k]).sort((a, b) => b - a);
  const expected = [...STANDARD_ARRAY].sort((a, b) => b - a);
  return values.every((v, idx) => v === expected[idx]);
}

/** Determina el nivel máximo de espacio de conjuro disponible (PHB 2014: redondeo hacia abajo en 1/2 y 1/3). */
export function getMaxSpellSlotLevel(primaryClassId, primaryLevel, secondaryClassId, secondaryLevel) {
  const c1 = CLASSES_DATA.find((c) => c.id === primaryClassId);
  const c2 = CLASSES_DATA.find((c) => c.id === secondaryClassId);

  let effectiveCasterLevel = 0;
  let pactSlotLevel = 0;

  const addCasterContribution = (cls, lvl) => {
    if (!cls || lvl <= 0) return;
    if (cls.casterType === 'full') effectiveCasterLevel += lvl;
    else if (cls.casterType === 'half') effectiveCasterLevel += Math.floor(lvl / 2);
    else if (cls.casterType === 'third') effectiveCasterLevel += Math.floor(lvl / 3);
    else if (cls.casterType === 'pact') {
      pactSlotLevel = Math.max(pactSlotLevel, WARLOCK_SLOTS[lvl]?.level || 0);
    }
  };

  addCasterContribution(c1, primaryLevel);
  addCasterContribution(c2, secondaryLevel);

  let standardMax = 0;
  if (effectiveCasterLevel > 0) {
    const slots = FULL_CASTER_SLOTS[Math.min(20, effectiveCasterLevel)] || [];
    standardMax = slots.length;
  }

  return Math.max(standardMax, pactSlotLevel);
}

/** Calcula las puntuaciones finales aplicando los bonos de Raza y Subraza del PHB 2014. */
export function computeFinalStats(char) {
  const finalStats = { ...char.baseStats };
  const sp = SPECIES_DATA.find((s) => s.id === char.speciesId);

  if (sp) {
    if (sp.abilityBonus) {
      for (const [stat, bonus] of Object.entries(sp.abilityBonus)) {
        finalStats[stat] += bonus;
      }
    }

    if (sp.subraces && sp.subraces.length > 0) {
      const sub = sp.subraces.find((sr) => sr.id === char.subraceId) || sp.subraces[0];
      if (sub?.abilityBonus) {
        for (const [stat, bonus] of Object.entries(sub.abilityBonus)) {
          finalStats[stat] += bonus;
        }
      }
    }

    if (sp.id === 'semielfo' && Array.isArray(char.halfElfBonuses)) {
      const uniqueChoices = [...new Set(char.halfElfBonuses.filter((st) => st && st !== 'CAR'))].slice(0, 2);
      for (const st of uniqueChoices) {
        if (finalStats[st] !== undefined) {
          finalStats[st] += 1;
        }
      }
    }
  }

  return finalStats;
}

/** Audita un personaje completo frente a las reglas oficiales del PHB 2014. */
export function validateCharacterRules(char) {
  const errors = [];
  const warnings = [];
  const finalStats = computeFinalStats(char);

  if (!char.name || !char.name.trim()) {
    errors.push('El personaje debe tener un nombre válido.');
  }

  // 0. Valores enteros
  for (const k of ABILITY_KEYS) {
    if (!Number.isInteger(char.baseStats[k])) {
      errors.push(`La puntuación base de ${ABILITY_NAMES[k]} debe ser un número entero.`);
    }
  }

  // 1. Rango base en Compra de Puntos o Arreglo Estándar
  if (char.statMethod === 'pointBuy' || char.statMethod === 'standard') {
    for (const k of ABILITY_KEYS) {
      if (char.baseStats[k] < 8 || char.baseStats[k] > 15) {
        errors.push(
          `Atributo base ${ABILITY_NAMES[k]} (${char.baseStats[k]}) fuera de rango oficial [8–15] para ${
            char.statMethod === 'pointBuy' ? 'Compra de Puntos' : 'Arreglo Estándar'
          }.`
        );
      }
    }
  }

  // 1b. Tiradas manuales: 4d6 descartando el menor da valores entre 3 y 18
  if (char.statMethod === 'manual') {
    for (const k of ABILITY_KEYS) {
      if (char.baseStats[k] < 3 || char.baseStats[k] > 18) {
        errors.push(
          `Atributo base ${ABILITY_NAMES[k]} (${char.baseStats[k]}) fuera del rango posible de una tirada [3–18].`
        );
      }
    }
    warnings.push('Las tiradas manuales no se pueden comprobar: el Director debe confirmar que son reales.');
  }

  // 2. Compra de 27 puntos
  if (char.statMethod === 'pointBuy') {
    const pb = calculatePointBuySpent(char.baseStats);
    if (pb.validRange && pb.total > 27) {
      errors.push(`Compra de Puntos excedida: has gastado ${pb.total}/27 puntos oficiales.`);
    }
  }

  // 3. Arreglo Estándar exacto
  if (char.statMethod === 'standard') {
    if (!validateStandardArray(char.baseStats)) {
      errors.push('El Arreglo Estándar debe utilizar exactamente los valores [15, 14, 13, 12, 10, 8] una vez cada uno.');
    }
  }

  // 4. Raza, Subraza y Trasfondo oficiales del PHB 2014
  const sp = SPECIES_DATA.find((s) => s.id === char.speciesId);
  if (!sp) {
    errors.push(`La raza "${char.speciesId}" no pertenece al Manual del Jugador (2014).`);
  } else {
    if (sp.subraces && sp.subraces.length > 0 && char.subraceId) {
      const validSub = sp.subraces.some((sr) => sr.id === char.subraceId);
      if (!validSub) {
        errors.push(`La subraza seleccionada no corresponde a ${sp.name}.`);
      }
    }
    if (sp.id === 'semielfo') {
      const choices = (char.halfElfBonuses || []).filter(Boolean);
      const unique = new Set(choices);
      if (choices.length !== 2 || unique.size !== 2 || choices.includes('CAR')) {
        errors.push('El Semielfo debe elegir exactamente dos características distintas (distintas de CAR) para recibir +1.');
      }
    }
  }

  const bg = BACKGROUNDS_2014.find((b) => b.id === char.backgroundId);
  if (!bg) {
    errors.push(`El trasfondo "${char.backgroundId}" no forma parte de los 13 trasfondos oficiales del PHB 2014.`);
  }

  // 5. Niveles y límite de características
  const level1 = Number(char.primaryLevel ?? 1);
  const level2 = char.secondaryClassId ? Number(char.secondaryLevel ?? 0) : 0;
  const totalLevel = level1 + level2;
  if (!Number.isInteger(level1) || level1 < 1 || level1 > 20) {
    errors.push(`El nivel de la clase principal (${char.primaryLevel}) debe estar entre 1 y 20.`);
  }
  if (char.secondaryClassId && (!Number.isInteger(level2) || level2 < 1 || level2 > 19)) {
    errors.push(`El nivel de la segunda clase (${char.secondaryLevel}) debe estar entre 1 y 19.`);
  }
  if (totalLevel > 20) {
    errors.push(`El nivel total (${totalLevel}) supera el máximo oficial de 20.`);
  }

  // En D&D 2014 el límite general es 20; el Bárbaro de nivel 20 llega a 24 en FUE y CON (Campeón Primigenio).
  const barbarianLevel =
    (char.primaryClassId === 'barbaro' ? level1 : 0) + (char.secondaryClassId === 'barbaro' ? level2 : 0);
  for (const k of ABILITY_KEYS) {
    const cap = barbarianLevel >= 20 && (k === 'FUE' || k === 'CON') ? 24 : 20;
    if (finalStats[k] > cap) {
      errors.push(`La puntuación final de ${ABILITY_NAMES[k]} (${finalStats[k]}) supera el límite oficial de ${cap}.`);
    }
  }

  // 6. Requisitos de Multiclase >= 13
  if (char.secondaryClassId && Number(char.secondaryLevel) > 0) {
    const checkClassReq = (clsId) => {
      const cls = CLASSES_DATA.find((c) => c.id === clsId);
      if (!cls) return;
      if (cls.multiclassReq.type === 'AND') {
        for (const reqStat of cls.multiclassReq.stats) {
          if (finalStats[reqStat] < 13) {
            errors.push(
              `Multiclase inválida (${cls.name}): requiere ${ABILITY_NAMES[reqStat]} >= 13 (actual: ${finalStats[reqStat]}).`
            );
          }
        }
      } else if (cls.multiclassReq.type === 'OR') {
        const meetsAny = cls.multiclassReq.stats.some((st) => finalStats[st] >= 13);
        if (!meetsAny) {
          errors.push(`Multiclase inválida (${cls.name}): requiere ${cls.multiclassReq.stats.join(' o ')} >= 13.`);
        }
      }
    };
    checkClassReq(char.primaryClassId);
    checkClassReq(char.secondaryClassId);
  }

  // 7. Conjuros: deben pertenecer a la lista de las clases del personaje y no superar su espacio máximo
  const maxSpellLevel = getMaxSpellSlotLevel(
    char.primaryClassId,
    level1,
    char.secondaryClassId,
    level2
  );
  const classIds = [char.primaryClassId, level2 > 0 ? char.secondaryClassId : null].filter(Boolean);
  const classNames = classIds.map((id) => CLASSES_DATA.find((c) => c.id === id)?.name || id).join(' / ');

  (char.spells || []).forEach((spName) => {
    const sp = SPELLS_CATALOG.find((s) => s.name === spName);
    if (!sp) {
      warnings.push(`El conjuro "${spName}" no está en el catálogo y no se pudo verificar.`);
      return;
    }
    const onClassList = classIds.some((id) => sp.classes.includes(id));
    if (onClassList) {
      if (sp.level > maxSpellLevel) {
        errors.push(
          `El conjuro "${sp.name}" (Nivel ${sp.level}) supera tu espacio de conjuro máximo disponible (Nivel ${maxSpellLevel}).`
        );
      }
    } else {
      errors.push(
        `El conjuro "${sp.name}" no está en la lista de conjuros de tu clase (${classNames || 'sin clase lanzadora'}).`
      );
    }
  });

  return { isValid: errors.length === 0, errors, warnings, finalStats, maxSpellLevel };
}