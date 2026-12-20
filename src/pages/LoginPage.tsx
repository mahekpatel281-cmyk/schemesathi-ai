import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, Loader2, AlertCircle, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const { setLanguage } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both your email address and password.');
      return;
    }
    setSubmitting(true);
    try {
      const user = await login(email.trim(), password);
      if (user.preferredLanguage) setLanguage(user.preferredLanguage);
      navigate(user.role === 'ADMIN' && from === '/dashboard' ? '/admin' : from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setError('');
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-5xl items-center justify-center px-4 py-12 sm:px-6">
      <div className="grid w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card md:grid-cols-12">
        <div className="flex flex-col justify-between bg-gradient-to-br from-navy-950 via-navy-900 to-purple-900 p-8 text-white md:col-span-5">
          <div>
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
              <Sparkles className="h-6 w-6 text-cyan-300" />
            </div>
            <h1 className="mt-5 font-display text-2xl font-extrabold leading-tight">
              Welcome back to SchemeSathi AI
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">
              Sign in to access your saved schemes, personalized eligibility checks, document checklists, and multilingual assistant history.
            </p>
          </div>

          <div className="mt-8 space-y-2.5 rounded-2xl bg-white/10 p-4 text-xs ring-1 ring-white/15">
            <p className="font-bold uppercase tracking-wide text-cyan-200">Local Demo Accounts</p>
            <button
              type="button"
              onClick={() => fillDemo('citizen@schemesathi.local', 'Citizen@12345')}
              className="flex w-full items-center justify-between rounded-xl bg-white/10 px-3 py-2 text-left hover:bg-white/20"
            >
              <span>
                <strong>Citizen:</strong> citizen@schemesathi.local
              </span>
              <span className="text-cyan-200">Fill</span>
            </button>
            <button
              type="button"
              onClick={() => fillDemo('admin@schemesathi.local', 'Admin@12345')}
              className="flex w-full items-center justify-between rounded-xl bg-white/10 px-3 py-2 text-left hover:bg-white/20"
            >
              <span>
                <strong>Admin:</strong> admin@schemesathi.local
              </span>
              <span className="text-cyan-200">Fill</span>
            </button>
          </div>
        </div>

        <div className="p-8 md:col-span-7 md:p-10">
          <h2 className="font-display text-2xl font-extrabold text-navy-900">Sign In</h2>
          <p className="mt-1 text-sm text-slate-600">
            New to SchemeSathi AI?{' '}
            <Link to="/register" className="font-bold text-purple-700 hover:underline">
              Create a free citizen account
            </Link>
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label htmlFor="login-email" className="block text-sm font-bold text-navy-900">
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 text-sm text-navy-900 focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
                />
              </div>
            </div>

            <div>
              <label htmlFor="login-password" className="block text-sm font-bold text-navy-900">
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <input
                  id="login-password"
                  type={showPass ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-11 text-sm text-navy-900 focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 text-sm font-extrabold text-white shadow-sm transition hover:bg-purple-700 disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{submitting ? 'Signing in...' : 'Sign In'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
