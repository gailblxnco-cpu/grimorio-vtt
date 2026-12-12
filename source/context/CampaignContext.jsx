import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as dataModule from '../data';
import { TAB_ROUTES } from '../config/navigation';

const CampaignContext = createContext(null);

const BASE_CAMPAIGN =
  dataModule.INITIAL_CAMPAIGN ||
  dataModule.DEMO_CAMPAIGN ||
  dataModule.DEFAULT_CAMPAIGN || {
    worldName: 'La Corona de Valoria',
    title: 'La Corona de Valoria',
    characters: dataModule.INITIAL_CHARACTERS || dataModule.DEMO_CHARACTERS || [],
    worldEntries: dataModule.INITIAL_WORLD_ENTRIES || dataModule.DEMO_WORLD_ENTRIES || [],
    calendar: { year: 1492, month: 'Mirtul', day: 12, hour: 9 },
    hexMap: { scaleMiles: 6, hexes: [] }
  };

const STORAGE_KEYS = {
  USER: 'grimorio_vtt_user_v1',
  CAMPAIGNS: 'grimorio_vtt_campaigns_v1',
  ACTIVE_ID: 'grimorio_vtt_active_campaign_v1'
};

const generateInviteCode = () =>
  `GRM-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

const normalizeCampaign = (raw, index = 0) => ({
  ...BASE_CAMPAIGN,
  ...raw,
  id: raw.id || `camp-${Date.now()}-${index}`,
  title: raw.title || raw.name || 'Crónicas de Valoria',
  startedAt: raw.startedAt || '12/12/2026',
  inviteCode: raw.inviteCode || generateInviteCode(),
  isActive: raw.isActive !== undefined ? raw.isActive : true,
  dmName: raw.dmName || 'Dungeon Master',
  players: Array.isArray(raw.players) ? raw.players : ['Kaelen', 'Lyra']
});

export function CampaignProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [campaigns, setCampaigns] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CAMPAIGNS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map(normalizeCampaign);
        }
      }
    } catch {
      // Fallback a campaña inicial
    }
    return [
      normalizeCampaign({
        ...BASE_CAMPAIGN,
        id: 'camp-default-1',
        title: BASE_CAMPAIGN.title || 'La Corona de Valoria',
        startedAt: '12/12/2026',
        inviteCode: 'VAL-2026',
        isActive: true
      })
    ];
  });

  const [activeCampaignId, setActiveCampaignId] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.ACTIVE_ID) || null;
  });

  const [activeTab, setActiveTab] = useState(TAB_ROUTES.WORLD);
  const [edition, setEdition] = useState('2024');
  const [strictMode, setStrictMode] = useState(true);
  const [userRole, setUserRole] = useState(currentUser?.role || 'dm');
  const [selectedWikiEntryName, setSelectedWikiEntryName] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CAMPAIGNS, JSON.stringify(campaigns));
  }, [campaigns]);

  useEffect(() => {
    if (activeCampaignId) {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_ID, activeCampaignId);
    } else {
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_ID);
    }
  }, [activeCampaignId]);

  const notify = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  };

  const loginUser = ({ name, role = 'player' }) => {
    const cleanName = name.trim();
    if (!cleanName) return;
    const session = {
      id: `usr-${Date.now()}`,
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
    updateActiveCampaign((c) => ({
      ...c,
      worldEntries: BASE_CAMPAIGN.worldEntries || [],
      characters: BASE_CAMPAIGN.characters || [],
      calendar: BASE_CAMPAIGN.calendar || c.calendar,
      hexMap: BASE_CAMPAIGN.hexMap || c.hexMap
    }));
    notify('Datos de ejemplo restaurados en esta campaña.');
  };

  const createCampaign = ({ title, description = '', premade = false }) => {
    const today = new Date().toLocaleDateString('es-MX');
    const newCamp = normalizeCampaign({
      ...(premade ? BASE_CAMPAIGN : { ...BASE_CAMPAIGN, worldEntries: [], characters: [] }),
      id: `camp-${Date.now()}`,
      title: title.trim() || 'Nueva Campaña',
      description,
      startedAt: today,
      inviteCode: generateInviteCode(),
      dmName: currentUser?.name || 'Dungeon Master',
      players: currentUser?.role === 'player' ? [currentUser.name] : [],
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

  const updateHexMap = (hexMap) => {
    updateActiveCampaign((c) => ({ ...c, hexMap }));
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
        updateHexMap,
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