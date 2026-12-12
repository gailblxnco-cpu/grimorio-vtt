import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import { EARTHSHAKE_CATEGORIES } from '../../data';
import { newId } from '../../lib/ids';

export default function TimelineSection({ calendar, onUpdateCalendar }) {
  const [newEvent, setNewEvent] = useState({
    year: '1493 CV',
    month: calendar.months[0],
    day: '15',
    title: '',
    category: EARTHSHAKE_CATEGORIES[0],
    desc: ''
  });

  const handleAddTimelineEvent = () => {
    if (!newEvent.title.trim()) return;
    const ev = { ...newEvent, id: newId('ev') };
    onUpdateCalendar({
      ...calendar,
      events: [...calendar.events, ev]
    });
    setNewEvent({ ...newEvent, title: '', desc: '' });
  };

  return (
    <section className="space-y-4 pt-4 border-t border-[#2a3142]">
      <div>
        <h2 className="font-serif text-2xl font-bold text-[#d4af37] flex items-center gap-2">
          <Calendar className="w-6 h-6" /> Línea de Tiempo y Eventos Terremoto (Estilo Harptos)
        </h2>
        <p className="text-xs text-[#9ca3af] mt-1">
          Registra hitos históricos usando las 10 categorías de "Eventos Terremoto" de la Guía del Dungeon Master.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Formulario de Nuevo Evento */}
        <div className="bg-[#151922] border border-[#2a3142] rounded-xl p-4 space-y-3">
          <h3 className="font-bold text-sm text-[#ece6d8]">Registrar Evento Histórico</h3>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[10px] text-[#9ca3af] mb-1">Año / Era</label>
              <input
                type="text"
                value={newEvent.year}
                onChange={(e) => setNewEvent({ ...newEvent, year: e.target.value })}
                className="w-full px-2 py-1.5 rounded bg-[#0d0f14] border border-[#2a3142] text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] text-[#9ca3af] mb-1">Día</label>
              <input
                type="text"
                value={newEvent.day}
                onChange={(e) => setNewEvent({ ...newEvent, day: e.target.value })}
                className="w-full px-2 py-1.5 rounded bg-[#0d0f14] border border-[#2a3142] text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] text-[#9ca3af] mb-1">Mes</label>
              <select
                value={newEvent.month}
                onChange={(e) => setNewEvent({ ...newEvent, month: e.target.value })}
                className="w-full px-2 py-1.5 rounded bg-[#0d0f14] border border-[#2a3142] text-xs"
              >
                {calendar.months.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] text-[#9ca3af] mb-1">
              Categoría Oficial DMG (Eventos Terremoto)
            </label>
            <select
              value={newEvent.category}
              onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
              className="w-full px-2.5 py-1.5 rounded bg-[#0d0f14] border border-[#2a3142] text-xs"
            >
              {EARTHSHAKE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] text-[#9ca3af] mb-1">Título del Suceso *</label>
            <input
              type="text"
              value={newEvent.title}
              onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
              placeholder="Ej. El Asedio de Oakhaven"
              className="w-full px-2.5 py-1.5 rounded bg-[#0d0f14] border border-[#2a3142] text-xs"
            />
          </div>

          <div>
            <label className="block text-[10px] text-[#9ca3af] mb-1">Descripción (soporta [[Enlaces]])</label>
            <textarea
              rows={2}
              value={newEvent.desc}
              onChange={(e) => setNewEvent({ ...newEvent, desc: e.target.value })}
              className="w-full px-2.5 py-1.5 rounded bg-[#0d0f14] border border-[#2a3142] text-xs"
            />
          </div>

          <button
            onClick={handleAddTimelineEvent}
            className="w-full py-2 rounded-lg bg-[#d4af37] hover:bg-[#e5c158] text-[#0d0f14] font-bold text-xs"
          >
            + Añadir a la Cronología
          </button>

          <div className="pt-2 border-t border-[#2a3142]">
            <span className="text-[10px] font-bold text-[#d4af37] uppercase">Festividades del Calendario:</span>
            <p className="text-[11px] text-[#9ca3af] mt-0.5">{calendar.holidays.join(' • ')}</p>
          </div>
        </div>

        {/* Cronología Visual */}
        <div className="lg:col-span-2 space-y-3">
          {calendar.events.map((ev) => (
            <div key={ev.id} className="relative pl-6 border-l-2 border-[#d4af37]/50 pb-2">
              <div className="w-3 h-3 rounded-full bg-[#d4af37] absolute -left-[7px] top-1.5" />
              <div className="bg-[#151922] border border-[#2a3142] rounded-xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-[#d4af37]">
                    {ev.year} • {ev.day} de {ev.month}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#1e2433] text-[#10b981]">
                    {ev.category}
                  </span>
                </div>
                <h4 className="font-bold text-sm text-[#ece6d8]">{ev.title}</h4>
                <p className="text-xs text-[#9ca3af] mt-1">{ev.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
