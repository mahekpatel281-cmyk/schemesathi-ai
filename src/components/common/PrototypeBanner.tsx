import React, { useState } from 'react';
import { Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const PrototypeBanner: React.FC = () => {
  const { t } = useApp();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="note"
      aria-label={t.prototypeBanner.title}
      className="no-print border-b border-saffron-200 bg-saffron-50/90 text-navy-950"
    >
      <div className="mx-auto flex max-w-7xl items-start justify-between gap-3 px-4 py-2.5 sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-start gap-2.5 sm:items-center">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-saffron-700 sm:mt-0" aria-hidden="true" />
          <p className="text-xs leading-relaxed sm:text-sm">
            <strong className="font-bold text-saffron-700">{t.prototypeBanner.title}: </strong>
            <span className="text-slate-700">{t.prototypeBanner.description}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss prototype notice"
          className="inline-flex min-h-[32px] min-w-[32px] shrink-0 items-center justify-center rounded-lg text-slate-600 transition hover:bg-saffron-100 hover:text-navy-900"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
