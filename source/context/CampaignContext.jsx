import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { INITIAL_CAMPAIGN_DATA } from '../data';
import { TAB_ROUTES } from '../config/navigation';

const STORAGE_KEY = 'dnd_grimorio_campaign_v1';

const CampaignContext = createContext(null);

/** Proveedor global del estado de la campaña, edición, modo estricto y navegación. */
export function CampaignProvider({ children }) {
  const [edition, setEdition] = useState('2024'); // '2024' | '2014'
  const [strictMode, setStrictMode] = useState(true);
  const [activeTab, setActiveTab] = useState(TAB_ROUTES.RULES);
  const [toast, setToast] = useState(null);
  const [selectedWikiEntryName, setSelectedWikiEntryName] = useState(null);
  const toastTimerRef = useRef(null);

  const [campaign, setCampaign] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_CAMPAIGN_DATA;
    } catch {
      return INITIAL_CAMPAIGN_DATA;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(campaign));
    } catch (e) {
      console.error('Error guardando en localStorage', e);
    }
  }, [campaign]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showNotification = (msg, type = 'success') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ msg, type });
    toastTimerRef.current = setTimeout(() => setToast(null), 4000);
  };

  const updateWorldName = (worldName) => {
    setCampaign((prev) => ({ ...prev, worldName }));
  };

  const saveCharacter = (char) => {
    setCampaign((prev) => {
      const exists = prev.characters.some((c) => c.id === char.id);
      const updated = exists
        ? prev.characters.map((c) => (c.id === char.id ? char : c))
        : [...prev.characters, char];
      return { ...prev, characters: updated };
    });
    showNotification(`Personaje "${char.name}" guardado en el Grimorio.`);
  };

  const deleteCharacter = (id) => {
    setCampaign((prev) => ({
      ...prev,
      characters: prev.characters.filter((c) => c.id !== id)
    }));
    showNotification('Personaje eliminado.');
  };

  const saveWorldEntry = (entry) => {
    setCampaign((prev) => {
      const exists = prev.worldEntries.some((e) => e.id === entry.id);
      const updated = exists
        ? prev.worldEntries.map((e) => (e.id === entry.id ? entry : e))
        : [...prev.worldEntries, entry];
      return { ...prev, worldEntries: updated };
    });
    showNotification(`Entrada "${entry.name}" guardada en la Wiki del Mundo.`);
  };

  const deleteWorldEntry = (id) => {
    setCampaign((prev) => ({
      ...prev,
      worldEntries: prev.worldEntries.filter((e) => e.id !== id)
    }));
    showNotification('Entrada eliminada del mundo.');
  };

  const updateMapData = (mapData) => {
    setCampaign((prev) => ({ ...prev, mapData }));
  };

  const updateCalendar = (calendar) => {
    setCampaign((prev) => ({ ...prev, calendar }));
  };

  const resetToDemo = () => {
    setCampaign(INITIAL_CAMPAIGN_DATA);
    showNotification('Datos iniciales de "Crónicas de Valoria" restaurados.');
  };

  const navigateToWikiEntry = (entryName) => {
    setSelectedWikiEntryName(entryName);
    setActiveTab(TAB_ROUTES.WORLD);
  };

  const clearSelectedWikiEntry = () => {
    setSelectedWikiEntryName(null);
  };

  const value = {
    edition,
    setEdition,
    strictMode,
    setStrictMode,
    activeTab,
    setActiveTab,
    toast,
    showNotification,
    campaign,
    setCampaign,
    updateWorldName,
    saveCharacter,
    deleteCharacter,
    saveWorldEntry,
    deleteWorldEntry,
    updateMapData,
    updateCalendar,
    resetToDemo,
    selectedWikiEntryName,
    setSelectedWikiEntryName,
    navigateToWikiEntry,
    clearSelectedWikiEntry
  };

  return <CampaignContext.Provider value={value}>{children}</CampaignContext.Provider>;
}

/** Hook de acceso al contexto global de campaña. */
export function useCampaign() {
  const ctx = useContext(CampaignContext);
  if (!ctx) {
    throw new Error('useCampaign debe usarse dentro de un CampaignProvider.');
  }
  return ctx;
}
