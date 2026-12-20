import React from 'react';
import { Link } from 'react-router-dom';
import { Target, AlertOctagon, Layers, ArrowRight, Database, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AboutPage: React.FC = () => {
  const { t } = useApp();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero */}
      <div className="rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-royal-900 p-8 text-white shadow-xl sm:p-12">
        <span className="inline-flex rounded-full bg-saffron-500/20 px-3.5 py-1 text-xs font-bold text-saffron-300 ring-1 ring-saffron-400/40">
          Civic Tech • Stage 1 Prototype
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">{t.about.title}</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
          {t.about.subtitle}
        </p>
      </div>

      {/* Project Objective */}
      <section className="hc-surface mt-10 rounded-3xl border border-slate-200 bg-white p-7 shadow-card sm:p-9">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-royal-50 text-royal-700 ring-1 ring-royal-200">
            <Target className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-navy-900 sm:text-2xl">
              {t.about.objectiveTitle}
            </h2>
            <p className="hc-muted mt-3 text-base leading-relaxed text-slate-700">
              {t.about.objectiveBody}
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="mt-12" aria-labelledby="problem-heading">
        <div className="flex items-center gap-3">
          <AlertOctagon className="h-6 w-6 text-saffron-600" aria-hidden="true" />
          <h2 id="problem-heading" className="font-display text-2xl font-extrabold text-navy-900">
            {t.about.problemTitle}
          </h2>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {t.about.problemPoints.map((point) => (
            <div
              key={point.title}
              className="hc-surface rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
            >
              <h3 className="font-display text-lg font-bold text-navy-900">{point.title}</h3>
              <p className="hc-muted mt-2 text-sm leading-relaxed text-slate-600">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SDG 4, SDG 8, SDG 10 */}
      <section className="mt-12" aria-labelledby="about-sdg-heading">
        <h2
          id="about-sdg-heading"
          className="font-display text-2xl font-extrabold text-navy-900"
        >
          {t.about.sdgSectionTitle}
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {t.home.sdgs.map((sdg) => (
            <div
              key={sdg.code}
              className="hc-surface flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-card"
            >
              <div>
                <span className="inline-flex rounded-xl bg-navy-900 px-3.5 py-1.5 text-xs font-extrabold tracking-wider text-saffron-400">
                  {sdg.code}
                </span>
                <h3 className="mt-4 font-display text-xl font-extrabold text-navy-900">
                  {sdg.title}
                </h3>
                <p className="hc-muted mt-2.5 text-sm leading-relaxed text-slate-600">
                  {sdg.description}
                </p>
              </div>
              <div className="mt-6 border-t border-slate-100 pt-4 text-xs font-bold text-royal-700">
                UN 2030 Agenda Alignment
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture Readiness */}
      <section className="hc-surface mt-12 rounded-3xl border border-royal-200 bg-royal-50/60 p-7 shadow-card sm:p-9">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-white">
            <Layers className="h-6 w-6 text-saffron-400" aria-hidden="true" />
          </div>
          <div className="flex-1">
            <h2 className="font-display text-xl font-extrabold text-navy-900 sm:text-2xl">
              {t.about.architectureTitle}
            </h2>
            <p className="hc-muted mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
              {t.about.architectureBody}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-2.5 rounded-xl bg-white p-4 ring-1 ring-slate-200">
                <Database className="mt-0.5 h-5 w-5 shrink-0 text-royal-600" aria-hidden="true" />
                <div className="text-xs text-slate-700">
                  <p className="font-bold text-navy-900">Supabase Schema & RLS Ready</p>
                  <p className="mt-0.5">
                    Includes citizen_profiles, schemes, scheme_eligibility_rules, and
                    user_document_checklists tables.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl bg-white p-4 ring-1 ring-slate-200">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <div className="text-xs text-slate-700">
                  <p className="font-bold text-navy-900">Zero Fabricated Claims</p>
                  <p className="mt-0.5">
                    Stage 1 uses clearly labelled sample prototype schemes and directs citizens to
                    verify live rules on .gov.in / .nic.in portals.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/find-schemes"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-800"
              >
                <span>{t.home.ctaFindSchemes}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/results"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-navy-900 hover:bg-slate-50"
              >
                <span>{t.nav.results}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
