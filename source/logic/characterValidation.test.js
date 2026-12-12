import { describe, expect, it } from 'vitest';
import { EMPTY_CHARACTER } from '../data';
import {
  calculatePointBuySpent,
  computeFinalStats,
  getAbilityModifier,
  getMaxSpellSlotLevel,
  validateCharacterRules
} from './characterValidation';

const make = (overrides = {}) => ({ ...EMPTY_CHARACTER, name: 'Prueba', ...overrides });
const check = (overrides) => validateCharacterRules(make(overrides));
const has = (result, text) => result.errors.some((e) => e.includes(text));

describe('base', () => {
  it('el personaje por defecto es válido', () => {
    const r = check({});
    expect(r.errors).toEqual([]);
    expect(r.isValid).toBe(true);
  });

  it('exige nombre', () => {
    expect(has(check({ name: '  ' }), 'nombre')).toBe(true);
  });

  it('calcula modificadores', () => {
    expect(getAbilityModifier(8)).toBe(-1);
    expect(getAbilityModifier(10)).toBe(0);
    expect(getAbilityModifier(15)).toBe(2);
  });
});

describe('compra de puntos y arreglo estándar', () => {
  it('15,14,13,12,10,8 cuesta exactamente 27', () => {
    expect(calculatePointBuySpent({ FUE: 15, DES: 14, CON: 13, INT: 12, SAB: 10, CAR: 8 }).total).toBe(27);
  });

  it('rechaza pasar de 27 puntos', () => {
    const r = check({ baseStats: { FUE: 15, DES: 15, CON: 15, INT: 10, SAB: 8, CAR: 8 } });
    expect(has(r, '27')).toBe(true);
  });

  it('rechaza valores fuera de 8-15', () => {
    expect(has(check({ baseStats: { FUE: 16, DES: 8, CON: 8, INT: 8, SAB: 8, CAR: 8 } }), 'fuera de rango')).toBe(true);
  });

  it('el arreglo estándar debe usar cada valor una vez', () => {
    const r = check({ statMethod: 'standard', baseStats: { FUE: 15, DES: 15, CON: 13, INT: 12, SAB: 10, CAR: 8 } });
    expect(has(r, 'Arreglo Estándar')).toBe(true);
  });

  it('rechaza valores no enteros', () => {
    expect(has(check({ baseStats: { FUE: 12.5, DES: 8, CON: 8, INT: 8, SAB: 8, CAR: 8 } }), 'entero')).toBe(true);
  });
});

describe('método manual (tiradas)', () => {
  const rolled = (v) => ({ FUE: v, DES: v, CON: v, INT: v, SAB: v, CAR: v });

  it('rechaza valores imposibles de una tirada 4d6', () => {
    const r = check({ statMethod: 'manual', baseStats: rolled(19) });
    expect(r.isValid).toBe(false);
    expect(has(r, '[3–18]')).toBe(true);
    expect(has(check({ statMethod: 'manual', baseStats: rolled(2) }), '[3–18]')).toBe(true);
  });

  it('acepta 3-18 pero avisa que no es verificable', () => {
    const r = check({ statMethod: 'manual', baseStats: rolled(14) });
    expect(r.isValid).toBe(true);
    expect(r.warnings.length).toBeGreaterThan(0);
  });
});

describe('razas y subrazas PHB 2014', () => {
  it('aplica bonos de raza y subraza (Elfo de los bosques: +2 DES, +1 SAB)', () => {
    const f = computeFinalStats(make({ speciesId: 'elfo', subraceId: 'elfo-bosques' }));
    expect(f.DES).toBe(16);
    expect(f.SAB).toBe(11);
    expect(f.INT).toBe(12);
  });

  it('aplica bonos de Semielfo (+2 CAR y +1 a dos características distintas)', () => {
    const f = computeFinalStats(make({ speciesId: 'semielfo', halfElfBonuses: ['DES', 'CON'] }));
    expect(f.CAR).toBe(10);
    expect(f.DES).toBe(15);
    expect(f.CON).toBe(14);
  });

  it('rechaza bonos inválidos en Semielfo', () => {
    expect(has(check({ speciesId: 'semielfo', halfElfBonuses: ['CAR', 'DES'] }), 'Semielfo')).toBe(true);
    expect(has(check({ speciesId: 'semielfo', halfElfBonuses: ['DES', 'DES'] }), 'Semielfo')).toBe(true);
  });
});

describe('niveles', () => {
  it('rechaza nivel total mayor a 20', () => {
    const r = check({ primaryLevel: 20, secondaryClassId: 'picaro', secondaryLevel: 19 });
    expect(has(r, 'nivel total (39)')).toBe(true);
  });

  it('acepta 15 + 5 = 20', () => {
    const r = check({
      primaryLevel: 15,
      secondaryClassId: 'picaro',
      secondaryLevel: 5,
      baseStats: { FUE: 15, DES: 14, CON: 13, INT: 12, SAB: 10, CAR: 8 }
    });
    expect(has(r, 'nivel total')).toBe(false);
  });

  it('rechaza niveles fuera de 1-20', () => {
    expect(has(check({ primaryLevel: 0 }), 'entre 1 y 20')).toBe(true);
    expect(has(check({ primaryLevel: 21 }), 'entre 1 y 20')).toBe(true);
  });
});

describe('multiclase', () => {
  it('exige 13 en la característica de ambas clases', () => {
    const r = check({ primaryClassId: 'picaro', secondaryClassId: 'mago', secondaryLevel: 1 });
    expect(has(r, 'Mago')).toBe(true);
  });
});

describe('tope de características (PHB 2014)', () => {
  it('rechaza más de 20 en cualquier característica para clases generales', () => {
    const r = check({ statMethod: 'manual', speciesId: 'semiorco', baseStats: { FUE: 19, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 } });
    expect(has(r, 'límite oficial de 20')).toBe(true);
  });

  it('el Bárbaro de nivel 20 tiene tope de 24 en FUE y CON (y rechaza 25)', () => {
    const base = { statMethod: 'manual', speciesId: 'humano', primaryClassId: 'barbaro', primaryLevel: 20 };
    expect(has(check({ ...base, baseStats: { FUE: 18, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 } }), 'límite oficial')).toBe(false);
    expect(has(check({ ...base, baseStats: { FUE: 24, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 } }), 'límite oficial de 24')).toBe(true);
  });
});

describe('conjuros y multiclase lanzadora 2014', () => {
  const wizard = {
    primaryClassId: 'mago',
    speciesId: 'elfo',
    subraceId: 'alto-elfo',
    baseStats: { FUE: 8, DES: 14, CON: 14, INT: 15, SAB: 12, CAR: 8 },
    backgroundId: 'sabio'
  };

  it('acepta conjuros de la lista de la clase', () => {
    const r = check({ ...wizard, primaryLevel: 5, spells: ['Bola de fuego', 'Proyectil mágico'] });
    expect(r.errors).toEqual([]);
  });

  it('rechaza conjuros de otra clase', () => {
    const r = check({ ...wizard, primaryLevel: 17, spells: ['Sanar'] });
    expect(has(r, 'no está en la lista')).toBe(true);
  });

  it('un guerrero no puede tomar trucos de brujo', () => {
    expect(has(check({ primaryClassId: 'guerrero', spells: ['Estallido arcano'] }), 'no está en la lista')).toBe(true);
  });

  it('rechaza conjuros por encima del nivel de espacios', () => {
    const r = check({ ...wizard, primaryLevel: 1, spells: ['Bola de fuego'] });
    expect(has(r, 'espacio de conjuro máximo')).toBe(true);
  });

  it('redondea hacia abajo el nivel de lanzador en multiclase (Paladín 5 + Clérigo 3 = nivel lanzador 5 -> espacios nv. 3)', () => {
    expect(getMaxSpellSlotLevel('mago', 5, '', 0)).toBe(3);
    expect(getMaxSpellSlotLevel('brujo', 5, '', 0)).toBe(3);
    expect(getMaxSpellSlotLevel('guerrero', 5, '', 0)).toBe(0);
    expect(getMaxSpellSlotLevel('paladin', 1, '', 0)).toBe(0);
    expect(getMaxSpellSlotLevel('paladin', 5, 'clerigo', 3)).toBe(3);
  });
});