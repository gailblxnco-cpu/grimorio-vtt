/** Pide confirmación antes de una acción destructiva. Si no hay diálogo disponible, permite continuar. */
export function confirmAction(message) {
  try {
    return window.confirm(message);
  } catch {
    return true;
  }
}
