import React from 'react';
import { Globe } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LANGUAGE_LABELS } from '../../i18n/translations';
import type { LanguageCode } from '../../types';

interface LanguageSelectorProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

const LANGUAGES: LanguageCode[] = ['en', 'hi', 'mr'];

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  variant = 'light',
  compact = false,
}) => {
  const { language, setLanguage } = useApp();

  return (
    <div
      role="group"
      aria-label="Select language"
      className={`inline-flex items-center gap-1 rounded-xl p-1 ${
        variant === 'dark'
          ? 'bg-navy-900/90 ring-1 ring-white/10'
          : 'bg-white shadow-sm ring-1 ring-slate-200'
      }`}
    >
      {!compact && (
        <span className="flex items-center gap-1.5 px-2 text-xs font-semibold text-slate-600">
          <Globe className="h-4 w-4 text-royal-600" aria-hidden="true" />
        </span>
      )}
      {LANGUAGES.map((code) => {
        const active = language === code;
        const label = compact ? LANGUAGE_LABELS[code].short : LANGUAGE_LABELS[code].native;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLanguage(code)}
            aria-pressed={active}
            className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-bold transition sm:px-3 ${
              active
                ? variant === 'dark'
                  ? 'bg-royal-600 text-white shadow-sm'
                  : 'bg-navy-900 text-white shadow-sm'
                : variant === 'dark'
                ? 'text-slate-200 hover:bg-navy-800'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
};
