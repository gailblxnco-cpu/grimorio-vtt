import {
  ABILITY_KEYS,
  ABILITY_NAMES,
  BACKGROUNDS_2024,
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

/** Determina el nivel máximo de espacio de conjuro disponible (PHB 2024: redondeo hacia arriba en 1/2 y 1/3). */
export function getMaxSpellSlotLevel(primaryClassId, primaryLevel, secondaryClassId, secondaryLevel) {
  const c1 = CLASSES_DATA.find((c) => c.id === primaryClassId);
  const c2 = CLASSES_DATA.find((c) => c.id === secondaryClassId);

  let effectiveCasterLevel = 0;
  let pactSlotLevel = 0;

  const addCasterContribution = (cls, lvl) => {
    if (!cls || lvl <= 0) return;
    if (cls.casterType === 'full') effectiveCasterLevel += lvl;
    else if (cls.casterType === 'half') effectiveCasterLevel += Math.ceil(lvl / 2);
    else if (cls.casterType === 'third') effectiveCasterLevel += Math.ceil(lvl / 3);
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

/** Calcula las puntuaciones finales aplicando los bonificadores de Trasfondo del PHB 2024. */
export function computeFinalStats(char) {
  const finalStats = { ...char.baseStats };

  if (char.bgBonusMode === '2-1') {
    if (char.bgPlus2 && finalStats[char.bgPlus2] !== undefined) finalStats[char.bgPlus2] += 2;
    if (char.bgPlus1A && finalStats[char.bgPlus1A] !== undefined) finalStats[char.bgPlus1A] += 1;
  } else if (char.bgBonusMode === '1-1-1') {
    [char.bgPlus1A, char.bgPlus1B, char.bgPlus1C].forEach((st) => {
      if (st && finalStats[st] !== undefined) finalStats[st] += 1;
    });
  }

  return finalStats;
}

/** Audita un personaje completo frente a las reglas oficiales del PHB 2024. */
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

  // 1b. Tiradas manuales
  if (char.statMethod === 'manual') {
    for (const k of ABILITY_KEYS) {
      if (char.baseStats[k] < 3 || char.baseStats[k] > 18) {
        errors.push(
          `Atributo base ${ABILITY_NAMES[k]} (${char.baseStats[k]}) fuera del rango posible de una tirada [3–18].`
        );
      }
    }
    warnings.push('Las tiradas manuales no se pueden comprobar: el DM debe confirmar que son reales.');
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

  // 4. Especie y Trasfondo oficiales del PHB 2024
  const sp = SPECIES_DATA.find((s) => s.id === char.speciesId);
  if (!sp) {
    errors.push(`La especie "${char.speciesId}" no pertenece al Manual del Jugador 2024.`);
  }

  const bg = BACKGROUNDS_2024.find((b) => b.id === char.backgroundId);
  if (!bg) {
    errors.push(`El trasfondo "${char.backgroundId}" no pertenece a los 16 trasfondos oficiales del PHB 2024.`);
  } else {
    const selectedStats =
      char.bgBonusMode === '2-1'
        ? [char.bgPlus2, char.bgPlus1A]
        : [char.bgPlus1A, char.bgPlus1B, char.bgPlus1C];

    if (char.bgBonusMode === '2-1' && char.bgPlus2 === char.bgPlus1A) {
      errors.push('En modo +2/+1 de Trasfondo 2024 debes elegir dos características distintas.');
    }
    if (char.bgBonusMode === '1-1-1' && new Set(selectedStats).size < 3) {
      errors.push('En modo +1/+1/+1 de Trasfondo 2024 debes elegir tres características distintas.');
    }

    for (const st of selectedStats) {
      if (st && !bg.allowedStats.includes(st)) {
        errors.push(
          `El trasfondo "${bg.name}" (PHB 2024) solo permite mejorar: ${bg.allowedStats.join(', ')}. Has asignado bono a ${st}.`
        );
      }
    }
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

  // Límite general 20; el Bárbaro de nivel 20 llega a 25 en FUE y CON (Campeón Primigenio, PHB 2024).
  const barbarianLevel =
    (char.primaryClassId === 'barbaro' ? level1 : 0) + (char.secondaryClassId === 'barbaro' ? level2 : 0);
  for (const k of ABILITY_KEYS) {
    const cap = barbarianLevel >= 20 && (k === 'FUE' || k === 'CON') ? 25 : 20;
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

  // 7. Conjuros: por clase o por Dote de Origen Iniciado en la magia (trucos y nivel 1)
  const maxSpellLevel = getMaxSpellSlotLevel(
    char.primaryClassId,
    level1,
    char.secondaryClassId,
    level2
  );
  const classIds = [char.primaryClassId, level2 > 0 ? char.secondaryClassId : null].filter(Boolean);
  const classNames = classIds.map((id) => CLASSES_DATA.find((c) => c.id === id)?.name || id).join(' / ');
  const originFeatClass = bg?.magicInitiate;

  (char.spells || []).forEach((spName) => {
    const sp = SPELLS_CATALOG.find((s) => s.name === spName);
    if (!sp) {
      warnings.push(`El conjuro "${spName}" no está en el catálogo y no se pudo verificar.`);
      return;
    }
    const onClassList = classIds.some((id) => sp.classes.includes(id));
    const viaOriginFeat = originFeatClass && sp.classes.includes(originFeatClass) && sp.level <= 1;

    if (onClassList) {
      if (sp.level > maxSpellLevel) {
        errors.push(
          `El conjuro "${sp.name}" (Nivel ${sp.level}) supera tu espacio de conjuro máximo disponible (Nivel ${maxSpellLevel}).`
        );
      }
    } else if (!viaOriginFeat) {
      errors.push(
        `El conjuro "${sp.name}" no está en la lista de tu clase (${classNames || 'sin clase lanzadora'}) ni en tu Dote de Origen.`
      );
    }
  });

  return { isValid: errors.length === 0, errors, warnings, finalStats, maxSpellLevel };
}