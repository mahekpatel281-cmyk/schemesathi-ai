import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, getStoredToken, setStoredToken } from '../services/api';
import type { Lang, SchemeRecord, UserAccount, UserProfileData } from '../types/apiTypes';

interface AuthContextValue {
  user: UserAccount | null;
  profile: UserProfileData | null;
  savedIds: Set<string>;
  savedSchemes: Array<{ id: string; schemeId: string; savedAt: string; scheme: SchemeRecord }>;
  recentlyViewed: Array<{ schemeId: string; viewedAt: string; scheme: SchemeRecord }>;
  checklistMap: Record<string, { schemeId: string; documentId: string; checked: boolean; updatedAt: string }>;
  loading: boolean;
  login: (email: string, password: string) => Promise<UserAccount>;
  register: (name: string, email: string, password: string, preferredLanguage?: Lang) => Promise<UserAccount>;
  logout: () => Promise<void>;
  refreshUserData: () => Promise<void>;
  saveProfile: (data: Partial<UserProfileData>) => Promise<UserProfileData>;
  toggleSavedScheme: (schemeId: string) => Promise<boolean>;
  toggleChecklistDoc: (schemeId: string, documentId: string, checked: boolean) => Promise<void>;
  syncLanguagePreference: (lang: Lang) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserAccount | null>(null);
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [savedSchemes, setSavedSchemes] = useState<
    Array<{ id: string; schemeId: string; savedAt: string; scheme: SchemeRecord }>
  >([]);
  const [recentlyViewed, setRecentlyViewed] = useState<
    Array<{ schemeId: string; viewedAt: string; scheme: SchemeRecord }>
  >([]);
  const [checklistMap, setChecklistMap] = useState<
    Record<string, { schemeId: string; documentId: string; checked: boolean; updatedAt: string }>
  >({});
  const [loading, setLoading] = useState(true);

  const loadAuthenticatedCollections = useCallback(async () => {
    try {
      const [savedRes, recentRes, checkRes] = await Promise.all([
        api.getSavedSchemes(),
        api.getRecentlyViewed(),
        api.getChecklists(),
      ]);
      setSavedSchemes(savedRes.savedSchemes || []);
      setRecentlyViewed(recentRes.recentlyViewed || []);
      setChecklistMap(checkRes.map || {});
    } catch {
      // leave collections unchanged on transient failure
    }
  }, []);

  const refreshUserData = useCallback(async () => {
    try {
      const meRes = await api.me();
      setUser(meRes.user);
      setProfile(meRes.profile);
      await loadAuthenticatedCollections();
    } catch {
      setUser(null);
      setProfile(null);
      setSavedSchemes([]);
      setRecentlyViewed([]);
      setChecklistMap({});
      setStoredToken(null);
    }
  }, [loadAuthenticatedCollections]);

  useEffect(() => {
    let active = true;
    const init = async () => {
      if (!getStoredToken()) {
        try {
          const meRes = await api.me();
          if (!active) return;
          setUser(meRes.user);
          setProfile(meRes.profile);
          await loadAuthenticatedCollections();
        } catch {
          if (active) setUser(null);
        } finally {
          if (active) setLoading(false);
        }
        return;
      }
      try {
        const meRes = await api.me();
        if (!active) return;
        setUser(meRes.user);
        setProfile(meRes.profile);
        await loadAuthenticatedCollections();
      } catch {
        setStoredToken(null);
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    };
    init();
    return () => {
      active = false;
    };
  }, [loadAuthenticatedCollections]);

  const login = useCallback(
    async (email: string, password: string) => {
      const res = await api.login({ email, password });
      setStoredToken(res.token);
      setUser(res.user);
      setProfile(res.profile);
      await loadAuthenticatedCollections();
      return res.user;
    },
    [loadAuthenticatedCollections]
  );

  const register = useCallback(
    async (name: string, email: string, password: string, preferredLanguage: Lang = 'en') => {
      const res = await api.register({ name, email, password, preferredLanguage });
      setStoredToken(res.token);
      setUser(res.user);
      setProfile(res.profile);
      await loadAuthenticatedCollections();
      return res.user;
    },
    [loadAuthenticatedCollections]
  );

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } catch {
      // ignore network error on logout
    }
    setStoredToken(null);
    setUser(null);
    setProfile(null);
    setSavedSchemes([]);
    setRecentlyViewed([]);
    setChecklistMap({});
  }, []);

  const saveProfile = useCallback(async (data: Partial<UserProfileData>) => {
    const res = await api.updateProfile(data);
    setProfile(res.profile);
    if (res.profile.fullName) {
      setUser((prev) => (prev ? { ...prev, name: res.profile.fullName || prev.name } : prev));
    }
    return res.profile;
  }, []);

  const toggleSavedScheme = useCallback(
    async (schemeId: string) => {
      const alreadySaved = savedSchemes.some((s) => s.schemeId === schemeId);
      if (alreadySaved) {
        await api.removeSavedScheme(schemeId);
        setSavedSchemes((prev) => prev.filter((s) => s.schemeId !== schemeId));
        return false;
      } else {
        await api.saveScheme(schemeId);
        const refreshed = await api.getSavedSchemes();
        setSavedSchemes(refreshed.savedSchemes || []);
        return true;
      }
    },
    [savedSchemes]
  );

  const toggleChecklistDoc = useCallback(
    async (schemeId: string, documentId: string, checked: boolean) => {
      const res = await api.setChecklistItem(schemeId, documentId, checked);
      setChecklistMap((prev) => ({
        ...prev,
        [`${schemeId}::${documentId}`]: res.item,
      }));
    },
    []
  );

  const syncLanguagePreference = useCallback(
    async (lang: Lang) => {
      if (!user) return;
      try {
        const res = await api.updatePreferences(lang);
        setUser(res.user);
      } catch {
        // non-blocking
      }
    },
    [user]
  );

  const savedIds = useMemo(() => new Set(savedSchemes.map((s) => s.schemeId)), [savedSchemes]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      profile,
      savedIds,
      savedSchemes,
      recentlyViewed,
      checklistMap,
      loading,
      login,
      register,
      logout,
      refreshUserData,
      saveProfile,
      toggleSavedScheme,
      toggleChecklistDoc,
      syncLanguagePreference,
    }),
    [
      user,
      profile,
      savedIds,
      savedSchemes,
      recentlyViewed,
      checklistMap,
      loading,
      login,
      register,
      logout,
      refreshUserData,
      saveProfile,
      toggleSavedScheme,
      toggleChecklistDoc,
      syncLanguagePreference,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
