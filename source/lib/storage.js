/** Acceso a localStorage que nunca lanza (modo privado, cuota llena o almacenamiento bloqueado). */
export const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  /** Devuelve true si se pudo guardar. */
  set(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      /* sin almacenamiento disponible */
    }
  }
};
