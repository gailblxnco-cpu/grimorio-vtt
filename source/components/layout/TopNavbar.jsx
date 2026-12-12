import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight, BookOpen, ChevronDown, Compass, Download, FileText,
  LayoutGrid, Lock, LogOut, Map, Plus, RefreshCw, Search, Shield,
  Swords, Unlock, Upload, User, Users, X
} from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';
import { getNavigationItems } from '../../config/navigation';
import { BACKGROUNDS_2024, CLASSES_DATA, SPECIES_DATA, SPELLS_CATALOG } from '../../data';
import {
  buildCampaignJson, buildObsidianMarkdown, parseImportedCampaign, triggerFileDownload
} from '../../logic';
import { confirmAction } from '../../lib/confirm';

export default function TopNavbar() {
  const {
    currentUser, logoutUser, leaveCampaignLobby, edition, userRole, setUserRole,
    strictMode, setStrictMode, activeTab, setActiveTab, campaign,
    updateActiveCampaign, resetToDemo, setSelectedWikiEntryName, notify
  } = useCampaign();

  const [openMenu, setOpenMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');
  const navRef = useRef(null);
  const fileInputRef = useRef(null);

  const navItems = getNavigationItems({
    charactersCount: campaign.characters.length,
    worldEntriesCount: campaign.worldEntries.length
  });

  const [rulesTabId, charactersTabId, worldTabId, mapTabId, encountersTabId] = navItems.map((i) => i.id);
  const isDM = userRole === 'dm';
  const campaignDisplayName = campaign.title || campaign.worldName || 'Campana';
  const slug = campaignDisplayName.toLowerCase().replace(/\s+/g, '_');

  useEffect(() => {
    const onOutside = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null); };
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((p) => !p);
        setOpenMenu(null);
      } else if (e.key === 'Escape') {
        setOpenMenu(null);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const goTo = (tabId) => { if (tabId) setActiveTab(tabId); setOpenMenu(null); };

  const handleExportJSON = () => {
    triggerFileDownload(buildCampaignJson(edition, strictMode, campaign), `${slug}_grimorio_2024.json`, 'application/json');
    notify('Campana exportada en JSON.');
  };

  const handleExportMarkdown = () => {
    triggerFileDownload(buildObsidianMarkdown(edition, campaign), `${slug}_obsidian.md`, 'text/markdown');
    notify('Exportado en Markdown (Obsidian).');
  };

  const handleResetDemo = () => {
    if (confirmAction('Se reemplazarán los personajes, la wiki, el mapa y el calendario de esta campaña por los datos de ejemplo. ¿Continuar?')) {
      resetToDemo();
    }
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const res = parseImportedCampaign(ev.target.result);
        if (!res.valid) {
          notify(`No se importó: ${res.error}`, 'error');
          return;
        }
        const resumen = `${res.campaign.worldEntries.length} entradas y ${res.campaign.characters.length} personajes`;
        if (!confirmAction(`Se reemplazará el contenido de esta campaña por el del archivo (${resumen}). ¿Continuar?`)) return;
        // Solo se importa contenido: nunca el id, el código de invitación, el DM ni la lista de jugadores.
        updateActiveCampaign((c) => ({
          ...c,
          ...res.campaign,
          title: res.campaign.worldName || c.title
        }));
        notify(
          res.dropped > 0
            ? `Campaña importada. Se descartaron ${res.dropped} elementos inválidos.`
            : 'Campaña importada con éxito.'
        );
      } catch {
        notify('Error al leer el archivo.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const searchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return [];
    const results = [];
    campaign.worldEntries.forEach((entry) => {
      if (entry.name.toLowerCase().includes(q) || entry.summary?.toLowerCase().includes(q)) {
        results.push({
          type: 'Wiki', title: entry.name, subtitle: entry.category,
          action: () => { setSelectedWikiEntryName(entry.name); setActiveTab(worldTabId); setSearchOpen(false); }
        });
      }
    });
    SPECIES_DATA.forEach((sp) => {
      if (sp.name.toLowerCase().includes(q)) {
        results.push({ type: 'Especie 2024', title: sp.name, subtitle: `${sp.size} - ${sp.speed} pies`, action: () => { goTo(rulesTabId); setSearchOpen(false); } });
      }
    });
    CLASSES_DATA.forEach((cls) => {
      if (cls.name.toLowerCase().includes(q)) {
        results.push({ type: 'Clase 2024', title: cls.name, subtitle: `Dado ${cls.hitDie}`, action: () => { goTo(rulesTabId); setSearchOpen(false); } });
      }
    });
    BACKGROUNDS_2024.forEach((bg) => {
      if (bg.name.toLowerCase().includes(q) || bg.originFeat.toLowerCase().includes(q)) {
        results.push({ type: 'Trasfondo', title: bg.name, subtitle: `Dote: ${bg.originFeat}`, action: () => { goTo(rulesTabId); setSearchOpen(false); } });
      }
    });
    SPELLS_CATALOG.forEach((sp) => {
      if (sp.name.toLowerCase().includes(q)) {
        results.push({ type: `Conjuro Nv.${sp.level}`, title: sp.name, subtitle: sp.school, action: () => { goTo(charactersTabId); setSearchOpen(false); } });
      }
    });
    return results.slice(0, 12);
  }, [globalQuery, campaign.worldEntries, rulesTabId, charactersTabId, worldTabId, setSelectedWikiEntryName, setActiveTab]);

  const playCards = [
    { id: charactersTabId, title: 'Mis Personajes', badge: `${campaign.characters.length} HEROES`, subtitle: 'Hojas y grimorio 2024', icon: Users, dmOnly: false },
    { id: worldTabId, title: isDM ? 'Campana y Wiki' : 'Wiki del Mundo', badge: `${campaign.worldEntries.length} ENTRADAS`, subtitle: 'Lugares, facciones y PNJs', icon: Compass, dmOnly: false },
    { id: mapTabId, title: 'Maps VTT', badge: 'HEXAGONOS', subtitle: 'Cartografia y distancias DMG', icon: Map, dmOnly: false },
    { id: encountersTabId, title: 'Encuentros y Tiempo', badge: 'DMG 2024', subtitle: 'Calculadora PX y calendario', icon: Swords, dmOnly: true }
  ].filter((c) => isDM || !c.dmOnly);

  return (
    <>
      <header ref={navRef} className="sticky top-0 z-40 w-full bg-[#14100d] border-b border-[#42372e] text-[#faf6ee] shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <button type="button" onClick={leaveCampaignLobby} className="flex items-center gap-2.5 text-left group">
              <div className="p-1.5 rounded-lg bg-[#e8c688]/15 border border-[#e8c688]/40 text-[#e8c688] group-hover:bg-[#e8c688] group-hover:text-[#14100d] transition-colors">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <div className="font-serif text-lg font-bold tracking-tight text-[#faf6ee] leading-none">
                  GRIMORIO <span className="text-[#e8c688]">VTT</span>
                </div>
                <div className="text-[10px] uppercase tracking-widest text-[#c4b8a8] mt-0.5 truncate max-w-[140px]">
                  {campaignDisplayName}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={leaveCampaignLobby}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#26201b] hover:bg-[#312923] border border-[#42372e] text-[11px] font-bold uppercase tracking-wider text-[#e8c688]"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Mis Campanas</span>
            </button>

            <nav className="hidden lg:flex items-center gap-1">
              {[
                { key: 'play', label: 'Jugar D&D' },
                { key: 'rules', label: 'Reglas 2024', active: activeTab === rulesTabId },
                { key: 'dm', label: isDM ? 'Dungeon Master' : 'Campana' }
              ].map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setOpenMenu(openMenu === m.key ? null : m.key)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                    openMenu === m.key || m.active ? 'text-[#e8c688] bg-[#26201b]' : 'text-[#faf6ee] hover:text-[#e8c688]'
                  }`}
                >
                  {m.label}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === m.key ? 'rotate-180 text-[#e8c688]' : ''}`} />
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => { setSearchOpen(true); setOpenMenu(null); }}
              className="p-2 rounded-full bg-[#26201b] hover:bg-[#312923] border border-[#42372e] text-[#c4b8a8] hover:text-[#faf6ee] flex items-center gap-2 px-3"
            >
              <Search className="w-4 h-4 text-[#e8c688]" />
              <span className="hidden xl:inline text-xs text-[#c4b8a8]">Buscar...</span>
            </button>

            <div className="flex items-center p-0.5 rounded-full bg-[#26201b] border border-[#42372e]">
              <button
                type="button"
                onClick={() => setUserRole('player')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 ${
                  !isDM ? 'bg-[#e8c688] text-[#14100d]' : 'text-[#c4b8a8] hover:text-[#faf6ee]'
                }`}
              >
                <User className="w-3 h-3" />
                <span className="hidden sm:inline">Jugador</span>
              </button>
              <button
                type="button"
                onClick={() => setUserRole('dm')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 ${
                  isDM ? 'bg-[#e8c688] text-[#14100d]' : 'text-[#c4b8a8] hover:text-[#faf6ee]'
                }`}
              >
                <Shield className="w-3 h-3" />
                <span className="hidden sm:inline">DM</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => goTo(charactersTabId)}
              className="px-3.5 py-2 rounded-full bg-[#e8c688] hover:bg-[#f0d39c] text-[#14100d] font-bold text-xs flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Crear Personaje</span>
            </button>

            {currentUser && (
              <button
                type="button"
                onClick={logoutUser}
                title={`Cerrar sesion (${currentUser.name})`}
                className="p-2 rounded-full bg-[#26201b] hover:bg-[#312923] border border-[#42372e] text-[#c4b8a8] hover:text-[#f28b82]"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="flex lg:hidden items-center gap-1.5 px-4 py-2 border-t border-[#42372e] overflow-x-auto bg-[#1c1713]">
          <button type="button" onClick={leaveCampaignLobby} className="px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap bg-[#26201b] border border-[#e8c688]/40 text-[#e8c688]">
            Mis Campanas
          </button>
          {navItems.filter((_, idx) => isDM || idx !== 4).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(item.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                activeTab === item.id ? 'bg-[#e8c688] text-[#14100d]' : 'bg-[#26201b] text-[#c4b8a8]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {openMenu === 'play' && (
          <div className="border-t border-[#42372e] bg-[#1c1713] shadow-2xl">
            <div className="max-w-7xl mx-auto px-6 py-6 space-y-4">
              <div className={`grid grid-cols-1 sm:grid-cols-2 ${isDM ? 'md:grid-cols-4' : 'md:grid-cols-3'} gap-4`}>
                {playCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => goTo(card.id)}
                      className={`h-36 rounded-xl border text-left p-4 flex flex-col justify-between bg-[#26201b] ${
                        activeTab === card.id ? 'border-[#e8c688]' : 'border-[#42372e] hover:border-[#e8c688]/70'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#e8c688] text-[#14100d]">{card.badge}</span>
                        <Icon className="w-5 h-5 text-[#e8c688]" />
                      </div>
                      <div>
                        <div className="font-serif text-lg font-bold text-[#faf6ee]">{card.title}</div>
                        <p className="text-[11px] text-[#c4b8a8]">{card.subtitle}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap items-center gap-6 pt-1">
                <button type="button" onClick={() => goTo(rulesTabId)} className="text-xs font-bold uppercase text-[#faf6ee] hover:text-[#e8c688] flex items-center gap-1">
                  Compendio Reglas 2024 <ArrowRight className="w-3.5 h-3.5 text-[#e8c688]" />
                </button>
                <button type="button" onClick={leaveCampaignLobby} className="text-xs font-bold uppercase text-[#e8c688] hover:underline flex items-center gap-1">
                  Cambiar de Campana <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {openMenu === 'rules' && (
          <div className="border-t border-[#42372e] bg-[#1c1713] shadow-2xl">
            <div className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
              <div className="space-y-2">
                <div className="text-[10px] font-bold uppercase text-[#e8c688]">Manual del Jugador y DMG 2024</div>
                <p className="text-[#c4b8a8]">Consulta Especies, Clases, Trasfondos con Dotes de Origen, escalas hexagonales y tablas oficiales.</p>
                <button type="button" onClick={() => goTo(rulesTabId)} className="inline-flex items-center gap-1.5 font-bold text-[#e8c688] hover:underline">
                  Abrir Compendio <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="p-4 rounded-xl bg-[#26201b] border border-[#42372e] space-y-1">
                <div className="text-[10px] font-bold uppercase text-[#c4b8a8]">Motor de Reglas</div>
                <div className="font-serif text-base font-bold text-[#faf6ee]">{strictMode ? 'Modo Estricto Oficial (RAW)' : 'Modo Homebrew Flexible'}</div>
              </div>
            </div>
          </div>
        )}

        {openMenu === 'dm' && (
          <div className="border-t border-[#42372e] bg-[#1c1713] shadow-2xl">
            <div className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase text-[#e8c688]">
                  Campana Activa ({campaign.inviteCode || 'VAL-2026'})
                </label>
                <input
                  type="text"
                  value={campaignDisplayName}
                  onChange={(e) => updateActiveCampaign?.((c) => ({ ...c, title: e.target.value, worldName: e.target.value }))}
                  disabled={!isDM}
                  className="w-full px-3 py-2 rounded-lg bg-[#14100d] border border-[#42372e] text-xs font-semibold text-[#faf6ee]"
                />
                <button type="button" onClick={leaveCampaignLobby} className="text-[11px] font-bold text-[#e8c688] hover:underline">
                  Volver a Mis Campanas
                </button>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] font-bold uppercase text-[#e8c688]">Validacion 2024</div>
                {isDM ? (
                  <button
                    type="button"
                    onClick={() => setStrictMode(!strictMode)}
                    className="w-full flex items-center justify-between px-3.5 py-2 rounded-lg border border-[#42372e] bg-[#26201b] text-xs font-semibold text-[#e8c688]"
                  >
                    <span className="flex items-center gap-2">
                      {strictMode ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                      {strictMode ? 'Modo Estricto (RAW)' : 'Modo Homebrew'}
                    </span>
                    <span>Cambiar</span>
                  </button>
                ) : (
                  <div className="px-3.5 py-2 rounded-lg bg-[#26201b] border border-[#42372e] text-[#c4b8a8]">
                    {strictMode ? 'RAW Oficial' : 'Homebrew'}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="text-[10px] font-bold uppercase text-[#e8c688]">Respaldo</div>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={handleExportJSON} className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#26201b] border border-[#42372e]">
                    <Download className="w-3.5 h-3.5 text-[#e8c688]" /> JSON
                  </button>
                  <button type="button" onClick={handleExportMarkdown} className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#26201b] border border-[#42372e]">
                    <FileText className="w-3.5 h-3.5 text-[#e8c688]" /> Obsidian
                  </button>
                  {isDM && (
                    <>
                      <button type="button" onClick={() => fileInputRef.current?.click()} className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#14100d] border border-[#42372e] text-[#c4b8a8]">
                        <Upload className="w-3.5 h-3.5" /> Importar
                      </button>
                      <button type="button" onClick={handleResetDemo} className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#14100d] border border-[#42372e] text-[#c4b8a8]">
                        <RefreshCw className="w-3.5 h-3.5" /> Demo
                      </button>
                    </>
                  )}
                </div>
                <input ref={fileInputRef} type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
              </div>
            </div>
          </div>
        )}
      </header>

      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-start justify-center pt-20 px-4">
          <div className="w-full max-w-xl rounded-2xl bg-[#26201b] border border-[#42372e] shadow-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#42372e] bg-[#14100d]">
              <Search className="w-4 h-4 text-[#e8c688]" />
              <input
                type="text"
                autoFocus
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Buscar conjuros, trasfondos, especies o lugares..."
                className="flex-1 bg-transparent text-sm text-[#faf6ee] focus:outline-none"
              />
              <button type="button" onClick={() => setSearchOpen(false)} className="p-1 text-[#c4b8a8] hover:text-[#faf6ee]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto divide-y divide-[#42372e]">
              {searchResults.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#c4b8a8]">
                  {globalQuery.trim() ? `Sin coincidencias para "${globalQuery}".` : 'Escribe para buscar en reglas y wiki.'}
                </div>
              ) : (
                searchResults.map((item, idx) => (
                  <button key={idx} type="button" onClick={item.action} className="w-full px-4 py-3 text-left hover:bg-[#312923] flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-[#faf6ee]">{item.title}</div>
                      <div className="text-xs text-[#c4b8a8]">{item.subtitle}</div>
                    </div>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#14100d] text-[#e8c688]">{item.type}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}