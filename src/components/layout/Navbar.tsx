import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  LogOut,
  User,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { LanguageSelector } from '../common/LanguageSelector';

export const Navbar: React.FC = () => {
  const { language } = useApp();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    {
      to: '/find-schemes',
      label: language === 'hi' ? 'योजनाएं खोजें' : language === 'mr' ? 'योजना शोधा' : 'Schemes',
    },
    {
      to: '/results',
      label: language === 'hi' ? 'पात्रता जांच' : language === 'mr' ? 'पात्रता तपासा' : 'Eligibility',
    },
    {
      to: '/assistant',
      label: language === 'hi' ? 'AI सहायक' : language === 'mr' ? 'AI मदतनीस' : 'AI Assistant',
    },
    {
      to: '/checklist',
      label: language === 'hi' ? 'दस्तावेज़' : language === 'mr' ? 'कागदपत्रे' : 'Checklists',
    },
    {
      to: '/scam-alert',
      label: language === 'hi' ? 'धोखाधड़ी सतर्कता' : language === 'mr' ? 'फसवणूक सतर्कता' : 'Scam Alert',
    },
  ];

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      {/* Subtle civic gradient bar (navy -> purple -> cyan) */}
      <div className="h-1 w-full bg-gradient-to-r from-navy-900 via-purple-600 to-cyan-500" />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg py-1 transition hover:opacity-95"
          aria-label="SchemeSathi AI Home"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-navy-900 via-royal-800 to-cyan-700 text-white shadow-sm">
            <Sparkles className="h-5 w-5 text-cyan-200" aria-hidden="true" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="font-display text-lg font-extrabold tracking-tight text-navy-900">
                SchemeSathi
              </span>
              <span className="rounded-md bg-purple-100 px-1.5 py-0.5 text-[11px] font-bold text-purple-700 ring-1 ring-purple-200">
                AI
              </span>
            </div>
            <p className="hidden text-[10px] font-semibold uppercase tracking-wide text-slate-500 sm:block">
              {language === 'hi'
                ? 'नागरिक योजना मंच'
                : language === 'mr'
                  ? 'नागरिक योजना मंच'
                  : 'Digital Public Service'}
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `inline-flex min-h-[38px] items-center whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-sky-50 text-navy-900 ring-1 ring-cyan-200'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          {user && (
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-purple-50 text-purple-700 ring-1 ring-purple-200'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
                }`
              }
            >
              <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
              <span>{language === 'hi' ? 'डैशबोर्ड' : language === 'mr' ? 'डॅशबोर्ड' : 'Dashboard'}</span>
            </NavLink>
          )}
          {user?.role === 'ADMIN' && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-navy-900 text-white'
                    : 'text-navy-900 hover:bg-navy-50'
                }`
              }
            >
              <ShieldCheck className="h-4 w-4 text-cyan-500" aria-hidden="true" />
              <span>Admin</span>
            </NavLink>
          )}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <div className="hidden xl:block">
            <LanguageSelector variant="light" compact />
          </div>

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                to="/profile"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-navy-900 hover:border-cyan-300"
              >
                <User className="h-4 w-4 text-purple-600" aria-hidden="true" />
                <span className="max-w-[110px] truncate">{user.name.split(' ')[0]}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                title="Sign out"
                aria-label="Sign out"
                className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                to="/login"
                className="inline-flex min-h-[38px] items-center rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-navy-900 transition hover:bg-slate-50"
              >
                {language === 'hi' ? 'लॉगिन' : language === 'mr' ? 'लॉगिन' : 'Sign In'}
              </Link>
              <Link
                to="/register"
                className="inline-flex min-h-[38px] items-center rounded-xl bg-navy-900 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-purple-700"
              >
                {language === 'hi' ? 'पंजीकरण' : language === 'mr' ? 'नोंदणी' : 'Register'}
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy-900 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden" aria-label="Mobile navigation">
          <div className="mb-3 flex justify-center">
            <LanguageSelector variant="light" />
          </div>
          <div className="grid gap-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-xl px-4 text-sm font-semibold ${
                    isActive ? 'bg-navy-900 text-white' : 'text-slate-800 hover:bg-slate-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center gap-2 rounded-xl bg-purple-50 px-4 text-sm font-bold text-purple-800"
                >
                  <LayoutDashboard className="h-4 w-4" /> Dashboard
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-sm font-semibold text-navy-900 hover:bg-slate-100"
                >
                  <User className="h-4 w-4" /> Profile ({user.name})
                </Link>
                {user.role === 'ADMIN' && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center gap-2 rounded-xl bg-cyan-50 px-4 text-sm font-bold text-cyan-800"
                  >
                    <ShieldCheck className="h-4 w-4" /> Admin Console
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-1 flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 text-sm font-bold text-red-700"
                >
                  <LogOut className="h-4 w-4" /> Sign Out
                </button>
              </>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 text-sm font-bold text-navy-900"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-center rounded-xl bg-navy-900 text-sm font-bold text-white"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};
