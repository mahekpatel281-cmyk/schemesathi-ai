import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { LANGUAGE_LABELS, TRANSLATIONS, type TranslationDictionary } from '../i18n/translations';
import {
  loadChecklistState,
  resetChecklistState,
  toggleChecklistItem,
} from '../services/checklistService';
import {
  clearCitizenProfile,
  loadLocalProfile,
  saveCitizenProfile,
} from '../services/profileService';
import type {
  ChecklistItemState,
  CitizenProfile,
  FontScale,
  LanguageCode,
} from '../types';

interface AppContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationDictionary;
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
  isSpeaking: boolean;
  speechSupported: boolean;
  speakText: (text: string) => void;
  stopSpeaking: () => void;
  profile: CitizenProfile;
  updateProfile: (next: CitizenProfile) => Promise<CitizenProfile>;
  resetProfile: () => void;
  checklist: Record<string, ChecklistItemState>;
  setChecklistChecked: (schemeId: string, documentId: string, checked: boolean) => Promise<void>;
  resetChecklist: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const LANG_STORAGE_KEY = 'schemesathi_lang_v1';
const FONT_STORAGE_KEY = 'schemesathi_font_scale_v1';
const CONTRAST_STORAGE_KEY = 'schemesathi_contrast_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'hi' || saved === 'mr' || saved === 'en' ? saved : 'en';
  });

  const [fontScale, setFontScaleState] = useState<FontScale>(() => {
    const saved = localStorage.getItem(FONT_STORAGE_KEY);
    return saved === 'large' || saved === 'xlarge' || saved === 'normal' ? saved : 'normal';
  });

  const [highContrast, setHighContrastState] = useState<boolean>(() => {
    return localStorage.getItem(CONTRAST_STORAGE_KEY) === 'true';
  });

  const [profile, setProfile] = useState<CitizenProfile>(() => loadLocalProfile());
  const [checklist, setChecklist] = useState<Record<string, ChecklistItemState>>(() =>
    loadChecklistState()
  );
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

  useEffect(() => {
    localStorage.setItem(LANG_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem(FONT_STORAGE_KEY, fontScale);
    document.documentElement.dataset.fontScale = fontScale;
  }, [fontScale]);

  useEffect(() => {
    localStorage.setItem(CONTRAST_STORAGE_KEY, String(highContrast));
    document.documentElement.dataset.contrast = highContrast ? 'high' : 'standard';
  }, [highContrast]);

  useEffect(() => {
    return () => {
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speechSupported]);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    if (speechSupported) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const setFontScale = (scale: FontScale) => setFontScaleState(scale);
  const setHighContrast = (enabled: boolean) => setHighContrastState(enabled);

  const stopSpeaking = () => {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const speakText = (text: string) => {
    if (!speechSupported || !text.trim()) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = LANGUAGE_LABELS[language].locale;
    utterance.rate = 0.95;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const updateProfile = async (next: CitizenProfile) => {
    const saved = await saveCitizenProfile(next);
    setProfile(saved);
    return saved;
  };

  const resetProfile = () => {
    const cleared = clearCitizenProfile();
    setProfile(cleared);
  };

  const setChecklistChecked = async (schemeId: string, documentId: string, checked: boolean) => {
    const updated = await toggleChecklistItem(schemeId, documentId, checked);
    setChecklist(updated);
  };

  const resetChecklist = () => {
    setChecklist(resetChecklistState());
  };

  const value = useMemo<AppContextValue>(
    () => ({
      language,
      setLanguage,
      t: TRANSLATIONS[language],
      fontScale,
      setFontScale,
      highContrast,
      setHighContrast,
      isSpeaking,
      speechSupported,
      speakText,
      stopSpeaking,
      profile,
      updateProfile,
      resetProfile,
      checklist,
      setChecklistChecked,
      resetChecklist,
    }),
    [language, fontScale, highContrast, isSpeaking, speechSupported, profile, checklist]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
