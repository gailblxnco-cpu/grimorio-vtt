import React from 'react';
import { GOVERNMENT_FORMS } from '../../data';

export default function WorldRulesSection({ matches }) {
  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#151922] border border-[#2a3142] rounded-xl p-5">
          <h3 className="font-serif text-lg font-bold text-[#d4af37] mb-3">
            Escalas de Cartografía (DMG Cap. 1)
          </h3>
          <ul className="space-y-2.5 text-xs">
            <li className="p-2.5 rounded bg-[#0d0f14] border border-[#2a3142]">
              <strong className="text-[#d4af37]">Escala Provincial:</strong> 1 hexágono = <strong>1 milla</strong>. Ideal para explorar regiones locales y viajes de un día.
            </li>
            <li className="p-2.5 rounded bg-[#0d0f14] border border-[#2a3142]">
              <strong className="text-[#d4af37]">Escala de Reino:</strong> 1 hexágono = <strong>6 millas</strong> (1 hex de reino equivale a 6 hex provinciales de extremo a extremo).
            </li>
            <li className="p-2.5 rounded bg-[#0d0f14] border border-[#2a3142]">
              <strong className="text-[#d4af37]">Escala Continental:</strong> 1 hexágono = <strong>60 millas</strong> (1 hex continental = 10 hex de reino).
            </li>
          </ul>
        </div>

        <div className="bg-[#151922] border border-[#2a3142] rounded-xl p-5">
          <h3 className="font-serif text-lg font-bold text-[#d4af37] mb-3">
            Asentamientos Oficiales (DMG Cap. 1)
          </h3>
          <ul className="space-y-2.5 text-xs">
            <li className="p-2.5 rounded bg-[#0d0f14] border border-[#2a3142]">
              <strong className="text-[#10b981]">Aldea (hasta 1,000 hab.):</strong> Economía agraria, defensa mediante milicia local o guardias esporádicos, sin ejército permanente.
            </li>
            <li className="p-2.5 rounded bg-[#0d0f14] border border-[#2a3142]">
              <strong className="text-[#d4af37]">Pueblo (hasta 6,000 hab.):</strong> Centro comercial regional, guardia profesional de tiempo completo y gremios locales.
            </li>
            <li className="p-2.5 rounded bg-[#0d0f14] border border-[#2a3142]">
              <strong className="text-blue-400">Ciudad (hasta 25,000 hab.):</strong> Metrópoli amurallada, múltiples distritos, ejército o guardia numerosa y templos mayores.
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-[#151922] border border-[#2a3142] rounded-xl p-5">
        <h3 className="font-serif text-lg font-bold text-[#d4af37] mb-3">
          Formas de Gobierno Oficiales (DMG Cap. 1)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {GOVERNMENT_FORMS.filter((g) => matches(g.name) || matches(g.desc)).map((gov) => (
            <div key={gov.name} className="p-3 rounded-lg bg-[#0d0f14] border border-[#2a3142]">
              <div className="font-bold text-xs text-[#d4af37]">{gov.name}</div>
              <p className="text-[11px] text-[#9ca3af] mt-1">{gov.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
