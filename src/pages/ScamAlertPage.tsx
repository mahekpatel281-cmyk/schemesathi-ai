import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Loader2,
  Lock,
  IndianRupee,
  Globe,
  Phone,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import type { ScamAnalysisResult } from '../types/apiTypes';

export const ScamAlertPage: React.FC = () => {
  const { language } = useApp();
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScamAnalysisResult | null>(null);
  const [error, setError] = useState('');

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 5) {
      setError('Please paste a message of at least 5 characters.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await api.checkScamMessage({ message: text, language });
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to analyze message.');
    } finally {
      setLoading(false);
    }
  };

  const tips = [
    {
      icon: Lock,
      title: 'Never Share OTPs or Passwords',
      desc: 'No government officer, bank, or scheme portal will ever call or message asking for your OTP, ATM PIN, UPI PIN, or password.',
    },
    {
      icon: IndianRupee,
      title: 'Beware of Upfront Fee Demands',
      desc: 'Genuine government welfare schemes do not charge "processing fees", "release charges", or UPI transfers to personal numbers.',
    },
    {
      icon: Globe,
      title: 'Verify Official .gov.in / .nic.in Domains',
      desc: 'Always check the URL ends in .gov.in or .nic.in. Fraudsters use lookalike domains like .xyz, .top, .online, or shortened bit.ly links.',
    },
    {
      icon: Phone,
      title: 'Report Cyber Fraud Immediately',
      desc: 'Call India’s National Cyber Crime Helpline 1930 or report suspicious messages at https://cybercrime.gov.in.',
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3.5 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
          <ShieldAlert className="h-4 w-4" />
          <span>Citizen Safety Center</span>
        </div>
        <h1 className="mt-3 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Scam Awareness & Message Checker
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-slate-600">
          Learn how to identify fake government scheme messages and run a safe, rule-based warning check on suspicious SMS, WhatsApp, or email text.
        </p>
      </div>

      {/* Analyzer */}
      <section className="hc-surface rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <h2 className="font-display text-lg font-extrabold text-navy-900">
          Check a Suspicious Message
        </h2>
        <p className="mt-1 text-xs text-slate-600">
          Paste the text below (do not include your own OTPs, passwords, or bank account numbers).
        </p>

        <form onSubmit={handleAnalyze} className="mt-4 space-y-4">
          <textarea
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste an SMS, WhatsApp forward, or email claiming government scheme money..."
            aria-label="Suspicious message text"
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 p-4 text-sm text-navy-900 focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
          />

          {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  setText(
                    'Congratulations! Urgent last 2 hours to claim ₹5,000 PM Yojana bonus. Pay ₹499 registration fee via UPI on pm-yojana-claim.xyz and share your OTP.'
                  )
                }
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Try sample scam
              </button>
              <button
                type="button"
                onClick={() =>
                  setText(
                    'Check your beneficiary status for PM-KISAN officially at https://pmkisan.gov.in without paying any fee.'
                  )
                }
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Try sample official notice
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-navy-900 px-6 text-sm font-extrabold text-white hover:bg-purple-700 disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4 text-cyan-300" />}
              <span>{loading ? 'Analyzing...' : 'Analyze Message'}</span>
            </button>
          </div>
        </form>

        {result && (
          <div
            role="status"
            className={`mt-6 rounded-2xl border p-5 ${
              result.verdict === 'likely_scam'
                ? 'border-red-300 bg-red-50'
                : result.verdict === 'suspicious'
                  ? 'border-amber-300 bg-amber-50'
                  : 'border-emerald-300 bg-emerald-50'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {result.verdict === 'likely_scam' ? (
                  <XCircle className="h-6 w-6 text-red-600" />
                ) : result.verdict === 'suspicious' ? (
                  <AlertTriangle className="h-6 w-6 text-amber-600" />
                ) : (
                  <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                )}
                <h3 className="font-display text-lg font-extrabold text-navy-900">
                  {result.verdict === 'likely_scam'
                    ? 'Likely Fraud / Scam Message'
                    : result.verdict === 'suspicious'
                      ? 'Suspicious Indicators Found'
                      : 'Low Risk Indicators'}
                </h3>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-navy-900 ring-1 ring-slate-200">
                Risk Score: {result.riskScore} / 100
              </span>
            </div>

            <p className="mt-2 text-sm text-slate-800">{result.summary}</p>

            {result.findings.length > 0 && (
              <ul className="mt-4 space-y-2 text-xs font-medium text-slate-800">
                {result.findings.map((f) => (
                  <li key={f.id} className="flex items-start gap-2 rounded-xl bg-white/80 p-3 ring-1 ring-slate-200/70">
                    <AlertTriangle
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        f.severity === 'high' ? 'text-red-600' : 'text-amber-600'
                      }`}
                    />
                    <span>{f.message}</span>
                  </li>
                ))}
              </ul>
            )}

            <p className="mt-4 text-[11px] font-medium text-slate-600">{result.disclaimer}</p>
          </div>
        )}
      </section>

      {/* Education Grid */}
      <section className="grid gap-5 sm:grid-cols-2">
        {tips.map((t) => {
          const Icon = t.icon;
          return (
            <div key={t.title} className="hc-surface rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-cyan-300">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-base font-extrabold text-navy-900">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.desc}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
};
