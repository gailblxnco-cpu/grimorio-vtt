import { describe, expect, it } from 'vitest';
import {
  MAX_IMPORT_BYTES,
  demoCampaignContent,
  emptyCampaignContent,
  normalizeCampaign,
  parseCampaignImport,
  parseStoredCampaigns,
  sanitizeCampaignContent
} from './campaignSchema';
import { parseImportedCampaign } from './exportCampaign';

const PNG = 'data:image/png;base64,iVBORw0KGgo=';

describe('contenido base', () => {
  it('la campaña de ejemplo trae entradas, mapa y calendario', () => {
    const d = demoCampaignContent();
    expect(d.worldEntries.length).toBeGreaterThan(0);
    expect(d.calendar.months.length).toBeGreaterThan(0);
    expect(Array.isArray(d.mapData.pins)).toBe(true);
  });

  it('la campaña vacía es completa (no rompe Mapa ni Cronología)', () => {
    const e = emptyCampaignContent();
    expect(e.worldEntries).toEqual([]);
    expect(e.characters).toEqual([]);
    expect(e.mapData.pins).toEqual([]);
    expect(e.calendar.months.length).toBeGreaterThan(0);
    expect(e.calendar.events).toEqual([]);
  });

  it('las copias del demo son independientes', () => {
    const a = demoCampaignContent();
    a.worldEntries.length = 0;
    expect(demoCampaignContent().worldEntries.length).toBeGreaterThan(0);
  });
});

describe('sanitizeCampaignContent', () => {
  it('convierte datos corruptos en listas vacías', () => {
    const { content } = sanitizeCampaignContent({ worldEntries: 5, characters: 'x', calendar: 7, mapData: null });
    expect(content.worldEntries).toEqual([]);
    expect(content.characters).toEqual([]);
    expect(content.calendar.months.length).toBeGreaterThan(0);
    expect(content.mapData.pins).toEqual([]);
  });

  it('descarta elementos que no son objetos y avisa', () => {
    const { content, dropped } = sanitizeCampaignContent({ worldEntries: [null, 3, { id: 'a', name: 'Valle' }], characters: [] });
    expect(content.worldEntries.length).toBe(1);
    expect(dropped).toBeGreaterThan(0);
  });

  it('descarta entradas con id repetido', () => {
    const { content, dropped } = sanitizeCampaignContent({
      worldEntries: [{ id: 'a', name: 'Uno' }, { id: 'a', name: 'Dos' }],
      characters: []
    });
    expect(content.worldEntries).toHaveLength(1);
    expect(dropped).toBeGreaterThan(0);
  });

  it('rechaza imágenes de mapa que no sean data URL de imagen', () => {
    const bad = sanitizeCampaignContent({ worldEntries: [], mapData: { customImage: 'https://tracker.example/x.png', pins: [] } });
    expect(bad.content.mapData.customImage).toBe('');
    const svg = sanitizeCampaignContent({ worldEntries: [], mapData: { customImage: 'data:image/svg+xml;base64,AAAA', pins: [] } });
    expect(svg.content.mapData.customImage).toBe('');
    const ok = sanitizeCampaignContent({ worldEntries: [], mapData: { customImage: PNG, pins: [] } });
    expect(ok.content.mapData.customImage).toBe(PNG);
  });

  it('completa los campos de un personaje incompleto', () => {
    const { content } = sanitizeCampaignContent({ characters: [{ id: 'c1', name: 'Kaelen' }], worldEntries: [] });
    const c = content.characters[0];
    expect(c.baseStats.FUE).toBeTypeOf('number');
    expect(Array.isArray(c.spells)).toBe(true);
  });
});

describe('parseStoredCampaigns', () => {
  it('devuelve null con texto vacío, JSON inválido o lista vacía', () => {
    expect(parseStoredCampaigns(null)).toBeNull();
    expect(parseStoredCampaigns('{no')).toBeNull();
    expect(parseStoredCampaigns('{}')).toBeNull();
    expect(parseStoredCampaigns('[]')).toBeNull();
  });

  it('normaliza campañas con datos corruptos sin lanzar errores', () => {
    const list = parseStoredCampaigns(JSON.stringify([{ id: 'x', title: 'T', worldEntries: 5, players: 'no' }]));
    expect(list).toHaveLength(1);
    expect(list[0].worldEntries).toEqual([]);
    expect(list[0].players).toEqual([]);
    expect(list[0].inviteCode).toMatch(/\S/);
    expect(list[0].calendar.months.length).toBeGreaterThan(0);
  });

  it('normalizeCampaign siempre produce id y código', () => {
    const c = normalizeCampaign({});
    expect(c.id).toBeTruthy();
    expect(c.inviteCode).toBeTruthy();
  });
});

describe('parseCampaignImport', () => {
  it('rechaza archivos vacíos, inválidos o demasiado grandes', () => {
    expect(parseCampaignImport('').valid).toBe(false);
    expect(parseCampaignImport('no es json').valid).toBe(false);
    expect(parseCampaignImport('"hola"').valid).toBe(false);
    expect(parseCampaignImport('{"foo":1}').valid).toBe(false);
    expect(parseCampaignImport('x'.repeat(MAX_IMPORT_BYTES + 1)).valid).toBe(false);
  });

  it('solo devuelve contenido: ignora id, código de invitación y jugadores', () => {
    const r = parseCampaignImport(JSON.stringify({
      campaign: { id: 'robado', inviteCode: 'HACK', players: ['x'], dmName: 'Otro', worldEntries: [{ id: 'a', name: 'Valle' }], characters: [] }
    }));
    expect(r.valid).toBe(true);
    expect(r.content.id).toBeUndefined();
    expect(r.content.inviteCode).toBeUndefined();
    expect(r.content.players).toBeUndefined();
    expect(r.content.dmName).toBeUndefined();
    expect(r.content.worldEntries).toHaveLength(1);
  });

  it('acepta la campaña sin envoltorio y lee la edición', () => {
    const r = parseCampaignImport(JSON.stringify({ edition: '2024', worldEntries: [], characters: [] }));
    expect(r.valid).toBe(true);
    expect(r.edition).toBe('2024');
  });

  it('el envoltorio de exportCampaign mantiene el mismo contrato', () => {
    const ok = parseImportedCampaign(JSON.stringify({ worldEntries: [], characters: [] }));
    expect(ok.valid).toBe(true);
    expect(ok.campaign).toBeTruthy();
    expect(parseImportedCampaign('nope').valid).toBe(false);
  });
});
