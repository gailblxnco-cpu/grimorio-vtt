import { OUTER_PLANES } from '../data';

/** Valida una entrada del mundo según las directrices oficiales del DMG (Cap. 1 y Cap. 2). */
export function validateWorldEntryRules(entry) {
  const errors = [];
  if (!entry.name || !entry.name.trim()) {
    errors.push('La entrada del mundo requiere un nombre.');
  }

  if (entry.category === 'settlements') {
    const pop = Number(entry.population || 0);
    if (entry.settlementType === 'Aldea') {
      if (pop > 1000) {
        errors.push(
          `Según el Cap. 1 del DMG, una Aldea no puede superar los 1,000 habitantes (actual: ${pop.toLocaleString()}). Debe clasificarse como Pueblo o Ciudad.`
        );
      }
      if (entry.defense && entry.defense.toLowerCase().includes('ejército profesional')) {
        errors.push(
          'Infracción DMG Cap. 1: Una Aldea carece de recursos para sostener un ejército profesional permanente (solo milicia local o guardias esporádicos).'
        );
      }
    } else if (entry.settlementType === 'Pueblo') {
      if (pop > 6000) {
        errors.push(
          `Según el Cap. 1 del DMG, un Pueblo tiene hasta 6,000 habitantes (actual: ${pop.toLocaleString()}). Debe clasificarse como Ciudad.`
        );
      }
    } else if (entry.settlementType === 'Ciudad') {
      if (pop > 25000 && !entry.isMetropolisException) {
        errors.push(
          `Según el Cap. 1 del DMG, una Ciudad estándar alcanza hasta 25,000 habitantes (actual: ${pop.toLocaleString()}). Marca "Metrópolis Excepcional" o ajusta la población.`
        );
      }
    }
  }

  if (entry.category === 'deities') {
    const planeObj = OUTER_PLANES.find((p) => p.name === entry.plane);
    if (planeObj) {
      // Bloquear incoherencias planares graves (ej. deidad LB en Abismo CM o viceversa)
      if (
        entry.alignment === 'LB' &&
        ['El Abismo', 'Nueve Infiernos', 'Carceri', 'Gehena', 'Hades'].includes(entry.plane)
      ) {
        errors.push(
          `Incoherencia Planar Grave (DMG Cap. 2): Una deidad Legal Buena (LB) no puede ser gobernante nativa de ${entry.plane} (${planeObj.alignment}).`
        );
      }
      if (
        entry.alignment === 'CM' &&
        ['Monte Celestia', 'Elíseo', 'Bytopia', 'Arcadia'].includes(entry.plane)
      ) {
        errors.push(
          `Incoherencia Planar Grave (DMG Cap. 2): Una deidad Caótica Maligna (CM) no puede residir como poder nativo en ${entry.plane} (${planeObj.alignment}).`
        );
      }
      if (
        entry.alignment === 'LM' &&
        ['Monte Celestia', 'Arbórea', 'Elíseo'].includes(entry.plane)
      ) {
        errors.push(
          `Incoherencia Planar Grave (DMG Cap. 2): Una deidad Legal Maligna (LM) es incompatible con ${entry.plane} (${planeObj.alignment}).`
        );
      }
    }
    if (!entry.domains || entry.domains.length === 0) {
      errors.push('Toda deidad debe otorgar al menos 1 Dominio Divino oficial del DMG.');
    }
  }

  if (entry.category === 'factions') {
    const validThresholds = [1, 3, 10, 25, 50];
    if (!validThresholds.includes(Number(entry.renownTarget))) {
      errors.push('El umbral de Renombre principal debe corresponder a un hito oficial del DMG (1, 3, 10, 25 o 50).');
    }
  }

  return { isValid: errors.length === 0, errors };
}
