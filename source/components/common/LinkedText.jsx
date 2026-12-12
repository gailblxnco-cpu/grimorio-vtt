import React from 'react';
import { Link2 } from 'lucide-react';

/** Renderiza texto con enlaces [[Nombre]] interactivos estilo Obsidian. */
export default function LinkedText({ text, entries, onLinkClick }) {
  if (!text) return null;

  const parts = text.split(/(\[\[[^\]]+\]\])/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[\[([^\]]+)\]\]$/);
    if (match) {
      const linkedName = match[1];
      const exists = entries.some((e) => e.name.toLowerCase() === linkedName.toLowerCase());
      return (
        <button
          key={i}
          type="button"
          onClick={() => onLinkClick(linkedName, exists)}
          className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded font-semibold underline decoration-dotted transition-colors ${
            exists
              ? 'bg-[#d4af37]/15 text-[#d4af37] hover:bg-[#d4af37]/30'
              : 'bg-[#ef4444]/15 text-[#fca5a5] hover:bg-[#ef4444]/30'
          }`}
          title={exists ? `Abrir entrada "${linkedName}"` : `Entrada inexistente: clic para crear "${linkedName}"`}
        >
          <Link2 className="w-3 h-3" />
          {linkedName}
        </button>
      );
    }
    return <span key={i}>{part}</span>;
  });
}
