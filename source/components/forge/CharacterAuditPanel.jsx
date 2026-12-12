import React from 'react';
import { AlertTriangle, CheckCircle2, Save, XCircle } from 'lucide-react';

export default function CharacterAuditPanel({
  edition,
  validation,
  canSave,
  isEditingExisting,
  onSave
}) {
  return (
    <div className="space-y-4">
      <div
        className={`rounded-xl border p-5 transition-all ${
          validation.isValid
            ? 'bg-[#12221c]/60 border-[#10b981]/50'
            : 'bg-[#1e1518]/80 border-[#ef4444]'
        }`}
      >
        <div className="flex items-center gap-2.5 mb-3">
          {validation.isValid ? (
            <CheckCircle2 className="w-6 h-6 text-[#10b981] shrink-0" />
          ) : (
            <XCircle className="w-6 h-6 text-[#ef4444] shrink-0" />
          )}
          <div>
            <h3 className={`font-serif font-bold text-base ${validation.isValid ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>
              {validation.isValid ? 'Personaje 100% Legal (RAW)' : 'Infracción de Reglas Detectada'}
            </h3>
            <p className="text-[11px] text-[#9ca3af]">Auditoría en vivo • D&amp;D {edition}</p>
          </div>
        </div>

        {validation.isValid ? (
          <p className="text-xs text-[#6ee7b7] leading-relaxed">
            Todas las puntuaciones de característica, bonificadores de trasfondo, requisitos de multiclase y niveles de conjuro cumplen estrictamente con el Manual del Jugador oficial.
          </p>
        ) : (
          <ul className="space-y-2 text-xs text-[#fca5a5]">
            {validation.errors.map((err, idx) => (
              <li
                key={idx}
                className="p-2 rounded bg-[#0d0f14]/80 border border-[#ef4444]/40 flex items-start gap-2"
              >
                <AlertTriangle className="w-4 h-4 text-[#ef4444] shrink-0 mt-0.5" />
                <span>{err}</span>
              </li>
            ))}
          </ul>
        )}

        {validation.warnings && validation.warnings.length > 0 && (
          <ul className="mt-3 space-y-2 text-xs text-[#fcd34d]">
            {validation.warnings.map((w, idx) => (
              <li key={idx} className="p-2 rounded bg-[#0d0f14]/80 border border-[#f59e0b]/40 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                <span>{w}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 pt-4 border-t border-[#2a3142]">
          <button
            type="button"
            disabled={!canSave}
            onClick={onSave}
            className={`w-full py-2.5 px-4 rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-all ${
              canSave
                ? 'bg-[#d4af37] hover:bg-[#e5c158] text-[#0d0f14] shadow-lg cursor-pointer'
                : 'bg-[#2a3142] text-[#9ca3af] cursor-not-allowed opacity-60'
            }`}
          >
            <Save className="w-4 h-4" />
            {canSave
              ? isEditingExisting
                ? 'Actualizar Personaje'
                : 'Guardar Personaje'
              : 'Guardado Bloqueado (Modo Estricto)'}
          </button>
          {!canSave && (
            <p className="text-[11px] text-center text-[#ef4444] mt-2">
              Corrige las infracciones rojas o cambia a Modo Homebrew en la barra lateral.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
