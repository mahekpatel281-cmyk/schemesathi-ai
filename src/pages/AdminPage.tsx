import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Plus,
  Pencil,
  Trash2,
  Users,
  Database,
  CheckCircle2,
  X,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { api } from '../services/api';
import type { SchemeRecord, UserAccount } from '../types/apiTypes';
import { CATEGORY_OPTIONS } from '../data/categories';
import { INDIAN_STATES_AND_DISTRICTS } from '../data/indianStates';

type AdminUserRow = UserAccount & {
  state?: string | null;
  occupation?: string | null;
  savedCount: number;
  checklistCount: number;
  chatCount: number;
};

const EMPTY_FORM = {
  code: '',
  titleEn: '',
  shortDescEn: '',
  benefitEn: '',
  authorityEn: 'Government of India',
  category: 'education',
  level: 'CENTRAL' as 'CENTRAL' | 'STATE',
  stateName: '',
  officialSourceName: 'myScheme Official Portal',
  officialSourceUrl: 'https://www.myscheme.gov.in',
  officialApplyUrl: 'https://www.myscheme.gov.in',
  verificationStatus: 'admin_draft' as 'verified_source' | 'admin_draft' | 'sample_unverified',
  isPublished: true,
  minAge: '',
  maxAge: '',
  maxAnnualIncome: '',
  allowedOccupations: '',
  beneficiaryTypes: '',
  requiresDisability: false,
};

export const AdminPage: React.FC = () => {
  const [tab, setTab] = useState<'schemes' | 'users'>('schemes');
  const [stats, setStats] = useState({
    totalSchemes: 0,
    publishedSchemes: 0,
    verifiedSchemes: 0,
    totalUsers: 0,
    savedCount: 0,
    chatCount: 0,
  });
  const [schemes, setSchemes] = useState<SchemeRecord[]>([]);
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadAll = async () => {
    setLoading(true);
    setError('');
    try {
      const [st, sc, us] = await Promise.all([
        api.adminStats(),
        api.adminSchemes(),
        api.adminUsers(),
      ]);
      setStats(st.stats);
      setSchemes(sc.schemes);
      setUsers(us.users);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load admin console data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (s: SchemeRecord) => {
    setEditingId(s.id);
    setForm({
      code: s.code,
      titleEn: s.title.en || '',
      shortDescEn: s.shortDescription.en || '',
      benefitEn: s.benefitSummary.en || '',
      authorityEn: s.administeringAuthority.en || '',
      category: s.category,
      level: s.level || 'CENTRAL',
      stateName: s.stateName || '',
      officialSourceName: s.officialSourceName || '',
      officialSourceUrl: s.officialSourceUrl || '',
      officialApplyUrl: s.officialApplyUrl || '',
      verificationStatus: s.verificationStatus,
      isPublished: s.isPublished,
      minAge: s.rules?.minAge !== undefined && s.rules?.minAge !== null ? String(s.rules.minAge) : '',
      maxAge: s.rules?.maxAge !== undefined && s.rules?.maxAge !== null ? String(s.rules.maxAge) : '',
      maxAnnualIncome:
        s.rules?.maxAnnualIncome !== undefined && s.rules?.maxAnnualIncome !== null
          ? String(s.rules.maxAnnualIncome)
          : '',
      allowedOccupations: (s.rules?.allowedOccupations || []).join(', '),
      beneficiaryTypes: (s.beneficiaryTypes || []).join(', '),
      requiresDisability: Boolean(s.rules?.requiresDisability),
    });
    setModalOpen(true);
  };

  const handleSaveScheme = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      code: form.code.trim(),
      title: form.titleEn.trim(),
      shortDescription: form.shortDescEn.trim(),
      detailedDescription: form.shortDescEn.trim(),
      benefitSummary: form.benefitEn.trim(),
      administeringAuthority: form.authorityEn.trim(),
      ruleSummary: form.shortDescEn.trim(),
      category: form.category,
      level: form.level,
      stateName: form.level === 'STATE' ? form.stateName || null : null,
      beneficiaryTypes: form.beneficiaryTypes
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean),
      officialSourceName: form.officialSourceName.trim(),
      officialSourceUrl: form.officialSourceUrl.trim(),
      officialApplyUrl: form.officialApplyUrl.trim(),
      verificationStatus: form.verificationStatus,
      isPublished: form.isPublished,
      rules: {
        minAge: form.minAge ? Number(form.minAge) : null,
        maxAge: form.maxAge ? Number(form.maxAge) : null,
        maxAnnualIncome: form.maxAnnualIncome ? Number(form.maxAnnualIncome) : null,
        allowedOccupations: form.allowedOccupations
          .split(',')
          .map((v) => v.trim())
          .filter(Boolean),
        requiresDisability: form.requiresDisability,
        eligibleStates: form.level === 'STATE' && form.stateName ? [form.stateName] : ['ALL'],
      },
    };

    try {
      if (editingId) {
        await api.adminUpdateScheme(editingId, payload);
      } else {
        await api.adminCreateScheme(payload);
      }
      setModalOpen(false);
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save scheme.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (s: SchemeRecord) => {
    if (!window.confirm(`Delete scheme "${s.title.en}" (${s.code})? This cannot be undone.`)) return;
    try {
      await api.adminDeleteScheme(s.id);
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-2 text-sm text-slate-600">
        <Loader2 className="h-5 w-5 animate-spin text-royal-600" /> Loading Admin Console...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-3 py-1 text-xs font-bold text-cyan-300">
            <ShieldCheck className="h-3.5 w-3.5" /> Role-Protected Admin Console
          </div>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Manage Schemes & Registered Users
          </h1>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-navy-900 px-5 text-sm font-extrabold text-white hover:bg-purple-700"
        >
          <Plus className="h-4 w-4" /> Add Scheme
        </button>
      </div>

      {error && (
        <div role="alert" className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: 'Total Schemes', value: stats.totalSchemes },
          { label: 'Published', value: stats.publishedSchemes },
          { label: 'Verified Official', value: stats.verifiedSchemes },
          { label: 'Registered Users', value: stats.totalUsers },
          { label: 'Saved Bookmarks', value: stats.savedCount },
          { label: 'Assistant Messages', value: stats.chatCount },
        ].map((st) => (
          <div key={st.label} className="hc-surface rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
            <p className="text-[11px] font-bold uppercase text-slate-500">{st.label}</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-navy-900">{st.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('schemes')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold ${
            tab === 'schemes' ? 'bg-navy-900 text-white' : 'border border-slate-200 bg-white text-slate-700'
          }`}
        >
          <Database className="h-4 w-4" /> Schemes ({schemes.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('users')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold ${
            tab === 'users' ? 'bg-navy-900 text-white' : 'border border-slate-200 bg-white text-slate-700'
          }`}
        >
          <Users className="h-4 w-4" /> Users ({users.length})
        </button>
      </div>

      {/* Schemes Table */}
      {tab === 'schemes' ? (
        <div className="hc-surface overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-card">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Scheme Title</th>
                <th className="px-4 py-3">Level</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Published</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {schemes.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-navy-900">{s.code}</td>
                  <td className="px-4 py-3 font-semibold text-navy-900">{s.title.en}</td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    {s.level === 'STATE' ? `STATE (${s.stateName || ''})` : 'CENTRAL'}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        s.verificationStatus === 'verified_source'
                          ? 'bg-emerald-50 text-emerald-700'
                          : s.verificationStatus === 'sample_unverified'
                            ? 'bg-amber-50 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {s.verificationStatus === 'verified_source' && <CheckCircle2 className="h-3 w-3" />}
                      {s.verificationStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs font-bold">
                    {s.isPublished ? (
                      <span className="text-emerald-700">Yes</span>
                    ) : (
                      <span className="text-slate-400">Draft</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(s)}
                        aria-label={`Edit ${s.code}`}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-sky-50 hover:text-royal-700"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(s)}
                        aria-label={`Delete ${s.code}`}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="hc-surface overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-card">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">State</th>
                <th className="px-4 py-3">Saved</th>
                <th className="px-4 py-3">Checklists</th>
                <th className="px-4 py-3">Chats</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-bold text-navy-900">{u.name}</td>
                  <td className="px-4 py-3 text-xs text-slate-600">{u.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        u.role === 'ADMIN' ? 'bg-purple-100 text-purple-800' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">{u.state || '—'}</td>
                  <td className="px-4 py-3 text-xs font-bold">{u.savedCount}</td>
                  <td className="px-4 py-3 text-xs font-bold">{u.checklistCount}</td>
                  <td className="px-4 py-3 text-xs font-bold">{u.chatCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-display text-xl font-extrabold text-navy-900">
                {editingId ? 'Edit Scheme & Eligibility Rules' : 'Add New Scheme'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveScheme} className="mt-4 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-bold text-navy-900">Scheme Code *</label>
                  <input
                    required
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                    placeholder="e.g. MH-SCHEME-01"
                    className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-navy-900">Category *</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                  >
                    {CATEGORY_OPTIONS.filter((c) => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.id}>{c.label.en}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-navy-900">Title (English) *</label>
                <input
                  required
                  value={form.titleEn}
                  onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                  className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-navy-900">Short Description *</label>
                <textarea
                  required
                  rows={2}
                  value={form.shortDescEn}
                  onChange={(e) => setForm({ ...form, shortDescEn: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 p-2.5 text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-navy-900">Benefits Summary *</label>
                <input
                  required
                  value={form.benefitEn}
                  onChange={(e) => setForm({ ...form, benefitEn: e.target.value })}
                  className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-bold text-navy-900">Level</label>
                  <select
                    value={form.level}
                    onChange={(e) => setForm({ ...form, level: e.target.value as 'CENTRAL' | 'STATE' })}
                    className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                  >
                    <option value="CENTRAL">CENTRAL</option>
                    <option value="STATE">STATE</option>
                  </select>
                </div>

                {form.level === 'STATE' && (
                  <div>
                    <label className="text-xs font-bold text-navy-900">State</label>
                    <select
                      value={form.stateName}
                      onChange={(e) => setForm({ ...form, stateName: e.target.value })}
                      className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                    >
                      <option value="">Select state</option>
                      {INDIAN_STATES_AND_DISTRICTS.filter((s) => !s.state.startsWith('Other')).map((s) => (
                        <option key={s.state} value={s.state}>{s.state}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="text-xs font-bold text-navy-900">Verification Status</label>
                  <select
                    value={form.verificationStatus}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        verificationStatus: e.target.value as 'verified_source' | 'admin_draft' | 'sample_unverified',
                      })
                    }
                    className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                  >
                    <option value="verified_source">Verified Official</option>
                    <option value="admin_draft">Admin Draft</option>
                    <option value="sample_unverified">Sample / Unverified</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-bold text-navy-900">Min Age</label>
                  <input
                    type="number"
                    value={form.minAge}
                    onChange={(e) => setForm({ ...form, minAge: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-navy-900">Max Age</label>
                  <input
                    type="number"
                    value={form.maxAge}
                    onChange={(e) => setForm({ ...form, maxAge: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-navy-900">Max Annual Income (₹)</label>
                  <input
                    type="number"
                    value={form.maxAnnualIncome}
                    onChange={(e) => setForm({ ...form, maxAnnualIncome: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-bold text-navy-900">Official Source URL *</label>
                  <input
                    required
                    type="url"
                    value={form.officialSourceUrl}
                    onChange={(e) => setForm({ ...form, officialSourceUrl: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-navy-900">Official Apply URL *</label>
                  <input
                    required
                    type="url"
                    value={form.officialApplyUrl}
                    onChange={(e) => setForm({ ...form, officialApplyUrl: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-bold text-navy-900">Allowed Occupations (comma separated)</label>
                  <input
                    value={form.allowedOccupations}
                    onChange={(e) => setForm({ ...form, allowedOccupations: e.target.value })}
                    placeholder="e.g. student, farmer"
                    className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-navy-900">Beneficiary Tags (comma separated)</label>
                  <input
                    value={form.beneficiaryTypes}
                    onChange={(e) => setForm({ ...form, beneficiaryTypes: e.target.value })}
                    placeholder="e.g. women, low_income"
                    className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-1 text-sm">
                <label className="inline-flex items-center gap-2 font-semibold">
                  <input
                    type="checkbox"
                    checked={form.isPublished}
                    onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                  />
                  Published (visible to citizens)
                </label>
                <label className="inline-flex items-center gap-2 font-semibold">
                  <input
                    type="checkbox"
                    checked={form.requiresDisability}
                    onChange={(e) => setForm({ ...form, requiresDisability: e.target.checked })}
                  />
                  Requires disability status
                </label>
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-2.5 text-sm font-extrabold text-white hover:bg-purple-700 disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editingId ? 'Save Changes' : 'Create Scheme'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
