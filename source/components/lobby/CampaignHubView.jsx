import React, { useState } from 'react';
import {
  BookOpen, Compass, Copy, KeyRound, LogOut, Plus, Shield, Sparkles, User, Users
} from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';
import { TAB_ROUTES } from '../../config/navigation';
import { confirmAction } from '../../lib/confirm';

export default function CampaignHubView() {
  const {
    currentUser, loginUser, logoutUser, campaigns, enterCampaign,
    createCampaign, joinCampaignByCode, toggleCampaignActive, deleteCampaignById, notify
  } = useCampaign();

  const [loginName, setLoginName] = useState('');
  const [loginRole, setLoginRole] = useState('player');
  const [showCreateBox, setShowCreateBox] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [inviteInput, setInviteInput] = useState('');

  if (!currentUser) {
    const handleLoginSubmit = (e) => {
      e.preventDefault();
      if (!loginName.trim()) return;
      loginUser({ name: loginName, role: loginRole });
    };

    return (
      <div className="min-h-screen bg-[#121316] text-[#f5f2eb] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#1b1d22] border-2 border-[#323640] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-[#e40712]/15 border border-[#e40712]/50 text-[#e40712] flex items-center justify-center mx-auto">
              <BookOpen className="w-6 h-6" aria-hidden="true" />
            </div>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-[#f5f2eb]">
              GRIMORIO <span className="text-[#e40712]">VTT</span>
            </h1>
            <p className="text-xs text-[#a8aeb8]">
              D&amp;D 2024 • Inicia sesión para elegir tu mesa de juego o dirigir una campaña
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label htmlFor="login-username" className="block text-xs font-bold uppercase tracking-wider text-[#a8aeb8] mb-1.5">
                Nombre de Jugador o Dungeon Master *
              </label>
              <input
                id="login-username"
                type="text"
                required
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                placeholder="Ej. Gail_Blanco"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#121316] border border-[#323640] text-sm text-[#f5f2eb] focus:outline-none focus:border-[#d4af37]"
              />
            </div>

            <fieldset className="space-y-1.5">
              <legend className="block text-xs font-bold uppercase tracking-wider text-[#a8aeb8] mb-1.5">
                Rol Principal en la Sesión
              </legend>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  aria-pressed={loginRole === 'player'}
                  onClick={() => setLoginRole('player')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    loginRole === 'player'
                      ? 'bg-[#e40712]/15 border-[#e40712] text-[#f5f2eb]'
                      : 'bg-[#121316] border-[#323640] text-[#a8aeb8]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold text-xs">
                    <User className="w-4 h-4 text-[#e40712]" aria-hidden="true" /> Jugador
                  </div>
                  <p className="text-xs text-[#a8aeb8] mt-1">
                    Únete con código, crea héroes y explora la Wiki.
                  </p>
                </button>

                <button
                  type="button"
                  aria-pressed={loginRole === 'dm'}
                  onClick={() => setLoginRole('dm')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    loginRole === 'dm'
                      ? 'bg-[#e40712]/15 border-[#e40712] text-[#f5f2eb]'
                      : 'bg-[#121316] border-[#323640] text-[#a8aeb8]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold text-xs">
                    <Shield className="w-4 h-4 text-[#d4af37]" aria-hidden="true" /> Dungeon Master
                  </div>
                  <p className="text-xs text-[#a8aeb8] mt-1">
                    Crea campañas, PNJs, mapas y encuentros.
                  </p>
                </button>
              </div>
            </fieldset>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#e40712] hover:bg-[#c2050f] text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-colors"
            >
              Entrar a Mis Campañas
            </button>
          </form>
        </div>
      </div>
    );
  }

  const isDM = currentUser.role === 'dm';
  const activeCampaigns = campaigns.filter((c) => c.isActive);
  const archivedCampaigns = isDM ? campaigns.filter((c) => !c.isActive) : [];

  const handleCreateCustom = (e) => {
    e.preventDefault();
    if (!isDM || !newTitle.trim()) return;
    createCampaign({ title: newTitle, description: newDesc, premade: false });
    setNewTitle('');
    setNewDesc('');
    setShowCreateBox(false);
  };

  const handleCreatePremade = () => {
    if (!isDM) return;
    createCampaign({
      title: `Crónicas de Valoria #${campaigns.length + 1}`,
      description: 'Campaña lista para jugar con asentamientos, facciones y mapa hexagonal.',
      premade: true
    });
  };

  const handleJoinCode = (e) => {
    e.preventDefault();
    if (!inviteInput.trim()) return;
    const ok = joinCampaignByCode(inviteInput);
    if (ok) setInviteInput('');
  };

  const renderCampaignCard = (camp) => {
    const roleLabel = isDM ? 'ROL: DUNGEON MASTER' : 'ROL: JUGADOR';
    return (
      <div
        key={camp.id}
        className="bg-[#1b1d22] border-2 border-[#323640] hover:border-[#d4af37]/70 rounded-2xl p-5 flex flex-col justify-between text-center shadow-lg transition-all space-y-4"
      >
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#a8aeb8]">
            <span className="px-2 py-0.5 rounded bg-[#121316] border border-[#323640] font-mono text-[#d4af37]">
              {camp.inviteCode}
            </span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(camp.inviteCode);
                notify(`Código ${camp.inviteCode} copiado`);
              }}
              className="hover:text-[#d4af37] flex items-center gap-1 font-semibold"
              aria-label={`Copiar código de invitación ${camp.inviteCode}`}
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" /> Invitar
            </button>
          </div>

          <h3 className="font-serif text-xl font-bold text-[#f5f2eb] pt-1">{camp.title}</h3>
          <p className="text-xs text-[#a8aeb8]">
            DM: {camp.dmName} • Iniciada el {camp.startedAt}
          </p>
        </div>

        <div className="py-2 border-y border-[#323640] space-y-1">
          <div className="text-2xl font-extrabold text-[#f5f2eb]">{camp.players.length}</div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-[#a8aeb8] flex items-center justify-center gap-1">
            <Users className="w-3.5 h-3.5" aria-hidden="true" /> Jugadores
          </div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#d4af37] pt-1">
            {roleLabel}
          </div>
        </div>

        <div className="space-y-2.5 pt-1">
          <div className="flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-wider">
            <button
              type="button"
              onClick={() => enterCampaign(camp.id, TAB_ROUTES.WORLD, currentUser.role)}
              className="text-[#d4af37] hover:underline"
            >
              Ver Campaña
            </button>
            <button
              type="button"
              onClick={() => enterCampaign(camp.id, TAB_ROUTES.CHARACTERS, currentUser.role)}
              className="text-[#10b981] hover:underline"
            >
              Abrir VTT
            </button>
          </div>

          {isDM && (
            <div className="flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-wider">
              <button
                type="button"
                onClick={() => toggleCampaignActive(camp.id)}
                className="text-[#a8aeb8] hover:text-[#f5f2eb]"
              >
                {camp.isActive ? 'Desactivar' : 'Reactivar'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirmAction(`¿Eliminar la campaña "${camp.title}" y todo su contenido? No se puede deshacer.`)) {
                    deleteCampaignById(camp.id);
                  }
                }}
                className="text-[#fca5a5] hover:underline"
              >
                Eliminar
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#121316] text-[#f5f2eb] flex flex-col">
      <header className="bg-[#1b1d22] border-b-2 border-[#e40712] px-4 md:px-8 h-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-[#e40712]/15 border border-[#e40712]/50 flex items-center justify-center text-[#e40712]">
            <BookOpen className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <span className="font-serif font-bold text-lg tracking-tight block leading-none">
              GRIMORIO <span className="text-[#e40712]">VTT</span>
            </span>
            <span className="text-[11px] text-[#a8aeb8] uppercase tracking-widest">
              D&amp;D 2024 • SRD 5.2
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#24272e] border border-[#323640] text-xs">
            <span className="w-6 h-6 rounded-full bg-[#e40712] text-white font-bold flex items-center justify-center text-xs">
              {currentUser.name.slice(0, 1).toUpperCase()}
            </span>
            <span className="font-semibold text-[#f5f2eb] hidden sm:inline">Hola, {currentUser.name}</span>
            <span className="text-[11px] uppercase px-2 py-0.5 rounded-full bg-[#121316] text-[#d4af37] font-bold">
              {isDM ? 'DM' : 'Jugador'}
            </span>
          </div>
          <button
            type="button"
            onClick={logoutUser}
            className="px-3 py-1.5 rounded-full bg-[#24272e] hover:bg-[#323640] border border-[#323640] text-xs text-[#a8aeb8] hover:text-[#f5f2eb] flex items-center gap-1.5"
            aria-label="Cambiar usuario o cerrar sesión"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" /> Salir
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:p-8 space-y-8">
        <div className="border-b-2 border-[#e40712] pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
              Grimorio &gt; Mis Campañas
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#f5f2eb] mt-1">
              Mis Campañas
            </h1>
          </div>

          <form onSubmit={handleJoinCode} className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:flex-initial">
              <label htmlFor="invite-code-input" className="sr-only">
                Código de invitación de campaña
              </label>
              <KeyRound className="w-3.5 h-3.5 text-[#a8aeb8] absolute left-3 top-2.5" aria-hidden="true" />
              <input
                id="invite-code-input"
                type="text"
                value={inviteInput}
                onChange={(e) => setInviteInput(e.target.value)}
                placeholder="Código (ej. GRM-XXXXXX)"
                className="w-full sm:w-52 pl-8 pr-3 py-1.5 rounded-full bg-[#1b1d22] border border-[#323640] text-xs text-[#f5f2eb] focus:outline-none focus:border-[#d4af37]"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-full bg-[#e40712] hover:bg-[#c2050f] text-white font-bold text-xs uppercase shadow"
            >
              Unirse a Campaña
            </button>
          </form>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#f5f2eb]">
              Campañas Disponibles ({activeCampaigns.length})
            </h2>
            <p className="text-xs text-[#a8aeb8]">
              {isDM
                ? 'Crea una nueva aventura o elige una campaña existente para dirigir la sesión.'
                : 'Ingresa el código que te compartió tu Dungeon Master o entra a una de tus mesas activas.'}
            </p>
          </div>

          {isDM && (
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setShowCreateBox(!showCreateBox)}
                className="px-4 py-2 rounded-lg bg-[#e40712] hover:bg-[#c2050f] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow"
              >
                <Plus className="w-4 h-4" aria-hidden="true" /> Crear una Campaña
              </button>
              <button
                type="button"
                onClick={handleCreatePremade}
                className="px-4 py-2 rounded-lg bg-[#1b1d22] hover:bg-[#24272e] border border-[#d4af37]/60 text-[#d4af37] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" /> Crear desde Predefinida
              </button>
            </div>
          )}
        </div>

        {isDM && showCreateBox && (
          <form onSubmit={handleCreateCustom} className="bg-[#1b1d22] border border-[#d4af37]/60 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-[#f5f2eb] flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#d4af37]" aria-hidden="true" /> Nueva Campaña de D&amp;D 2024
              </h3>
              <button type="button" onClick={() => setShowCreateBox(false)} className="text-xs text-[#a8aeb8] hover:text-[#f5f2eb]">
                Cancelar
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="new-campaign-title" className="block text-xs font-bold uppercase text-[#a8aeb8] mb-1">
                  Título de la Campaña *
                </label>
                <input
                  id="new-campaign-title"
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ej. La Maldición de Strahd"
                  className="w-full px-3 py-2 rounded-lg bg-[#121316] border border-[#323640] text-xs text-[#f5f2eb]"
                />
              </div>
              <div>
                <label htmlFor="new-campaign-desc" className="block text-xs font-bold uppercase text-[#a8aeb8] mb-1">
                  Descripción breve
                </label>
                <input
                  id="new-campaign-desc"
                  type="text"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Campaña de terror gótico en Barovia..."
                  className="w-full px-3 py-2 rounded-lg bg-[#121316] border border-[#323640] text-xs text-[#f5f2eb]"
                />
              </div>
            </div>
            <button type="submit" className="px-5 py-2 rounded-full bg-[#e40712] hover:bg-[#c2050f] text-white font-bold text-xs uppercase">
              Guardar y Añadir a la Lista
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {activeCampaigns.map(renderCampaignCard)}
        </div>

        {isDM && archivedCampaigns.length > 0 && (
          <div className="pt-6 border-t border-[#323640] space-y-4">
            <h3 className="font-serif text-lg font-bold text-[#a8aeb8]">
              Campañas Desactivadas ({archivedCampaigns.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 opacity-75">
              {archivedCampaigns.map(renderCampaignCard)}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}