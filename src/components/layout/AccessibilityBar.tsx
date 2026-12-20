import React from 'react';
import { Contrast, Volume2, VolumeX, Type } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LanguageSelector } from '../common/LanguageSelector';
import type { FontScale } from '../../types';

export const AccessibilityBar: React.FC = () => {
  const {
    t,
    fontScale,
    setFontScale,
    highContrast,
    setHighContrast,
    isSpeaking,
    speechSupported,
    speakText,
    stopSpeaking,
  } = useApp();

  const handleReadAloud = () => {
    if (isSpeaking) {
      stopSpeaking();
      return;
    }
    const mainEl = document.getElementById('main-content');
    const textToRead = mainEl?.innerText?.slice(0, 1400) || t.home.heroTitle;
    speakText(textToRead);
  };

  const scales: Array<{ value: FontScale; label: string; aria: string }> = [
    { value: 'normal', label: t.a11y.normal, aria: 'Normal text size' },
    { value: 'large', label: t.a11y.large, aria: 'Large text size' },
    { value: 'xlarge', label: t.a11y.xlarge, aria: 'Extra large text size' },
  ];

  return (
    <div
      className="no-print border-b border-navy-800/30 bg-navy-950 text-slate-100"
      role="region"
      aria-label="Accessibility and language controls"
    >
      <a href="#main-content" className="skip-link">
        {t.a11y.skipToContent}
      </a>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <span className="inline-block h-2 w-2 rounded-full bg-saffron-400" aria-hidden="true" />
          <span className="font-medium tracking-wide">{t.brandTagline}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Font Scale Controls */}
          <div className="flex items-center gap-1 rounded-lg bg-navy-900/90 p-1 ring-1 ring-white/10">
            <span className="flex items-center gap-1 px-1.5 text-xs text-slate-300">
              <Type className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">{t.a11y.textSize}:</span>
            </span>
            {scales.map((item) => {
              const active = fontScale === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFontScale(item.value)}
                  aria-label={item.aria}
                  aria-pressed={active}
                  className={`min-h-[30px] min-w-[32px] rounded px-2 text-xs font-bold transition ${
                    active
                      ? 'bg-royal-600 text-white shadow-sm'
                      : 'text-slate-200 hover:bg-navy-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* High Contrast Toggle */}
          <button
            type="button"
            onClick={() => setHighContrast(!highContrast)}
            aria-pressed={highContrast}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ring-1 ${
              highContrast
                ? 'bg-saffron-500 text-navy-950 ring-saffron-300'
                : 'bg-navy-900/90 text-slate-200 ring-white/10 hover:bg-navy-800'
            }`}
          >
            <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.a11y.highContrast}</span>
          </button>

          {/* Read Aloud */}
          <button
            type="button"
            onClick={handleReadAloud}
            disabled={!speechSupported}
            title={!speechSupported ? t.a11y.voiceUnsupported : t.a11y.readPage}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ring-1 ${
              isSpeaking
                ? 'bg-saffron-500 text-navy-950 ring-saffron-300'
                : 'bg-navy-900/90 text-slate-200 ring-white/10 hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-50'
            }`}
          >
            {isSpeaking ? (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{isSpeaking ? t.a11y.stopReading : t.a11y.readPage}</span>
          </button>

          {/* Compact Language Switcher */}
          <LanguageSelector variant="dark" compact />
        </div>
      </div>
    </div>
  );
};
