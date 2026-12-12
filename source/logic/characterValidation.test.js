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
const check = (overrides) => validateCharacterRules(make(overrides), '2024');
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
    const r = check({ statMethod: 'manual', baseStats: rolled(19), bgPlus2: '', bgPlus1A: '' });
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

describe('trasfondo 2024', () => {
  it('rechaza +2/+1 sobre el mismo atributo', () => {
    expect(has(check({ bgPlus2: 'FUE', bgPlus1A: 'FUE' }), 'distintos')).toBe(true);
  });

  it('rechaza atributos que el trasfondo no permite', () => {
    // Soldado permite FUE, DES, CON
    expect(has(check({ backgroundId: 'soldado', bgPlus2: 'INT', bgPlus1A: 'FUE' }), 'solo permite')).toBe(true);
  });

  it('aplica los bonos a las puntuaciones finales', () => {
    const f = computeFinalStats(make({ bgPlus2: 'FUE', bgPlus1A: 'CON' }), '2024');
    expect(f.FUE).toBe(17);
    expect(f.CON).toBe(14);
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
    // Pícaro requiere DES 13; Mago requiere INT 13 (INT 12 + 0 no basta)
    const r = check({ primaryClassId: 'picaro', secondaryClassId: 'mago', secondaryLevel: 1 });
    expect(has(r, 'Mago')).toBe(true);
  });
});

describe('tope de características', () => {
  it('rechaza más de 20 en cualquier característica', () => {
    const r = check({ statMethod: 'manual', baseStats: { FUE: 19, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 } });
    expect(has(r, 'límite oficial de 20')).toBe(true);
  });

  it('el límite no sube a 24 con nivel 20 (solo el Bárbaro llega a 25)', () => {
    const base = { statMethod: 'manual', baseStats: { FUE: 19, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 } };
    expect(has(check({ ...base, primaryClassId: 'guerrero', primaryLevel: 20 }), 'límite oficial de 20')).toBe(true);
    expect(has(check({ ...base, primaryClassId: 'barbaro', primaryLevel: 20 }), 'límite oficial')).toBe(false);
  });
});

describe('conjuros', () => {
  const wizard = { primaryClassId: 'mago', baseStats: { FUE: 8, DES: 14, CON: 14, INT: 15, SAB: 12, CAR: 8 }, bgPlus2: 'INT', bgPlus1A: 'CON', backgroundId: 'sabio' };

  it('acepta conjuros de la lista de la clase', () => {
    const r = check({ ...wizard, primaryLevel: 5, spells: ['Bola de Fuego', 'Proyectil Mágico'] });
    expect(r.errors).toEqual([]);
  });

  it('rechaza conjuros de otra clase', () => {
    const r = check({ ...wizard, primaryLevel: 17, spells: ['Sanar (Heal)'] });
    expect(has(r, 'no está en la lista')).toBe(true);
  });

  it('un guerrero no puede tomar trucos de brujo', () => {
    expect(has(check({ primaryClassId: 'guerrero', spells: ['Descarga Sobrenatural'] }), 'no está en la lista')).toBe(true);
  });

  it('rechaza conjuros por encima del nivel de espacios', () => {
    const r = check({ ...wizard, primaryLevel: 1, spells: ['Bola de Fuego'] });
    expect(has(r, 'espacio de conjuro máximo')).toBe(true);
  });

  it('Iniciado en la Magia (Sabio) permite hasta 2 trucos y 1 conjuro de nivel 1 de la lista de Mago', () => {
    const ok = check({
      primaryClassId: 'guerrero',
      backgroundId: 'sabio',
      bgPlus2: 'INT',
      bgPlus1A: 'CON',
      spells: ['Descarga de Fuego', 'Prestidigitación', 'Proyectil Mágico']
    });
    expect(ok.errors).toEqual([]);

    const tooMany = check({
      primaryClassId: 'guerrero',
      backgroundId: 'sabio',
      bgPlus2: 'INT',
      bgPlus1A: 'CON',
      spells: ['Descarga de Fuego', 'Prestidigitación', 'Proyectil Mágico', 'Escudo (Shield)']
    });
    expect(has(tooMany, 'solo 1 conjuro de nivel 1')).toBe(true);
  });

  it('Iniciado en la Magia no da conjuros de nivel 2 o más', () => {
    const r = check({ primaryClassId: 'guerrero', backgroundId: 'sabio', bgPlus2: 'INT', bgPlus1A: 'CON', spells: ['Paso Brumoso'] });
    expect(has(r, 'no está en la lista')).toBe(true);
  });

  it('calcula el nivel máximo de espacio para multiclase y brujo', () => {
    expect(getMaxSpellSlotLevel('mago', 5, '', 0)).toBe(3);
    expect(getMaxSpellSlotLevel('brujo', 5, '', 0)).toBe(3);
    expect(getMaxSpellSlotLevel('guerrero', 5, '', 0)).toBe(0);
    expect(getMaxSpellSlotLevel('paladin', 5, 'clerigo', 3)).toBe(3);
  });
});
