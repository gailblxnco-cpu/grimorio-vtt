import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { TAB_ROUTES } from '../config/navigation';
import { generateInviteCode, newId } from '../lib/ids';
import { storage } from '../lib/storage';
import {
  demoCampaignContent,
  emptyCampaignContent,
  normalizeCampaign,
  parseStoredCampaigns,
  sanitizeCampaignContent
} from '../logic/campaignSchema';

const CampaignContext = createContext(null);

const STORAGE_KEYS = {
  USER: 'grimorio_vtt_user_v1',
  CAMPAIGNS: 'grimorio_vtt_campaigns_v1',
  ACTIVE_ID: 'grimorio_vtt_active_campaign_v1'
};

const parseSavedUser = () => {
  try {
    const saved = JSON.parse(storage.get(STORAGE_KEYS.USER));
    const validRole = saved?.role === 'dm' || saved?.role === 'player';
    return saved && typeof saved.id === 'string' && typeof saved.name === 'string' && saved.name.trim() && validRole
      ? { id: saved.id, name: saved.name.trim().slice(0, 40), role: saved.role }
      : null;
  } catch {
    return null;
  }
};

const buildDefaultCampaigns = () => [
  normalizeCampaign({
    ...demoCampaignContent(),
    id: 'camp-default-1',
    title: 'La Corona de Valoria',
    inviteCode: generateInviteCode(),
    isActive: true
  })
];

export function CampaignProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(parseSavedUser);

  const [campaigns, setCampaigns] = useState(
    () => parseStoredCampaigns(storage.get(STORAGE_KEYS.CAMPAIGNS)) || buildDefaultCampaigns()
  );

  const [activeCampaignId, setActiveCampaignId] = useState(() => storage.get(STORAGE_KEYS.ACTIVE_ID) || null);

  const [activeTab, setActiveTab] = useState(TAB_ROUTES.WORLD);
  const [edition, setEdition] = useState('2024');
  const [strictMode, setStrictMode] = useState(true);
  const [userRole, setUserRole] = useState(currentUser?.role || 'player');
  const [selectedWikiEntryName, setSelectedWikiEntryName] = useState(null);
  const [toast, setToast] = useState(null);

  const saveFailedRef = useRef(false);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    if (currentUser) storage.set(STORAGE_KEYS.USER, JSON.stringify(currentUser));
    else storage.remove(STORAGE_KEYS.USER);
  }, [currentUser]);

  useEffect(() => {
    let ok = false;
    try {
      ok = storage.set(STORAGE_KEYS.CAMPAIGNS, JSON.stringify(campaigns));
    } catch {
      ok = false;
    }
    if (!ok && !saveFailedRef.current) {
      saveFailedRef.current = true;
      notify('No se pudo guardar en este navegador (almacenamiento lleno o bloqueado). Exporta un respaldo JSON.', 'error');
    }
    if (ok) saveFailedRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [campaigns]);

  useEffect(() => {
    if (activeCampaignId) storage.set(STORAGE_KEYS.ACTIVE_ID, activeCampaignId);
    else storage.remove(STORAGE_KEYS.ACTIVE_ID);
  }, [activeCampaignId]);

  const notify = (msg, type = 'success') => {
    setToast({ msg, type });
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), type === 'error' ? 6000 : 3200);
  };

  const loginUser = ({ name, role = 'player' }) => {
    const cleanName = name.trim();
    if (!cleanName) return;
    const session = {
      id: newId('usr'),
      name: cleanName,
      role
    };
    setCurrentUser(session);
    setUserRole(role);
    notify(`Sesión iniciada como ${cleanName}`);
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setActiveCampaignId(null);
  };

  const campaign = useMemo(() => {
    return campaigns.find((c) => c.id === activeCampaignId) || campaigns[0];
  }, [campaigns, activeCampaignId]);

  const updateActiveCampaign = (updater) => {
    if (!campaign) return;
    setCampaigns((prev) =>
      prev.map((c) => (c.id === campaign.id ? updater(c) : c))
    );
  };

  const resetToDemo = () => {
    const { content } = sanitizeCampaignContent(demoCampaignContent());
    updateActiveCampaign((c) => ({ ...c, ...content }));
    notify('Datos de ejemplo restaurados en esta campaña.');
  };

  const createCampaign = ({ title, description = '', premade = false }) => {
    const newCamp = normalizeCampaign({
      ...(premade ? demoCampaignContent() : emptyCampaignContent()),
      id: newId('camp'),
      title: title.trim() || 'Nueva Campaña',
      description,
      inviteCode: generateInviteCode(),
      dmName: currentUser?.name || 'Dungeon Master',
      players: [],
      isActive: true
    });
    setCampaigns((prev) => [newCamp, ...prev]);
    notify(`Campaña "${newCamp.title}" creada`);
    return newCamp;
  };

  const joinCampaignByCode = (code) => {
    const clean = code.trim().toUpperCase();
    const found = campaigns.find((c) => c.inviteCode.toUpperCase() === clean);
    if (!found) {
      notify('Código de invitación no encontrado en este dispositivo', 'error');
      return false;
    }
    const playerName = currentUser?.name || 'Aventurero';
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === found.id
          ? {
              ...c,
              players: c.players.includes(playerName) ? c.players : [...c.players, playerName]
            }
          : c
      )
    );
    setUserRole('player');
    setActiveCampaignId(found.id);
    notify(`Te uniste a "${found.title}" como Jugador`);
    return true;
  };

  const enterCampaign = (campaignId, targetTab = TAB_ROUTES.WORLD, forcedRole = null) => {
    setActiveCampaignId(campaignId);
    setActiveTab(targetTab);
    if (forcedRole) setUserRole(forcedRole);
  };

  const leaveCampaignLobby = () => {
    setActiveCampaignId(null);
    setSelectedWikiEntryName(null);
  };

  const toggleCampaignActive = (campaignId) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === campaignId ? { ...c, isActive: !c.isActive } : c))
    );
  };

  const deleteCampaignById = (campaignId) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== campaignId));
    if (activeCampaignId === campaignId) setActiveCampaignId(null);
    notify('Campaña eliminada');
  };

  const saveCharacter = (char) => {
    updateActiveCampaign((c) => {
      const exists = c.characters.some((item) => item.id === char.id);
      return {
        ...c,
        characters: exists
          ? c.characters.map((item) => (item.id === char.id ? char : item))
          : [...c.characters, char]
      };
    });
    notify(`Personaje "${char.name}" guardado`);
  };

  const deleteCharacter = (id) => {
    updateActiveCampaign((c) => ({
      ...c,
      characters: c.characters.filter((item) => item.id !== id)
    }));
    notify('Personaje eliminado');
  };

  const saveWorldEntry = (entry) => {
    updateActiveCampaign((c) => {
      const exists = c.worldEntries.some((item) => item.id === entry.id);
      return {
        ...c,
        worldEntries: exists
          ? c.worldEntries.map((item) => (item.id === entry.id ? entry : item))
          : [entry, ...c.worldEntries]
      };
    });
    notify(`Entrada "${entry.name}" guardada en la Wiki`);
  };

  const deleteWorldEntry = (id) => {
    updateActiveCampaign((c) => ({
      ...c,
      worldEntries: c.worldEntries.filter((item) => item.id !== id)
    }));
    notify('Entrada eliminada');
  };

  const updateCalendar = (calendar) => {
    updateActiveCampaign((c) => ({ ...c, calendar }));
  };

  const updateMapData = (mapData) => {
    updateActiveCampaign((c) => ({ ...c, mapData }));
  };

  /** Abre la wiki en la entrada indicada por nombre (usado por los pines del mapa). */
  const navigateToWikiEntry = (entryName) => {
    setSelectedWikiEntryName(entryName);
    setActiveTab(TAB_ROUTES.WORLD);
  };

  const clearSelectedWikiEntry = () => setSelectedWikiEntryName(null);

  return (
    <CampaignContext.Provider
      value={{
        currentUser,
        loginUser,
        logoutUser,
        campaigns,
        activeCampaignId,
        enterCampaign,
        leaveCampaignLobby,
        createCampaign,
        joinCampaignByCode,
        toggleCampaignActive,
        deleteCampaignById,
        updateActiveCampaign,
        resetToDemo,
        campaign,
        activeTab,
        setActiveTab,
        edition,
        setEdition,
        strictMode,
        setStrictMode,
        userRole,
        setUserRole,
        selectedWikiEntryName,
        setSelectedWikiEntryName,
        clearSelectedWikiEntry,
        saveCharacter,
        deleteCharacter,
        saveWorldEntry,
        deleteWorldEntry,
        updateCalendar,
        updateMapData,
        navigateToWikiEntry,
        toast,
        notify
      }}
    >
      {children}
    </CampaignContext.Provider>
  );
}

export function useCampaign() {
  const ctx = useContext(CampaignContext);
  if (!ctx) throw new Error('useCampaign debe usarse dentro de CampaignProvider');
  return ctx;
}