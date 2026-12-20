import React from 'react';
import { AlertTriangle, Inbox, RefreshCw } from 'lucide-react';

export const LoadingState: React.FC<{ label?: string }> = ({ label = 'Loading...' }) => {
  return (
    <div className="space-y-4" role="status" aria-live="polite" aria-label={label}>
      <div className="flex items-center gap-2 text-sm font-semibold text-royal-700">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-royal-600 border-t-transparent" />
        <span>{label}</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="hc-surface animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
          >
            <div className="h-5 w-2/5 rounded bg-slate-200" />
            <div className="mt-4 h-6 w-4/5 rounded bg-slate-200" />
            <div className="mt-3 space-y-2">
              <div className="h-4 w-full rounded bg-slate-100" />
              <div className="h-4 w-5/6 rounded bg-slate-100" />
            </div>
            <div className="mt-6 h-10 w-full rounded-xl bg-slate-100" />
          </div>
        ))}
      </div>
    </div>
  );
};

export const EmptyState: React.FC<{
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ title, description, actionLabel, onAction }) => {
  return (
    <div className="hc-surface mx-auto max-w-xl rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-card">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-royal-50 text-royal-600">
        <Inbox className="h-7 w-7" aria-hidden="true" />
      </div>
      <h2 className="mt-4 font-display text-xl font-bold text-navy-900">{title}</h2>
      <p className="hc-muted mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-xl bg-royal-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-royal-700"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export const ErrorState: React.FC<{
  title?: string;
  message: string;
  retryLabel?: string;
  onRetry?: () => void;
}> = ({
  title = 'Unable to Load Data',
  message,
  retryLabel = 'Try Again',
  onRetry,
}) => {
  return (
    <div
      role="alert"
      className="hc-surface mx-auto max-w-xl rounded-2xl border border-red-200 bg-red-50/70 p-8 text-center shadow-card"
    >
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-700">
        <AlertTriangle className="h-7 w-7" aria-hidden="true" />
      </div>
      <h2 className="mt-4 font-display text-xl font-bold text-red-900">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-red-800">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-navy-900 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-navy-800"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span>{retryLabel}</span>
        </button>
      )}
    </div>
  );
};
