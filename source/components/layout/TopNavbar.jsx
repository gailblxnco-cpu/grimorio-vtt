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
  const campaignDisplayName = campaign.title || campaign.worldName || 'Campaña';
  const slug = campaignDisplayName.toLowerCase().replace(/\s+/g, '_');

  useEffect(() => {
    const onOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null);
    };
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

  const goTo = (tabId) => {
    if (tabId) setActiveTab(tabId);
    setOpenMenu(null);
  };

  const handleExportJSON = () => {
    triggerFileDownload(buildCampaignJson(edition, strictMode, campaign), `${slug}_grimorio_2024.json`, 'application/json');
    notify('Campaña exportada en JSON.');
  };

  const handleExportMarkdown = () => {
    triggerFileDownload(buildObsidianMarkdown(edition, campaign), `${slug}_obsidian.md`, 'text/markdown');
    notify('Compendio exportado en Markdown (Obsidian).');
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
        notify('Error al leer el archivo JSON.', 'error');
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
          type: 'Wiki',
          title: entry.name,
          subtitle: entry.category,
          action: () => {
            setSelectedWikiEntryName(entry.name);
            setActiveTab(worldTabId);
            setSearchOpen(false);
          }
        });
      }
    });
    SPECIES_DATA.forEach((sp) => {
      if (sp.name.toLowerCase().includes(q)) {
        results.push({
          type: 'Especie 2024',
          title: sp.name,
          subtitle: `${sp.size} • ${sp.speed} pies`,
          action: () => { goTo(rulesTabId); setSearchOpen(false); }
        });
      }
    });
    CLASSES_DATA.forEach((cls) => {
      if (cls.name.toLowerCase().includes(q)) {
        results.push({
          type: 'Clase 2024',
          title: cls.name,
          subtitle: `Dado ${cls.hitDie}`,
          action: () => { goTo(rulesTabId); setSearchOpen(false); }
        });
      }
    });
    BACKGROUNDS_2024.forEach((bg) => {
      if (bg.name.toLowerCase().includes(q) || bg.originFeat.toLowerCase().includes(q)) {
        results.push({
          type: 'Trasfondo',
          title: bg.name,
          subtitle: `Dote: ${bg.originFeat}`,
          action: () => { goTo(rulesTabId); setSearchOpen(false); }
        });
      }
    });
    SPELLS_CATALOG.forEach((sp) => {
      if (sp.name.toLowerCase().includes(q)) {
        results.push({
          type: `Conjuro Nv.${sp.level}`,
          title: sp.name,
          subtitle: sp.school,
          action: () => { goTo(charactersTabId); setSearchOpen(false); }
        });
      }
    });
    return results.slice(0, 12);
  }, [globalQuery, campaign.worldEntries, rulesTabId, charactersTabId, worldTabId, setSelectedWikiEntryName, setActiveTab]);

  const playCards = [
    { id: charactersTabId, title: 'Mis Personajes', badge: `${campaign.characters.length} HÉROES`, subtitle: 'Hojas y grimorio 2024', icon: Users, dmOnly: false },
    { id: worldTabId, title: isDM ? 'Campaña y Wiki' : 'Wiki del Mundo', badge: `${campaign.worldEntries.length} ENTRADAS`, subtitle: 'Lugares, facciones y PNJs', icon: Compass, dmOnly: false },
    { id: mapTabId, title: 'Maps VTT', badge: 'HEXÁGONOS', subtitle: 'Cartografía y distancias DMG', icon: Map, dmOnly: false },
    { id: encountersTabId, title: 'Encuentros y Tiempo', badge: 'DMG 2024', subtitle: 'Calculadora PX y calendario', icon: Swords, dmOnly: true }
  ].filter((c) => isDM || !c.dmOnly);

  return (
    <>
      <header ref={navRef} className="sticky top-0 z-40 w-full bg-[#121316] border-b-2 border-[#e40712] text-[#f5f2eb] shadow-xl">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={leaveCampaignLobby}
              aria-label="Volver a Mis Campañas"
              className="flex items-center gap-2 text-left group min-w-0"
            >
              <div className="p-1.5 rounded-lg bg-[#e40712]/15 border border-[#e40712]/50 text-[#e40712] group-hover:bg-[#e40712] group-hover:text-white transition-colors shrink-0">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="font-serif text-base sm:text-lg font-bold tracking-tight text-[#f5f2eb] leading-none">
                  GRIMORIO <span className="text-[#e40712]">VTT</span>
                </div>
                <div className="text-xs text-[#a8aeb8] mt-0.5 truncate max-w-[110px] sm:max-w-[160px]">
                  {campaignDisplayName}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={leaveCampaignLobby}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#24272e] hover:bg-[#323640] border border-[#323640] text-xs font-bold uppercase tracking-wider text-[#d4af37]"
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mis Campañas</span>
            </button>

            <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-1">
              {[
                { key: 'play', label: 'Jugar D&D' },
                { key: 'rules', label: 'Reglas 2024', active: activeTab === rulesTabId },
                { key: 'dm', label: isDM ? 'Dungeon Master' : 'Campaña' }
              ].map((m) => (
                <button
                  key={m.key}
                  type="button"
                  aria-expanded={openMenu === m.key}
                  aria-haspopup="true"
                  onClick={() => setOpenMenu(openMenu === m.key ? null : m.key)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                    openMenu === m.key || m.active ? 'text-[#d4af37] bg-[#1b1d22]' : 'text-[#f5f2eb] hover:text-[#d4af37]'
                  }`}
                >
                  {m.label}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === m.key ? 'rotate-180 text-[#d4af37]' : ''}`} aria-hidden="true" />
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => { setSearchOpen(true); setOpenMenu(null); }}
              aria-label="Abrir buscador global (Ctrl+K)"
              className="p-2 rounded-full bg-[#24272e] hover:bg-[#323640] border border-[#323640] text-[#a8aeb8] hover:text-[#f5f2eb] flex items-center gap-2 sm:px-3"
            >
              <Search className="w-4 h-4 text-[#d4af37]" aria-hidden="true" />
              <span className="hidden xl:inline text-xs text-[#a8aeb8]">Buscar...</span>
            </button>

            <div
              role="group"
              aria-label="Perspectiva de rol"
              className="flex items-center p-0.5 rounded-full bg-[#24272e] border border-[#323640]"
            >
              <button
                type="button"
                aria-pressed={!isDM}
                onClick={() => setUserRole('player')}
                className={`px-2 sm:px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                  !isDM ? 'bg-[#e40712] text-white shadow' : 'text-[#a8aeb8] hover:text-[#f5f2eb]'
                }`}
              >
                <User className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Jug.</span>
              </button>
              <button
                type="button"
                aria-pressed={isDM}
                onClick={() => setUserRole('dm')}
                className={`px-2 sm:px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                  isDM ? 'bg-[#e40712] text-white shadow' : 'text-[#a8aeb8] hover:text-[#f5f2eb]'
                }`}
              >
                <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                <span>DM</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => goTo(charactersTabId)}
              aria-label="Crear Personaje"
              className="p-2 sm:px-3.5 sm:py-2 rounded-full bg-[#e40712] hover:bg-[#c2050f] text-white font-bold text-xs flex items-center gap-1.5 shadow"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span className="hidden md:inline">Crear Personaje</span>
            </button>

            {currentUser && (
              <button
                type="button"
                onClick={logoutUser}
                aria-label={`Cerrar sesión de ${currentUser.name}`}
                className="p-2 rounded-full bg-[#24272e] hover:bg-[#323640] border border-[#323640] text-[#a8aeb8] hover:text-[#fca5a5]"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Barra secundaria móvil */}
        <nav aria-label="Pestañas móviles" className="flex lg:hidden items-center gap-1.5 px-3 py-2 border-t border-[#323640] overflow-x-auto bg-[#1b1d22]">
          <button
            type="button"
            onClick={leaveCampaignLobby}
            className="px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap bg-[#24272e] border border-[#d4af37]/50 text-[#d4af37]"
          >
            ← Mis Campañas
          </button>
          {navItems.filter((_, idx) => isDM || idx !== 4).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={activeTab === item.id ? 'page' : undefined}
              onClick={() => goTo(item.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                activeTab === item.id ? 'bg-[#e40712] text-white' : 'bg-[#24272e] text-[#a8aeb8]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mega-Menú Jugar D&D */}
        {openMenu === 'play' && (
          <div className="border-t border-[#323640] bg-[#1b1d22] shadow-2xl">
            <div className="max-w-7xl mx-auto px-6 py-6 space-y-4">
              <div className={`grid grid-cols-1 sm:grid-cols-2 ${isDM ? 'md:grid-cols-4' : 'md:grid-cols-3'} gap-4`}>
                {playCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => goTo(card.id)}
                      className={`h-36 rounded-xl border text-left p-4 flex flex-col justify-between bg-[#24272e] transition-colors ${
                        activeTab === card.id ? 'border-[#e40712] ring-1 ring-[#e40712]' : 'border-[#323640] hover:border-[#d4af37]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-[#e40712] text-white">{card.badge}</span>
                        <Icon className="w-5 h-5 text-[#d4af37]" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="font-serif text-lg font-bold text-[#f5f2eb]">{card.title}</div>
                        <p className="text-xs text-[#a8aeb8]">{card.subtitle}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap items-center gap-6 pt-1">
                <button type="button" onClick={() => goTo(rulesTabId)} className="text-xs font-bold uppercase text-[#f5f2eb] hover:text-[#d4af37] flex items-center gap-1">
                  Compendio Reglas 2024 <ArrowRight className="w-3.5 h-3.5 text-[#e40712]" aria-hidden="true" />
                </button>
                <button type="button" onClick={leaveCampaignLobby} className="text-xs font-bold uppercase text-[#d4af37] hover:underline flex items-center gap-1">
                  Cambiar de Campaña <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mega-Menú Reglas 2024 */}
        {openMenu === 'rules' && (
          <div className="border-t border-[#323640] bg-[#1b1d22] shadow-2xl">
            <div className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
              <div className="space-y-2">
                <div className="font-bold uppercase tracking-wider text-[#d4af37]">Manual del Jugador y DMG 2024</div>
                <p className="text-[#a8aeb8]">Consulta Especies, Clases, Trasfondos con Dotes de Origen, escalas hexagonales y tablas oficiales.</p>
                <button type="button" onClick={() => goTo(rulesTabId)} className="inline-flex items-center gap-1.5 font-bold text-[#e40712] hover:underline">
                  Abrir Compendio <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              <div className="p-4 rounded-xl bg-[#24272e] border border-[#323640] space-y-1">
                <div className="font-bold uppercase tracking-wider text-[#a8aeb8]">Motor de Reglas</div>
                <div className="font-serif text-base font-bold text-[#f5f2eb]">{strictMode ? 'Modo Estricto Oficial (RAW)' : 'Modo Homebrew Flexible'}</div>
              </div>
            </div>
          </div>
        )}

        {/* Mega-Menú DM / Campaña */}
        {openMenu === 'dm' && (
          <div className="border-t border-[#323640] bg-[#1b1d22] shadow-2xl">
            <div className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
              <div className="space-y-2">
                <label htmlFor="navbar-campaign-name" className="block font-bold uppercase tracking-wider text-[#d4af37]">
                  Campaña Activa ({campaign.inviteCode || 'VAL-2026'})
                </label>
                <input
                  id="navbar-campaign-name"
                  type="text"
                  value={campaignDisplayName}
                  onChange={(e) => updateActiveCampaign?.((c) => ({ ...c, title: e.target.value, worldName: e.target.value }))}
                  disabled={!isDM}
                  className="w-full px-3 py-2 rounded-lg bg-[#121316] border border-[#323640] text-xs font-semibold text-[#f5f2eb]"
                />
                <button type="button" onClick={leaveCampaignLobby} className="text-xs font-bold text-[#d4af37] hover:underline">
                  ← Volver a Mis Campañas
                </button>
              </div>

              <div className="space-y-2">
                <div className="font-bold uppercase tracking-wider text-[#d4af37]">Validación 2024</div>
                {isDM ? (
                  <button
                    type="button"
                    onClick={() => setStrictMode(!strictMode)}
                    className="w-full flex items-center justify-between px-3.5 py-2 rounded-lg border border-[#323640] bg-[#24272e] text-xs font-semibold text-[#d4af37]"
                  >
                    <span className="flex items-center gap-2">
                      {strictMode ? <Lock className="w-3.5 h-3.5" aria-hidden="true" /> : <Unlock className="w-3.5 h-3.5" aria-hidden="true" />}
                      {strictMode ? 'Modo Estricto (RAW)' : 'Modo Homebrew'}
                    </span>
                    <span>Cambiar</span>
                  </button>
                ) : (
                  <div className="px-3.5 py-2 rounded-lg bg-[#24272e] border border-[#323640] text-[#a8aeb8]">
                    {strictMode ? 'RAW Oficial' : 'Homebrew'}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="font-bold uppercase tracking-wider text-[#d4af37]">Respaldo</div>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={handleExportJSON} className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#24272e] border border-[#323640] text-[#f5f2eb]">
                    <Download className="w-3.5 h-3.5 text-[#d4af37]" aria-hidden="true" /> JSON
                  </button>
                  <button type="button" onClick={handleExportMarkdown} className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#24272e] border border-[#323640] text-[#f5f2eb]">
                    <FileText className="w-3.5 h-3.5 text-[#d4af37]" aria-hidden="true" /> Obsidian
                  </button>
                  {isDM && (
                    <>
                      <button type="button" onClick={() => fileInputRef.current?.click()} className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#121316] border border-[#323640] text-[#a8aeb8]">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" /> Importar
                      </button>
                      <button type="button" onClick={handleResetDemo} className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#121316] border border-[#323640] text-[#a8aeb8]">
                        <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" /> Demo
                      </button>
                    </>
                  )}
                </div>
                <label htmlFor="navbar-import-json" className="sr-only">Importar respaldo JSON de campaña</label>
                <input id="navbar-import-json" ref={fileInputRef} type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Diálogo de Búsqueda Global accesible */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Buscador global del Grimorio"
          className="fixed inset-0 z-50 bg-black/75 flex items-start justify-center pt-16 sm:pt-20 px-3"
        >
          <div className="w-full max-w-xl rounded-2xl bg-[#1b1d22] border border-[#323640] shadow-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#323640] bg-[#121316]">
              <Search className="w-4 h-4 text-[#d4af37]" aria-hidden="true" />
              <label htmlFor="global-search-input" className="sr-only">
                Buscar conjuros, trasfondos, especies o lugares
              </label>
              <input
                id="global-search-input"
                type="search"
                autoFocus
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Buscar conjuros, trasfondos, especies o lugares..."
                className="flex-1 bg-transparent text-sm text-[#f5f2eb] focus:outline-none"
              />
              <button
                type="button"
                aria-label="Cerrar buscador"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 text-[#a8aeb8] hover:text-[#f5f2eb]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto divide-y divide-[#323640]">
              {searchResults.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#a8aeb8]">
                  {globalQuery.trim() ? `Sin coincidencias para "${globalQuery}".` : 'Escribe para buscar en reglas y wiki.'}
                </div>
              ) : (
                searchResults.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={item.action}
                    className="w-full px-4 py-3 text-left hover:bg-[#24272e] flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#f5f2eb] truncate">{item.title}</div>
                      <div className="text-xs text-[#a8aeb8] truncate">{item.subtitle}</div>
                    </div>
                    <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-[#121316] text-[#d4af37] shrink-0">
                      {item.type}
                    </span>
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