import { XP_THRESHOLDS } from '../data';

/** Devuelve el multiplicador oficial DMG Cap. 3 según cantidad de monstruos y tamaño del grupo. */
export function getEncounterMultiplier(monsterCount, partySize) {
  const tiers = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5];
  let baseIdx = 1; // x1
  if (monsterCount === 1) baseIdx = 1;
  else if (monsterCount === 2) baseIdx = 2;
  else if (monsterCount >= 3 && monsterCount <= 6) baseIdx = 3;
  else if (monsterCount >= 7 && monsterCount <= 10) baseIdx = 4;
  else if (monsterCount >= 11 && monsterCount <= 14) baseIdx = 5;
  else if (monsterCount >= 15) baseIdx = 6;

  // Ajuste DMG Cap 3 por tamaño de grupo (<3 o >=6)
  if (partySize < 3) baseIdx = Math.min(tiers.length - 1, baseIdx + 1);
  else if (partySize >= 6) baseIdx = Math.max(0, baseIdx - 1);

  return tiers[baseIdx];
}

/** Calcula umbrales de PX, dificultad ajustada y alertas de letalidad para un encuentro. */
export function calculateEncounterStats(partyMembers, encounterMonsters) {
  const thresholds = { easy: 0, medium: 0, hard: 0, deadly: 0 };
  let totalLevel = 0;

  partyMembers.forEach((pm) => {
    const lvl = Math.min(20, Math.max(1, Number(pm.level || 1)));
    totalLevel += lvl;
    const t = XP_THRESHOLDS[lvl];
    thresholds.easy += t.easy;
    thresholds.medium += t.medium;
    thresholds.hard += t.hard;
    thresholds.deadly += t.deadly;
  });

  const avgPartyLevel = partyMembers.length > 0 ? totalLevel / partyMembers.length : 1;
  const totalMonsterCount = encounterMonsters.reduce((acc, m) => acc + Number(m.count || 0), 0);
  const rawXp = encounterMonsters.reduce((acc, m) => acc + Number(m.xp || 0) * Number(m.count || 0), 0);
  const multiplier = totalMonsterCount > 0 ? getEncounterMultiplier(totalMonsterCount, partyMembers.length) : 1;
  const adjustedXp = Math.round(rawXp * multiplier);

  let difficulty = 'Trivial';
  if (adjustedXp >= thresholds.deadly && thresholds.deadly > 0) difficulty = 'Mortal';
  else if (adjustedXp >= thresholds.hard && thresholds.hard > 0) difficulty = 'Difícil';
  else if (adjustedXp >= thresholds.medium && thresholds.medium > 0) difficulty = 'Medio';
  else if (adjustedXp >= thresholds.easy && thresholds.easy > 0) difficulty = 'Fácil';

  const alerts = [];
  if (adjustedXp > thresholds.deadly && thresholds.deadly > 0) {
    alerts.push(
      `El encuentro (${adjustedXp.toLocaleString()} PX ajustados) supera el umbral Mortal del grupo (${thresholds.deadly.toLocaleString()} PX).`
    );
  }
  const overCRMonsters = encounterMonsters.filter((m) => Number(m.count) > 0 && Number(m.cr) > avgPartyLevel);
  overCRMonsters.forEach((m) => {
    alerts.push(
      `Riesgo de muerte instantánea (DMG Cap. 3): "${m.name}" tiene VD (CR) ${m.crLabel || m.cr}, superior al nivel promedio del grupo (${avgPartyLevel.toFixed(1)}).`
    );
  });

  return { thresholds, avgPartyLevel, totalMonsterCount, rawXp, multiplier, adjustedXp, difficulty, alerts };
}
