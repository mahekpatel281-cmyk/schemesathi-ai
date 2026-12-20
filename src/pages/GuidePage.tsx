import React, { useState } from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  ChevronDown,
  GlobeLock,
  AlertTriangle,
  SearchCheck,
  Building2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface DomainCheckResult {
  validFormat: boolean;
  isOfficialSuffix: boolean;
  isHttps: boolean;
  hostname: string;
  message: string;
}

function inspectGovernmentUrl(raw: string): DomainCheckResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      validFormat: false,
      isOfficialSuffix: false,
      isHttps: false,
      hostname: '',
      message: 'Please enter a website URL to inspect.',
    };
  }

  try {
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(normalized);
    const host = url.hostname.toLowerCase();
    const isHttps = url.protocol === 'https:';
    const isOfficialSuffix = host.endsWith('.gov.in') || host.endsWith('.nic.in');

    if (isOfficialSuffix && isHttps) {
      return {
        validFormat: true,
        isOfficialSuffix: true,
        isHttps: true,
        hostname: host,
        message: `"${host}" uses HTTPS and an official Indian government domain suffix (.gov.in / .nic.in). Always double-check spelling before entering personal details.`,
      };
    }

    if (isOfficialSuffix && !isHttps) {
      return {
        validFormat: true,
        isOfficialSuffix: true,
        isHttps: false,
        hostname: host,
        message: `"${host}" has a .gov.in / .nic.in suffix, but the link uses insecure HTTP instead of HTTPS. Avoid submitting sensitive data unless HTTPS is active.`,
      };
    }

    return {
      validFormat: true,
      isOfficialSuffix: false,
      isHttps,
      hostname: host,
      message: `Caution: "${host}" does NOT end in .gov.in or .nic.in. Do not share Aadhaar, bank details, or OTP unless you independently confirm it with your local government office.`,
    };
  } catch {
    return {
      validFormat: false,
      isOfficialSuffix: false,
      isHttps: false,
      hostname: '',
      message: 'That does not look like a valid website address. Check for typos and try again.',
    };
  }
}

export const GuidePage: React.FC = () => {
  const { t } = useApp();
  const [openStep, setOpenStep] = useState<number>(0);
  const [urlInput, setUrlInput] = useState('');
  const [checkResult, setCheckResult] = useState<DomainCheckResult | null>(null);

  const handleCheckDomain = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckResult(inspectGovernmentUrl(urlInput));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-royal-50 px-3 py-1 text-xs font-bold text-royal-800 ring-1 ring-royal-200">
          <GlobeLock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Citizen Safety & Readiness</span>
        </span>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
          {t.guide.title}
        </h1>
        <p className="hc-muted mt-1.5 max-w-3xl text-sm text-slate-600 sm:text-base">
          {t.guide.subtitle}
        </p>
      </div>

      {/* Step-by-step Application Instructions */}
      <section className="mt-10" aria-labelledby="guide-steps-heading">
        <h2 id="guide-steps-heading" className="font-display text-xl font-extrabold text-navy-900">
          {t.guide.stepsTitle}
        </h2>

        <div className="mt-4 space-y-3">
          {t.guide.steps.map((step, idx) => {
            const isOpen = openStep === idx;
            return (
              <div
                key={step.title}
                className="hc-surface overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenStep(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-slate-50"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-900 font-display text-sm font-extrabold text-saffron-400">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-navy-900 sm:text-lg">
                        {step.title}
                      </h3>
                      <p className="hc-muted mt-1 text-sm text-slate-600">{step.summary}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/70 px-6 py-4">
                    <ul className="space-y-2.5">
                      {step.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Official Application Links & Domain Verification */}
      <section
        className="hc-surface mt-12 rounded-3xl border border-royal-200 bg-gradient-to-br from-royal-50/80 to-white p-6 shadow-card sm:p-8"
        aria-labelledby="guide-portals-heading"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-royal-600 text-white">
            <Building2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="guide-portals-heading"
              className="font-display text-xl font-extrabold text-navy-900"
            >
              {t.guide.portalsTitle}
            </h2>
            <p className="hc-muted mt-1.5 text-sm leading-relaxed text-slate-700">
              {t.guide.portalsSubtitle}
            </p>
          </div>
        </div>

        {/* Sample reference architecture cards (no fabricated URLs) */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            {
              title: 'Central Welfare & Ministry Portals',
              tag: 'Sample Reference Category',
              guidance:
                'Look for official Ministry portals ending strictly in .gov.in or .nic.in. Stage 2 will connect verified directory records from Supabase.',
            },
            {
              title: 'State e-District & Welfare Portals',
              tag: 'Sample Reference Category',
              guidance:
                'Each Indian State/UT hosts income, domicile, and pension applications on its official state .gov.in portal.',
            },
            {
              title: 'In-Person Common Service Centres (CSC)',
              tag: 'Offline Assisted Channel',
              guidance:
                'Senior citizens and citizens needing form assistance can visit an authorized CSC / Maha-e-Seva / e-Mitra center with original documents.',
            },
          ].map((channel) => (
            <div
              key={channel.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <span className="inline-flex rounded-lg bg-saffron-100 px-2.5 py-1 text-[11px] font-bold text-saffron-800">
                {channel.tag}
              </span>
              <h3 className="mt-3 font-display text-base font-bold text-navy-900">
                {channel.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{channel.guidance}</p>
            </div>
          ))}
        </div>

        {/* Interactive Official Domain Format Checker */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-navy-900">
            <SearchCheck className="h-5 w-5 text-royal-600" aria-hidden="true" />
            <span>{t.guide.domainCheckerTitle}</span>
          </h3>
          <form onSubmit={handleCheckDomain} className="mt-3 flex flex-col gap-2.5 sm:flex-row">
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder={t.guide.domainCheckerPlaceholder}
              aria-label={t.guide.domainCheckerTitle}
              className="min-h-[46px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-900 focus:bg-white"
            />
            <button
              type="submit"
              className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-800"
            >
              {t.guide.domainCheckerBtn}
            </button>
          </form>

          {checkResult && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-3 rounded-xl border p-3.5 text-xs font-semibold leading-relaxed sm:text-sm ${
                checkResult.isOfficialSuffix && checkResult.isHttps
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : 'border-saffron-300 bg-saffron-50 text-saffron-900'
              }`}
            >
              {checkResult.message}
            </div>
          )}

          <p className="mt-3 text-xs text-slate-500">{t.guide.portalsDisclaimer}</p>
        </div>
      </section>

      {/* Scam Prevention Section */}
      <section className="mt-12" aria-labelledby="scam-prevention-heading">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-100 text-red-700">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="scam-prevention-heading"
              className="font-display text-xl font-extrabold text-navy-900"
            >
              {t.guide.scamTitle}
            </h2>
            <p className="hc-muted mt-1 text-sm text-slate-600">{t.guide.scamSubtitle}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {t.guide.scamRedFlags.map((flag) => (
            <div
              key={flag.title}
              className="hc-surface rounded-2xl border border-red-200 bg-white p-6 shadow-card"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-bold text-navy-900">{flag.title}</h3>
                  <p className="hc-muted mt-1.5 text-sm leading-relaxed text-slate-600">
                    {flag.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
