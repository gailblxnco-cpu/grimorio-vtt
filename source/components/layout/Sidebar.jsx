import React, { useRef } from 'react';
import {
  BookOpen,
  ChevronRight,
  Download,
  FileText,
  Lock,
  RefreshCw,
  Unlock,
  Upload
} from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';
import { getNavigationItems } from '../../config/navigation';
import {
  buildCampaignJson,
  buildObsidianMarkdown,
  parseImportedCampaign,
  triggerFileDownload
} from '../../logic';

/** Barra lateral de navegación, controles de edición, modo estricto y persistencia. */
export default function Sidebar() {
  const {
    edition,
    setEdition,
    strictMode,
    setStrictMode,
    activeTab,
    setActiveTab,
    campaign,
    setCampaign,
    updateWorldName,
    resetToDemo,
    showNotification
  } = useCampaign();

  const fileInputRef = useRef(null);
  const navItems = getNavigationItems({
    charactersCount: campaign.characters.length,
    worldEntriesCount: campaign.worldEntries.length
  });

  const slug = campaign.worldName.toLowerCase().replace(/\s+/g, '_');

  const handleExportJSON = () => {
    const dataStr = buildCampaignJson(edition, strictMode, campaign);
    triggerFileDownload(dataStr, `${slug}_grimorio.json`, 'application/json');
    showNotification('Mundo exportado en JSON correctamente.');
  };

  const handleExportMarkdown = () => {
    const md = buildObsidianMarkdown(edition, campaign);
    triggerFileDownload(md, `${slug}_obsidian.md`, 'text/markdown');
    showNotification('Compendio exportado en Markdown (compatible con Obsidian).');
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const result = parseImportedCampaign(ev.target.result);
        if (result.valid) {
          setCampaign(result.campaign);
          if (result.edition) setEdition(result.edition);
          showNotification('Campaña importada con éxito.');
        } else {
          showNotification('El archivo JSON no tiene el formato válido del Grimorio.', 'error');
        }
      } catch {
        showNotification('Error al leer el archivo JSON.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <aside className="w-full lg:w-72 bg-[#151922] border-b lg:border-b-0 lg:border-r border-[#2a3142] flex flex-col justify-between shrink-0">
      <div>
        {/* Cabecera del Grimorio */}
        <div className="p-5 border-b border-[#2a3142] bg-gradient-to-br from-[#1a1f2c] to-[#12151d]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 text-[#d4af37]">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-serif text-lg font-bold tracking-wide text-[#d4af37]">
                GRIMORIO VTT
              </h1>
              <p className="text-[11px] uppercase tracking-widest text-[#9ca3af]">
                SRD 5.2 &amp; DMG Architect
              </p>
            </div>
          </div>
          <div className="mt-3">
            <input
              type="text"
              value={campaign.worldName}
              onChange={(e) => updateWorldName(e.target.value)}
              className="w-full bg-[#0d0f14] border border-[#2a3142] rounded px-2.5 py-1.5 text-xs font-semibold text-[#ece6d8] focus:outline-none focus:border-[#d4af37]"
              title="Nombre de la Campaña / Mundo"
            />
          </div>
        </div>

        {/* Controles de Reglas Oficiales (Edición & Modo Estricto) */}
        <div className="p-4 space-y-3 border-b border-[#2a3142] bg-[#12151d]/60">
          {/* 1. Selector de Edición */}
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#9ca3af] font-semibold mb-1.5">
              1. Edición Oficial de Reglas
            </label>
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#0d0f14] rounded-lg border border-[#2a3142]">
              <button
                onClick={() => setEdition('2024')}
                className={`py-1.5 px-2 rounded text-xs font-semibold transition-all ${
                  edition === '2024'
                    ? 'bg-[#d4af37] text-[#0d0f14] shadow'
                    : 'text-[#9ca3af] hover:text-[#ece6d8]'
                }`}
              >
                D&amp;D 2024 (5.5e)
              </button>
              <button
                onClick={() => setEdition('2014')}
                className={`py-1.5 px-2 rounded text-xs font-semibold transition-all ${
                  edition === '2014'
                    ? 'bg-[#d4af37] text-[#0d0f14] shadow'
                    : 'text-[#9ca3af] hover:text-[#ece6d8]'
                }`}
              >
                D&amp;D 2014 (5e)
              </button>
            </div>
          </div>

          {/* 2. Interruptor Modo Estricto vs Homebrew */}
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#9ca3af] font-semibold mb-1.5">
              2. Motor de Validación
            </label>
            <button
              onClick={() => setStrictMode(!strictMode)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border text-xs font-semibold transition-all ${
                strictMode
                  ? 'bg-[#10b981]/10 border-[#10b981]/50 text-[#10b981]'
                  : 'bg-amber-500/10 border-amber-500/50 text-amber-400'
              }`}
            >
              <span className="flex items-center gap-2">
                {strictMode ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                {strictMode ? 'Modo Estricto Oficial' : 'Modo Homebrew'}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#0d0f14]">
                {strictMode ? 'RAW' : 'FLEX'}
              </span>
            </button>
            <p className="text-[11px] text-[#9ca3af] mt-1 leading-tight">
              {strictMode
                ? 'Bloquea el guardado si se infringe cualquier regla del PHB o DMG.'
                : 'Permite excepciones homebrew marcándolas con advertencias.'}
            </p>
          </div>
        </div>

        {/* Navegación de 5 Pestañas */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
                  active
                    ? 'bg-[#1e2433] border border-[#d4af37]/50 text-[#d4af37] shadow-md'
                    : 'text-[#ece6d8]/80 hover:bg-[#1e2433]/50 border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#d4af37]' : 'text-[#9ca3af]'}`} />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold truncate">{item.label}</div>
                  <div className="text-[10px] text-[#9ca3af] truncate">{item.sub}</div>
                </div>
                {active && <ChevronRight className="w-4 h-4 text-[#d4af37]" />}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Persistencia Local y Exportación */}
      <div className="p-4 border-t border-[#2a3142] bg-[#12151d]/80 space-y-2">
        <div className="text-[10px] uppercase tracking-wider text-[#9ca3af] font-semibold flex items-center justify-between">
          <span>Persistencia y Exportación</span>
          <span className="text-[#10b981] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" /> Guardado
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={handleExportJSON}
            className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded bg-[#1e2433] hover:bg-[#283044] border border-[#2a3142] text-xs font-medium text-[#ece6d8] transition-colors"
            title="Exportar mundo completo en JSON"
          >
            <Download className="w-3.5 h-3.5 text-[#d4af37]" /> JSON
          </button>
          <button
            onClick={handleExportMarkdown}
            className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded bg-[#1e2433] hover:bg-[#283044] border border-[#2a3142] text-xs font-medium text-[#ece6d8] transition-colors"
            title="Exportar en Markdown compatible con Obsidian [[Enlaces]]"
          >
            <FileText className="w-3.5 h-3.5 text-[#d4af37]" /> Obsidian MD
          </button>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded bg-[#0d0f14] hover:bg-[#1e2433] border border-[#2a3142] text-xs text-[#9ca3af] hover:text-[#ece6d8] transition-colors"
          >
            <Upload className="w-3.5 h-3.5" /> Importar
          </button>
          <button
            onClick={resetToDemo}
            className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded bg-[#0d0f14] hover:bg-[#1e2433] border border-[#2a3142] text-xs text-[#9ca3af] hover:text-[#ece6d8] transition-colors"
            title="Restaurar campaña de ejemplo"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Demo
          </button>
        </div>
        <input ref={fileInputRef} type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
      </div>
    </aside>
  );
}
