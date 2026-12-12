import { EMPTY_CHARACTER, INITIAL_CAMPAIGN_DATA } from '../data';
import { generateInviteCode, newId } from '../lib/ids';

export const MAX_IMPORT_BYTES = 5 * 1024 * 1024;
export const MAP_SCALES = ['provincial', 'kingdom', 'continental'];
const ABILITIES = ['FUE', 'DES', 'CON', 'INT', 'SAB', 'CAR'];
const IMAGE_DATA_URL = /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/;
const HEX_COLOR = /^#[0-9a-fA-F]{3,8}$/;

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const str = (v, fallback = '') => (typeof v === 'string' ? v : fallback);
const strList = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
const num = (v, fallback) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/** Contenido vacío pero completo: todas las pestañas pueden abrirse sin fallar. */
export function emptyCampaignContent() {
  const cal = INITIAL_CAMPAIGN_DATA.calendar;
  return {
    worldName: '',
    characters: [],
    worldEntries: [],
    mapData: { scale: 'kingdom', customImage: '', pins: [] },
    calendar: { months: [...cal.months], holidays: [...cal.holidays], events: [] }
  };
}

/** Copia independiente de la campaña de ejemplo. */
export function demoCampaignContent() {
  return structuredClone(INITIAL_CAMPAIGN_DATA);
}

function sanitizeCharacter(raw) {
  const base = EMPTY_CHARACTER;
  const baseStats = {};
  const overrides = {};
  const misc = {};
  for (const k of ABILITIES) {
    baseStats[k] = num(raw.baseStats?.[k], base.baseStats[k]);
    overrides[k] = raw.statOverrides?.[k] ?? base.statOverrides[k];
    misc[k] = num(raw.statMiscBonuses?.[k], base.statMiscBonuses[k]);
  }
  const currency = {};
  for (const k of Object.keys(base.currency)) currency[k] = clamp(num(raw.currency?.[k], 0), 0, 1e9);

  return {
    ...base,
    ...raw,
    id: raw.id,
    name: str(raw.name),
    baseStats,
    statOverrides: overrides,
    statMiscBonuses: misc,
    currency,
    spells: strList(raw.spells),
    customSkills: Array.isArray(raw.customSkills) ? raw.customSkills : [],
    inventory: Array.isArray(raw.inventory)
      ? raw.inventory.filter((i) => isObj(i) && typeof i.id === 'string')
      : base.inventory
  };
}

function sanitizeWorldEntry(raw) {
  return {
    ...raw,
    id: raw.id,
    name: str(raw.name).trim(),
    category: str(raw.category, 'npcs'),
    summary: str(raw.summary),
    domains: strList(raw.domains)
  };
}

function sanitizeMapData(raw) {
  const src = isObj(raw) ? raw : {};
  const customImage = typeof src.customImage === 'string' && IMAGE_DATA_URL.test(src.customImage) ? src.customImage : '';
  const seen = new Set();
  const pins = (Array.isArray(src.pins) ? src.pins : [])
    .filter((p) => isObj(p) && typeof p.id === 'string' && !seen.has(p.id) && seen.add(p.id))
    .map((p) => ({
      id: p.id,
      x: clamp(num(p.x, 50), 0, 100),
      y: clamp(num(p.y, 50), 0, 100),
      entryId: str(p.entryId),
      label: str(p.label),
      color: typeof p.color === 'string' && HEX_COLOR.test(p.color) ? p.color : '#d4af37'
    }));
  return { scale: MAP_SCALES.includes(src.scale) ? src.scale : 'kingdom', customImage, pins };
}

function sanitizeCalendar(raw) {
  const fallback = emptyCampaignContent().calendar;
  const src = isObj(raw) ? raw : {};
  const months = strList(src.months);
  const seen = new Set();
  const events = (Array.isArray(src.events) ? src.events : [])
    .filter((e) => isObj(e) && typeof e.id === 'string' && !seen.has(e.id) && seen.add(e.id))
    .map((e) => ({
      ...e,
      id: e.id,
      year: str(e.year),
      month: str(e.month),
      day: str(e.day),
      title: str(e.title),
      category: str(e.category),
      desc: str(e.desc)
    }));
  return {
    months: months.length > 0 ? months : fallback.months,
    holidays: Array.isArray(src.holidays) ? strList(src.holidays) : fallback.holidays,
    events
  };
}

function uniqueById(list, isValid, map) {
  const seen = new Set();
  const out = [];
  let dropped = 0;
  for (const item of Array.isArray(list) ? list : []) {
    if (isObj(item) && typeof item.id === 'string' && item.id && isValid(item) && !seen.has(item.id)) {
      seen.add(item.id);
      out.push(map(item));
    } else {
      dropped += 1;
    }
  }
  return { out, dropped };
}

/**
 * Convierte datos de origen desconocido (localStorage, JSON importado) en contenido de
 * campaña seguro: arrays donde hay arrays, textos donde hay textos, sin ids repetidos.
 * Devuelve { content, dropped } con el número de elementos descartados.
 */
export function sanitizeCampaignContent(raw) {
  const src = isObj(raw) ? raw : {};
  const chars = uniqueById(src.characters, () => true, sanitizeCharacter);
  const entries = uniqueById(src.worldEntries, (e) => typeof e.name === 'string' && e.name.trim() !== '', sanitizeWorldEntry);
  return {
    content: {
      worldName: str(src.worldName),
      characters: chars.out,
      worldEntries: entries.out,
      mapData: sanitizeMapData(src.mapData),
      calendar: sanitizeCalendar(src.calendar)
    },
    dropped: chars.dropped + entries.dropped
  };
}

/** Campaña completa (metadatos + contenido) lista para usarse en el estado. */
export function normalizeCampaign(raw, index = 0) {
  const src = isObj(raw) ? raw : {};
  const { content } = sanitizeCampaignContent(src);
  const title = str(src.title).trim() || str(src.name).trim() || content.worldName || 'Nueva Campaña';
  return {
    ...content,
    id: typeof src.id === 'string' && src.id ? src.id : newId(`camp${index ? `-${index}` : ''}`),
    title: title.slice(0, 120),
    description: str(src.description).slice(0, 500),
    startedAt: str(src.startedAt) || new Date().toLocaleDateString('es-MX'),
    inviteCode: str(src.inviteCode).trim() || generateInviteCode(),
    isActive: typeof src.isActive === 'boolean' ? src.isActive : true,
    dmName: str(src.dmName).trim().slice(0, 60) || 'Dungeon Master',
    players: strList(src.players)
      .map((p) => p.trim().slice(0, 60))
      .filter(Boolean)
  };
}

/** Lee la lista guardada. Devuelve null si el texto no es una lista válida de campañas. */
export function parseStoredCampaigns(jsonText) {
  if (!jsonText) return null;
  try {
    const parsed = JSON.parse(jsonText);
    if (!Array.isArray(parsed)) return null;
    const campaigns = parsed.filter(isObj).map((c, i) => normalizeCampaign(c, i));
    return campaigns.length > 0 ? campaigns : null;
  } catch {
    return null;
  }
}

/**
 * Valida un JSON importado. Acepta { campaign: {...} } o la campaña directamente.
 * Solo devuelve contenido (mundo, personajes, mapa, calendario): nunca id, código ni jugadores.
 */
export function parseCampaignImport(jsonText) {
  if (typeof jsonText !== 'string' || jsonText.length === 0) {
    return { valid: false, error: 'El archivo está vacío.' };
  }
  if (jsonText.length > MAX_IMPORT_BYTES) {
    return { valid: false, error: 'El archivo supera el máximo de 5 MB.' };
  }
  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { valid: false, error: 'El archivo no es un JSON válido.' };
  }
  const source = isObj(parsed) && isObj(parsed.campaign) ? parsed.campaign : parsed;
  if (!isObj(source) || (!Array.isArray(source.worldEntries) && !Array.isArray(source.characters))) {
    return { valid: false, error: 'No parece una campaña de Grimorio (faltan worldEntries o characters).' };
  }
  const { content, dropped } = sanitizeCampaignContent(source);
  return {
    valid: true,
    content,
    dropped,
    edition: isObj(parsed) && typeof parsed.edition === 'string' ? parsed.edition : null
  };
}
