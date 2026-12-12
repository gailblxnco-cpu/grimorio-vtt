/** Identificadores únicos y códigos de invitación (con generador criptográfico del navegador). */

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sin 0/O/1/I para evitar confusiones

function randomBytes(n) {
  const bytes = new Uint8Array(n);
  if (globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < n; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  }
  return bytes;
}

/** `newId('char')` → `char-3f2a9c1e-...` (UUID v4 cuando el navegador lo soporta). */
export function newId(prefix = 'id') {
  if (globalThis.crypto?.randomUUID) return `${prefix}-${globalThis.crypto.randomUUID()}`;
  const hex = Array.from(randomBytes(16), (b) => b.toString(16).padStart(2, '0')).join('');
  return `${prefix}-${hex}`;
}

/** Código de invitación `GRM-XXXXXX` (6 caracteres, ~1.000 millones de combinaciones). */
export function generateInviteCode() {
  const bytes = randomBytes(6);
  const code = Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join('');
  return `GRM-${code}`;
}
