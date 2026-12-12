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

/** Determina el nivel máximo de espacio de conjuro disponible para un personaje (single o multiclase). */
export function getMaxSpellSlotLevel(primaryClassId, primaryLevel, secondaryClassId, secondaryLevel) {
  const c1 = CLASSES_DATA.find((c) => c.id === primaryClassId);
  const c2 = CLASSES_DATA.find((c) => c.id === secondaryClassId);

  let effectiveCasterLevel = 0;
  let pactSlotLevel = 0;

  if (c1) {
    if (c1.casterType === 'full') effectiveCasterLevel += primaryLevel;
    if (c1.casterType === 'half') effectiveCasterLevel += Math.ceil(primaryLevel / 2);
    if (c1.casterType === 'pact') pactSlotLevel = Math.max(pactSlotLevel, WARLOCK_SLOTS[primaryLevel]?.level || 0);
  }
  if (c2 && secondaryLevel > 0) {
    if (c2.casterType === 'full') effectiveCasterLevel += secondaryLevel;
    if (c2.casterType === 'half') effectiveCasterLevel += Math.ceil(secondaryLevel / 2);
    if (c2.casterType === 'pact') pactSlotLevel = Math.max(pactSlotLevel, WARLOCK_SLOTS[secondaryLevel]?.level || 0);
  }

  let standardMax = 0;
  if (effectiveCasterLevel > 0) {
    const slots = FULL_CASTER_SLOTS[Math.min(20, effectiveCasterLevel)] || [];
    standardMax = slots.length;
  }

  return Math.max(standardMax, pactSlotLevel);
}

/** Calcula las puntuaciones finales aplicando bonos de Trasfondo (2024) o Especie (2014). */
export function computeFinalStats(char, edition) {
  const finalStats = { ...char.baseStats };
  if (edition === '2024') {
    if (char.bgBonusMode === '2-1') {
      if (char.bgPlus2) finalStats[char.bgPlus2] += 2;
      if (char.bgPlus1A) finalStats[char.bgPlus1A] += 1;
    } else if (char.bgBonusMode === '1-1-1') {
      if (char.bgPlus1A) finalStats[char.bgPlus1A] += 1;
      if (char.bgPlus1B) finalStats[char.bgPlus1B] += 1;
      if (char.bgPlus1C) finalStats[char.bgPlus1C] += 1;
    }
  } else {
    // Edición 2014: bonos por Especie
    const sp = SPECIES_DATA.find((s) => s.id === char.speciesId);
    if (sp && sp.legacyBonus) {
      for (const [stat, bonus] of Object.entries(sp.legacyBonus)) {
        finalStats[stat] += bonus;
      }
    }
  }
  return finalStats;
}

/** Audita un personaje completo frente a las reglas oficiales del PHB 2024 / 2014. */
export function validateCharacterRules(char, edition) {
  const errors = [];
  const warnings = [];
  const finalStats = computeFinalStats(char, edition);

  if (!char.name || !char.name.trim()) {
    errors.push('El personaje debe tener un nombre válido.');
  }

  // 0. Valores enteros (evita NaN, decimales o campos vacíos)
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

  // 4. Bonos de Trasfondo en D&D 2024
  if (edition === '2024') {
    const bg = BACKGROUNDS_2024.find((b) => b.id === char.backgroundId);
    if (bg) {
      if (char.bgBonusMode === '2-1') {
        const chosen = [char.bgPlus2, char.bgPlus1A].filter(Boolean);
        if (char.bgPlus2 && char.bgPlus1A && char.bgPlus2 === char.bgPlus1A) {
          errors.push('En modo +2/+1 de Trasfondo 2024, debes elegir dos atributos distintos (no +3 al mismo).');
        }
        chosen.forEach((st) => {
          if (!bg.allowedStats.includes(st)) {
            errors.push(`El trasfondo ${bg.name} solo permite mejorar: ${bg.allowedStats.join(', ')} (se asignó ${st}).`);
          }
        });
      } else if (char.bgBonusMode === '1-1-1') {
        const chosen = [char.bgPlus1A, char.bgPlus1B, char.bgPlus1C].filter(Boolean);
        const unique = new Set(chosen);
        if (unique.size !== chosen.length) {
          errors.push('En modo +1/+1/+1 de Trasfondo 2024, los tres atributos deben ser distintos.');
        }
        chosen.forEach((st) => {
          if (!bg.allowedStats.includes(st)) {
            errors.push(`El trasfondo ${bg.name} solo permite mejorar: ${bg.allowedStats.join(', ')} (se asignó ${st}).`);
          }
        });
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

  // Límite de 20 en cualquier característica; el Bárbaro de nivel 20 llega a 25 en FUE y CON (Campeón Primigenio).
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

  // 7. Conjuros: deben pertenecer a la lista de tus clases (o a la de Iniciado en la Magia)
  //    y no superar el nivel máximo de espacio de conjuro disponible.
  const maxSpellLevel = getMaxSpellSlotLevel(
    char.primaryClassId,
    level1,
    char.secondaryClassId,
    level2
  );
  const classIds = [char.primaryClassId, level2 > 0 ? char.secondaryClassId : null].filter(Boolean);
  const classNames = classIds.map((id) => CLASSES_DATA.find((c) => c.id === id)?.name || id).join(' / ');
  const bgForSpells = BACKGROUNDS_2024.find((b) => b.id === char.backgroundId);
  const miClass = edition === '2024' ? bgForSpells?.magicInitiate : null;
  let miCantrips = 0;
  let miFirstLevel = 0;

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
    } else if (miClass && sp.classes.includes(miClass) && sp.level <= 1) {
      if (sp.level === 0) miCantrips += 1;
      else miFirstLevel += 1;
    } else {
      errors.push(
        `El conjuro "${sp.name}" no está en la lista de conjuros de tu clase (${classNames || 'sin clase lanzadora'}).`
      );
    }
  });

  if (miClass) {
    const miName = CLASSES_DATA.find((c) => c.id === miClass)?.name || miClass;
    if (miCantrips > 2) {
      errors.push(`Iniciado en la Magia (${miName}) permite solo 2 trucos de otra lista (elegiste ${miCantrips}).`);
    }
    if (miFirstLevel > 1) {
      errors.push(`Iniciado en la Magia (${miName}) permite solo 1 conjuro de nivel 1 de otra lista (elegiste ${miFirstLevel}).`);
    }
  }

  return { isValid: errors.length === 0, errors, warnings, finalStats, maxSpellLevel };
}
