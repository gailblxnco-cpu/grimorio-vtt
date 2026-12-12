import React, { useState } from 'react';
import {
  BookOpen,
  Compass,
  Copy,
  KeyRound,
  LogOut,
  Plus,
  Shield,
  Sparkles,
  User,
  Users
} from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';
import { TAB_ROUTES } from '../../config/navigation';
import { confirmAction } from '../../lib/confirm';

export default function CampaignHubView() {
  const {
    currentUser,
    loginUser,
    logoutUser,
    campaigns,
    enterCampaign,
    createCampaign,
    joinCampaignByCode,
    toggleCampaignActive,
    deleteCampaignById,
    notify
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
      <div className="min-h-screen bg-[#14100d] text-[#faf6ee] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#26201b] border-2 border-[#42372e] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-[#e8c688]/15 border border-[#e8c688]/40 text-[#e8c688] flex items-center justify-center mx-auto">
              <BookOpen className="w-6 h-6" />
            </div>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-[#faf6ee]">
              GRIMORIO VTT
            </h1>
            <p className="text-xs text-[#c4b8a8]">
              D&amp;D 2024 • Inicia sesión para elegir tu mesa de juego o dirigir una campaña
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#c4b8a8] mb-1.5">
                Nombre de Jugador o Dungeon Master *
              </label>
              <input
                type="text"
                required
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                placeholder="Ej. Gail_Blanco"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14100d] border border-[#42372e] text-sm text-[#faf6ee] focus:outline-none focus:border-[#e8c688]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#c4b8a8] mb-1.5">
                Rol Principal en la Sesión
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setLoginRole('player')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    loginRole === 'player'
                      ? 'bg-[#e8c688]/15 border-[#e8c688] text-[#faf6ee]'
                      : 'bg-[#14100d] border-[#42372e] text-[#c4b8a8]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold text-xs">
                    <User className="w-4 h-4 text-[#e8c688]" /> Jugador
                  </div>
                  <p className="text-[11px] text-[#c4b8a8] mt-1">
                    Únete con código, crea héroes y explora la Wiki.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setLoginRole('dm')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    loginRole === 'dm'
                      ? 'bg-[#e8c688]/15 border-[#e8c688] text-[#faf6ee]'
                      : 'bg-[#14100d] border-[#42372e] text-[#c4b8a8]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold text-xs">
                    <Shield className="w-4 h-4 text-[#e8c688]" /> Dungeon Master
                  </div>
                  <p className="text-[11px] text-[#c4b8a8] mt-1">
                    Crea campañas, PNJs, mapas y encuentros.
                  </p>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#e8c688] hover:bg-[#f0d39c] text-[#14100d] font-bold text-xs uppercase tracking-wider shadow-lg transition-colors"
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
        className="bg-[#26201b] border-2 border-[#42372e] hover:border-[#e8c688]/60 rounded-2xl p-5 flex flex-col justify-between text-center shadow-lg transition-all space-y-4"
      >
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px] text-[#c4b8a8]">
            <span className="px-2 py-0.5 rounded bg-[#14100d] border border-[#42372e] font-mono text-[#e8c688]">
              {camp.inviteCode}
            </span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(camp.inviteCode);
                notify(`Código ${camp.inviteCode} copiado`);
              }}
              className="hover:text-[#e8c688] flex items-center gap-1"
              title="Copiar código de invitación"
            >
              <Copy className="w-3 h-3" /> Invitar
            </button>
          </div>

          <h3 className="font-serif text-xl font-bold text-[#faf6ee] pt-1">{camp.title}</h3>
          <p className="text-[11px] text-[#c4b8a8]">
            DM: {camp.dmName} • Iniciada el {camp.startedAt}
          </p>
        </div>

        <div className="py-2 border-y border-[#42372e]/70 space-y-1">
          <div className="text-2xl font-extrabold text-[#faf6ee]">{camp.players.length}</div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-[#c4b8a8] flex items-center justify-center gap-1">
            <Users className="w-3 h-3" /> Jugadores
          </div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#e8c688] pt-1">
            {roleLabel}
          </div>
        </div>

        <div className="space-y-2.5 pt-1">
          <div className="flex items-center justify-center gap-4 text-[11px] font-bold uppercase tracking-wider">
            <button
              type="button"
              onClick={() => enterCampaign(camp.id, TAB_ROUTES.WORLD, currentUser.role)}
              className="text-[#e8c688] hover:underline"
            >
              Ver Campaña
            </button>
            <button
              type="button"
              onClick={() => enterCampaign(camp.id, TAB_ROUTES.CHARACTERS, currentUser.role)}
              className="text-[#7cd4a6] hover:underline"
            >
              Abrir VTT
            </button>
          </div>

          {/* Solo el Dungeon Master puede desactivar o eliminar la campaña */}
          {isDM && (
            <div className="flex items-center justify-center gap-4 text-[10px] font-bold uppercase tracking-wider">
              <button
                type="button"
                onClick={() => toggleCampaignActive(camp.id)}
                className="text-[#c4b8a8] hover:text-[#faf6ee]"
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
                className="text-[#f28b82] hover:underline"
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
    <div className="min-h-screen bg-[#14100d] text-[#faf6ee] flex flex-col">
      <header className="bg-[#1c1713] border-b border-[#42372e] px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-[#e8c688]/15 border border-[#e8c688]/40 flex items-center justify-center text-[#e8c688]">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <span className="font-serif font-bold text-lg tracking-tight block leading-none">
              GRIMORIO VTT
            </span>
            <span className="text-[10px] text-[#c4b8a8] uppercase tracking-widest">
              D&amp;D 2024 • SRD 5.2
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#26201b] border border-[#42372e] text-xs">
            <span className="w-6 h-6 rounded-full bg-[#e8c688] text-[#14100d] font-bold flex items-center justify-center text-[11px]">
              {currentUser.name.slice(0, 1).toUpperCase()}
            </span>
            <span className="font-semibold text-[#faf6ee]">Hola, {currentUser.name}</span>
            <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-[#14100d] text-[#e8c688] font-bold">
              {isDM ? 'DM' : 'Jugador'}
            </span>
          </div>
          <button
            type="button"
            onClick={logoutUser}
            className="px-3 py-1.5 rounded-full bg-[#26201b] hover:bg-[#312923] border border-[#42372e] text-xs text-[#c4b8a8] hover:text-[#faf6ee] flex items-center gap-1.5"
            title="Cambiar usuario o cerrar sesión"
          >
            <LogOut className="w-3.5 h-3.5" /> Salir
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:p-8 space-y-8">
        <div className="border-b-2 border-[#e8c688] pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#e8c688]">
              Grimorio &gt; Mis Campañas
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#faf6ee] mt-1">
              Mis Campañas
            </h1>
          </div>

          <form onSubmit={handleJoinCode} className="flex items-center gap-2">
            <div className="relative">
              <KeyRound className="w-3.5 h-3.5 text-[#c4b8a8] absolute left-3 top-2.5" />
              <input
                type="text"
                value={inviteInput}
                onChange={(e) => setInviteInput(e.target.value)}
                placeholder="Código de invitación (ej. VAL-2026)"
                className="pl-8 pr-3 py-1.5 rounded-full bg-[#26201b] border border-[#42372e] text-xs text-[#faf6ee] focus:outline-none focus:border-[#e8c688]"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-full bg-[#e8c688] hover:bg-[#f0d39c] text-[#14100d] font-bold text-xs uppercase shadow"
            >
              Unirse a Campaña
            </button>
          </form>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#faf6ee]">
              Campañas Disponibles ({activeCampaigns.length})
            </h2>
            <p className="text-xs text-[#c4b8a8]">
              {isDM
                ? 'Crea una nueva aventura o elige una campaña existente para dirigir la sesión.'
                : 'Ingresa el código que te compartió tu Dungeon Master o entra a una de tus mesas activas.'}
            </p>
          </div>

          {/* Botones de creación visibles únicamente para el Dungeon Master */}
          {isDM && (
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setShowCreateBox(!showCreateBox)}
                className="px-4 py-2 rounded-lg bg-[#e8c688] hover:bg-[#f0d39c] text-[#14100d] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow"
              >
                <Plus className="w-4 h-4" /> Crear una Campaña
              </button>
              <button
                type="button"
                onClick={handleCreatePremade}
                className="px-4 py-2 rounded-lg bg-[#26201b] hover:bg-[#312923] border border-[#e8c688]/50 text-[#e8c688] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" /> Crear desde Predefinida
              </button>
            </div>
          )}
        </div>

        {isDM && showCreateBox && (
          <form
            onSubmit={handleCreateCustom}
            className="bg-[#26201b] border border-[#e8c688]/50 rounded-2xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-[#faf6ee] flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#e8c688]" /> Nueva Campaña de D&amp;D 2024
              </h3>
              <button
                type="button"
                onClick={() => setShowCreateBox(false)}
                className="text-xs text-[#c4b8a8] hover:text-[#faf6ee]"
              >
                Cancelar
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#c4b8a8] mb-1">
                  Título de la Campaña *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ej. La Maldición de Strahd"
                  className="w-full px-3 py-2 rounded-lg bg-[#14100d] border border-[#42372e] text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#c4b8a8] mb-1">
                  Descripción breve
                </label>
                <input
                  type="text"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Campaña de terror gótico en Barovia..."
                  className="w-full px-3 py-2 rounded-lg bg-[#14100d] border border-[#42372e] text-xs"
                />
              </div>
            </div>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-[#e8c688] text-[#14100d] font-bold text-xs uppercase"
            >
              Guardar y Añadir a la Lista
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {activeCampaigns.map(renderCampaignCard)}
        </div>

        {isDM && archivedCampaigns.length > 0 && (
          <div className="pt-6 border-t border-[#42372e] space-y-4">
            <h3 className="font-serif text-lg font-bold text-[#c4b8a8]">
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