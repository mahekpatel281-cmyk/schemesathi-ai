import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Search,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Languages,
  ClipboardCheck,
  MessageSquare,
  Mic,
  Users,
  GraduationCap,
  Sprout,
  HeartHandshake,
  Accessibility,
  Briefcase,
  HardHat,
  Wallet,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { HeroCivicIllustration } from '../components/illustrations/CivicIllustration';
import { api } from '../services/api';
import type { SchemeRecord } from '../types/apiTypes';
import { SchemeDbCard } from '../components/schemes/SchemeDbCard';

export const HomePage: React.FC = () => {
  const { language } = useApp();
  const { user } = useAuth();
  const [featured, setFeatured] = useState<SchemeRecord[]>([]);
  const [schemeCount, setSchemeCount] = useState<number>(13);

  useEffect(() => {
    api
      .listSchemes({ verification: 'verified_source' })
      .then((res) => {
        setFeatured(res.schemes.slice(0, 3));
        setSchemeCount(res.total);
      })
      .catch(() => {});
  }, []);

  const beneficiaries = [
    { id: 'women', icon: HeartHandshake, label: { en: 'Women', hi: 'महिलाएं', mr: 'महिला' }, color: 'bg-purple-50 text-purple-700 ring-purple-200' },
    { id: 'senior_citizens', icon: Users, label: { en: 'Senior Citizens', hi: 'वरिष्ठ नागरिक', mr: 'ज्येष्ठ नागरिक' }, color: 'bg-sky-50 text-cyan-800 ring-cyan-200' },
    { id: 'students', icon: GraduationCap, label: { en: 'Students', hi: 'छात्र', mr: 'विद्यार्थी' }, color: 'bg-indigo-50 text-indigo-700 ring-indigo-200' },
    { id: 'daily_wage', icon: HardHat, label: { en: 'Daily Wage Workers', hi: 'दैनिक श्रमिक', mr: 'रोजंदारी कामगार' }, color: 'bg-amber-50 text-amber-800 ring-amber-200' },
    { id: 'farmers', icon: Sprout, label: { en: 'Farmers', hi: 'किसान', mr: 'शेतकरी' }, color: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
    { id: 'disabilities', icon: Accessibility, label: { en: 'Persons with Disabilities', hi: 'दिव्यांगजन', mr: 'दिव्यांग व्यक्ती' }, color: 'bg-blue-50 text-royal-700 ring-blue-200' },
    { id: 'low_income', icon: Wallet, label: { en: 'Low-Income Families', hi: 'कम आय परिवार', mr: 'कमी उत्पन्न कुटुंबे' }, color: 'bg-cyan-50 text-cyan-800 ring-cyan-200' },
    { id: 'small_business', icon: Briefcase, label: { en: 'Small Business Owners', hi: 'लघु व्यवसाय स्वामी', mr: 'लघु व्यावसायिक' }, color: 'bg-violet-50 text-violet-700 ring-violet-200' },
  ];

  const steps = [
    {
      num: '01',
      title: language === 'hi' ? 'अपनी भाषा और प्रोफ़ाइल चुनें' : language === 'mr' ? 'भाषा व प्रोफाइल निवडा' : 'Create Your Profile',
      desc:
        language === 'hi'
          ? 'आयु, राज्य, व्यवसाय और पारिवारिक आय जैसी बुनियादी जानकारी सुरक्षित रूप से दर्ज करें।'
          : language === 'mr'
            ? 'वय, राज्य, व्यवसाय व कौटुंबिक उत्पन्न यांसारखी मूलभूत माहिती सुरक्षितपणे भरा.'
            : 'Share basic non-sensitive details like age, state, occupation, and annual family income.',
    },
    {
      num: '02',
      title: language === 'hi' ? 'पारदर्शी पात्रता जांच करें' : language === 'mr' ? 'पात्रता तपासणी करा' : 'Check Eligibility Rules',
      desc:
        language === 'hi'
          ? 'हमारा नियम-आधारित इंजन आपकी प्रोफ़ाइल की तुलना सरकारी योजना मानदंडों से करके कारण सहित परिणाम देता है।'
          : language === 'mr'
            ? 'आमचे नियम-आधारित इंजिन तुमच्या प्रोफाइलची शासकीय निकषांशी तुलना करून कारणांसह निकाल दाखवते.'
            : 'Compare your profile against stored scheme criteria with clear pass/fail/verify explanations.',
    },
    {
      num: '03',
      title: language === 'hi' ? 'दस्तावेज़ तैयार कर आवेदन करें' : language === 'mr' ? 'कागदपत्रे तयार करून अर्ज करा' : 'Prepare Docs & Apply',
      desc:
        language === 'hi'
          ? 'इंटरैक्टिव चेकलिस्ट पूरी करें और सीधे आधिकारिक .gov.in पोर्टल पर सुरक्षित आवेदन करें।'
          : language === 'mr'
            ? 'चेकलिस्ट पूर्ण करून थेट अधिकृत .gov.in पोर्टलवर सुरक्षितपणे अर्ज सादर करा.'
            : 'Use the saved document checklist and step-by-step guidance to apply on the official .gov.in portal.',
    },
  ];

  const features = [
    {
      icon: Sparkles,
      title: 'Transparent Eligibility Checker',
      desc: 'No guesswork or fake scores — see every matching rule, missing field, and required document clearly.',
      tone: 'bg-purple-50 text-purple-700',
    },
    {
      icon: MessageSquare,
      title: 'Multilingual AI Assistant',
      desc: 'Ask scheme questions in English, Hindi, or Marathi with a live database-connected rule-based fallback.',
      tone: 'bg-cyan-50 text-cyan-700',
    },
    {
      icon: Mic,
      title: 'Voice-First Scheme Search',
      desc: 'Speak in Hindi, Marathi, or English where supported by your browser, with clean manual fallback.',
      tone: 'bg-sky-50 text-royal-700',
    },
    {
      icon: ClipboardCheck,
      title: 'Saved Checklists & Bookmarks',
      desc: 'Bookmark relevant schemes and track which required documents are ready — synced to your account.',
      tone: 'bg-emerald-50 text-emerald-700',
    },
    {
      icon: ShieldAlert,
      title: 'Scam Awareness Checker',
      desc: 'Spot fake OTP demands, UPI fee traps, and non-.gov.in phishing links with our safe message analyzer.',
      tone: 'bg-amber-50 text-amber-700',
    },
    {
      icon: Languages,
      title: 'Accessible by Design',
      desc: 'Adjustable font sizes, high-contrast mode, text-to-speech, keyboard navigation, and mobile-first layout.',
      tone: 'bg-indigo-50 text-indigo-700',
    },
  ];

  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-royal-900 text-white">
        <div className="bg-civic-grid absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-purple-600/20 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wide text-cyan-200 ring-1 ring-white/20">
              <ShieldCheck className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'विश्वसनीय भारतीय नागरिक योजना मंच'
                  : language === 'mr'
                    ? 'विश्वासार्ह भारतीय नागरिक योजना मंच'
                    : 'Indian Digital Public-Service Discovery'}
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {language === 'hi'
                ? 'अपनी भाषा में वे योजनाएं खोजें जिनके आप हकदार हैं।'
                : language === 'mr'
                  ? 'तुमच्या भाषेत तुम्ही पात्र असलेल्या योजना शोधा.'
                  : 'Find the schemes you deserve, in your language.'}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {language === 'hi'
                ? 'SchemeSathi AI भारतीय नागरिकों को हिंदी, मराठी और अंग्रेजी में सरकारी योजनाओं की खोज, पात्रता जांच, दस्तावेज़ चेकलिस्ट और सुरक्षित आवेदन मार्गदर्शन प्रदान करता है।'
                : language === 'mr'
                  ? 'SchemeSathi AI मराठी, हिंदी आणि इंग्रजीमध्ये सरकारी योजनांचा शोध, पात्रता तपासणी, कागदपत्र चेकलिस्ट आणि सुरक्षित अर्ज मार्गदर्शन देते.'
                  : 'Discover Central & State government welfare schemes with transparent eligibility checks, multilingual AI assistance, voice search, document checklists, and verified .gov.in portal links.'}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/find-schemes"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-7 py-3.5 text-base font-extrabold text-navy-950 shadow-lg transition hover:bg-cyan-300"
              >
                <Search className="h-5 w-5" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'योजनाएं खोजें'
                    : language === 'mr'
                      ? 'योजना शोधा'
                      : 'Search Schemes'}
                </span>
              </Link>

              <Link
                to="/results"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 text-base font-bold text-white backdrop-blur transition hover:bg-purple-600/40"
              >
                <Sparkles className="h-5 w-5 text-purple-200" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'पात्रता जांचें'
                    : language === 'mr'
                      ? 'पात्रता तपासा'
                      : 'Check Eligibility'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-xs font-semibold text-slate-300">
                {language === 'hi' ? 'भाषा चुनें:' : language === 'mr' ? 'भाषा निवडा:' : 'Supported Languages:'}
              </span>
              <LanguageSelector variant="dark" />
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs font-semibold text-slate-200 sm:text-sm">
              {[
                `${schemeCount}+ Verified .gov.in Schemes`,
                'No Paid APIs Required',
                'Privacy-First & Free',
              ].map((note) => (
                <div key={note} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroCivicIllustration />
          </div>
        </div>
      </section>

      {/* Beneficiary Categories (All 8 Target Groups) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-purple-700">
              Who We Serve
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
              Browse by Beneficiary Category
            </h2>
          </div>
          <Link to="/find-schemes" className="inline-flex items-center gap-1 text-sm font-bold text-royal-700 hover:underline">
            View all schemes <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {beneficiaries.map((b) => {
            const Icon = b.icon;
            return (
              <Link
                key={b.id}
                to={`/find-schemes?beneficiary=${b.id}`}
                className="hc-surface flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-card transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-card-hover"
              >
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${b.color}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-sm font-bold text-navy-900">
                  {b.label[language] || b.label.en}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-slate-200 bg-sky-50/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-800">
              Simple 3-Step Process
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
              How SchemeSathi AI Works
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.num} className="hc-surface rounded-2xl border border-slate-200 bg-white p-7 shadow-card">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-900 to-purple-700 font-display text-lg font-extrabold text-white">
                  {s.num}
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-navy-900">{s.title}</h3>
                <p className="hc-muted mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-purple-700">
            Built for Every Citizen
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Why SchemeSathi AI?
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="hc-surface rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${f.tone}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-base font-extrabold text-navy-900">{f.title}</h3>
                <p className="hc-muted mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Verified Schemes */}
      {featured.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Verified Official Sources
                </p>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                  Popular Government Schemes
                </h2>
              </div>
              <Link to="/find-schemes" className="inline-flex items-center gap-1 text-sm font-bold text-navy-900 hover:text-purple-700">
                Explore full catalog <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {featured.map((scheme) => (
                <SchemeDbCard key={scheme.id} scheme={scheme} lang={language} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-navy-900 via-royal-900 to-purple-900 p-8 text-white shadow-card md:flex-row md:items-center md:p-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              Stay Safe From Fake Scheme Messages
            </h2>
            <p className="mt-2 text-sm text-slate-200 sm:text-base">
              Received a suspicious SMS or WhatsApp message promising urgent money or asking for OTP? Run a safe, instant rule-based check before clicking anything.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/scam-alert"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-cyan-400 px-6 text-sm font-extrabold text-navy-950 hover:bg-cyan-300"
            >
              <ShieldAlert className="h-4 w-4" /> Check Suspicious Message
            </Link>
            {!user && (
              <Link
                to="/register"
                className="inline-flex min-h-[48px] items-center rounded-xl border border-white/30 bg-white/10 px-6 text-sm font-bold text-white hover:bg-white/20"
              >
                Create Free Account
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
