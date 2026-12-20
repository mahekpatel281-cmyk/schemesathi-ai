import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Loader2, Save, ShieldCheck, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { INDIAN_STATES_AND_DISTRICTS } from '../data/indianStates';
import { EDUCATION_OPTIONS, OCCUPATION_OPTIONS } from '../data/categories';

export const ProfilePage: React.FC = () => {
  const { user, profile, saveProfile } = useAuth();
  const { language } = useApp();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(profile?.fullName || user?.name || '');
  const [dateOfBirth, setDateOfBirth] = useState(profile?.dateOfBirth || '');
  const [age, setAge] = useState(profile?.age !== null && profile?.age !== undefined ? String(profile.age) : '');
  const [gender, setGender] = useState(profile?.gender || '');
  const [state, setState] = useState(profile?.state || '');
  const [district, setDistrict] = useState(profile?.district || '');
  const [annualIncome, setAnnualIncome] = useState(
    profile?.annualIncome !== null && profile?.annualIncome !== undefined ? String(profile.annualIncome) : ''
  );
  const [occupation, setOccupation] = useState(profile?.occupation || '');
  const [educationLevel, setEducationLevel] = useState(profile?.educationLevel || '');
  const [socialCategory, setSocialCategory] = useState(profile?.socialCategory || '');
  const [disabilityStatus, setDisabilityStatus] = useState(profile?.disabilityStatus || 'none');
  const [disabilityPercentage, setDisabilityPercentage] = useState(
    profile?.disabilityPercentage !== null && profile?.disabilityPercentage !== undefined
      ? String(profile.disabilityPercentage)
      : ''
  );
  const [maritalStatus, setMaritalStatus] = useState(profile?.maritalStatus || '');

  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (profile) {
      setFullName(profile.fullName || user?.name || '');
      setDateOfBirth(profile.dateOfBirth || '');
      setAge(profile.age !== null && profile.age !== undefined ? String(profile.age) : '');
      setGender(profile.gender || '');
      setState(profile.state || '');
      setDistrict(profile.district || '');
      setAnnualIncome(
        profile.annualIncome !== null && profile.annualIncome !== undefined ? String(profile.annualIncome) : ''
      );
      setOccupation(profile.occupation || '');
      setEducationLevel(profile.educationLevel || '');
      setSocialCategory(profile.socialCategory || '');
      setDisabilityStatus(profile.disabilityStatus || 'none');
      setDisabilityPercentage(
        profile.disabilityPercentage !== null && profile.disabilityPercentage !== undefined
          ? String(profile.disabilityPercentage)
          : ''
      );
      setMaritalStatus(profile.maritalStatus || '');
    }
  }, [profile, user]);

  const districts =
    INDIAN_STATES_AND_DISTRICTS.find((s) => s.state === state)?.districts || [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    setError('');

    try {
      await saveProfile({
        fullName: fullName.trim() || null,
        dateOfBirth: dateOfBirth || null,
        age: age ? Number(age) : null,
        gender: gender || null,
        state: state || null,
        district: district || null,
        annualIncome: annualIncome ? Number(annualIncome) : null,
        occupation: occupation || null,
        educationLevel: educationLevel || null,
        socialCategory: socialCategory || null,
        disabilityStatus: disabilityStatus || 'none',
        disabilityPercentage:
          disabilityStatus !== 'none' && disabilityPercentage ? Number(disabilityPercentage) : null,
        maritalStatus: maritalStatus || null,
      });
      setSavedMsg('Your profile has been saved securely to the database.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-purple-700">
            Citizen Profile
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Manage Your Eligibility Profile
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            We only collect fields useful for matching government schemes. Sensitive IDs like Aadhaar, PAN, or bank numbers are never requested.
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-2xl border border-cyan-200 bg-sky-50 px-4 py-3 text-xs font-medium text-cyan-900">
        <ShieldCheck className="h-4 w-4 shrink-0 text-cyan-700" />
        <span>
          Privacy note: Social category, disability status, and marital status are completely optional.
        </span>
      </div>

      {savedMsg && (
        <div role="status" className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>{savedMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => navigate('/results')}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-800"
          >
            Check Eligibility <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {error && (
        <div role="alert" className="mt-4 flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
          <AlertCircle className="h-4 w-4" />
          <span>{error}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="hc-surface mt-6 space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="prof-name" className="block text-sm font-bold text-navy-900">
              Full Name
            </label>
            <input
              id="prof-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
            />
          </div>

          <div>
            <label htmlFor="prof-gender" className="block text-sm font-bold text-navy-900">
              Gender
            </label>
            <select
              id="prof-gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
            >
              <option value="">Select gender</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
              <option value="prefer_not_to_say">Prefer not to say</option>
            </select>
          </div>

          <div>
            <label htmlFor="prof-dob" className="block text-sm font-bold text-navy-900">
              Date of Birth (optional)
            </label>
            <input
              id="prof-dob"
              type="date"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
            />
          </div>

          <div>
            <label htmlFor="prof-age" className="block text-sm font-bold text-navy-900">
              Age (years)
            </label>
            <input
              id="prof-age"
              type="number"
              min={0}
              max={125}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="e.g. 24 (auto-updated if DOB entered)"
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
            />
          </div>

          <div>
            <label htmlFor="prof-state" className="block text-sm font-bold text-navy-900">
              State / Union Territory
            </label>
            <select
              id="prof-state"
              value={state}
              onChange={(e) => {
                setState(e.target.value);
                setDistrict('');
              }}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
            >
              <option value="">Select state</option>
              {INDIAN_STATES_AND_DISTRICTS.map((s) => (
                <option key={s.state} value={s.state}>
                  {s.state}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prof-district" className="block text-sm font-bold text-navy-900">
              District
            </label>
            {districts.length > 0 && districts[0] !== 'Enter District Manually' ? (
              <select
                id="prof-district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
              >
                <option value="">Select district</option>
                {districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id="prof-district"
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="Enter district"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
              />
            )}
          </div>

          <div>
            <label htmlFor="prof-income" className="block text-sm font-bold text-navy-900">
              Annual Family Income (₹)
            </label>
            <input
              id="prof-income"
              type="number"
              min={0}
              step={1000}
              value={annualIncome}
              onChange={(e) => setAnnualIncome(e.target.value)}
              placeholder="e.g. 250000"
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
            />
          </div>

          <div>
            <label htmlFor="prof-occupation" className="block text-sm font-bold text-navy-900">
              Primary Occupation
            </label>
            <select
              id="prof-occupation"
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
            >
              {OCCUPATION_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label[language] || o.label.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prof-education" className="block text-sm font-bold text-navy-900">
              Education Level
            </label>
            <select
              id="prof-education"
              value={educationLevel}
              onChange={(e) => setEducationLevel(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
            >
              {EDUCATION_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label[language] || o.label.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prof-social" className="block text-sm font-bold text-navy-900">
              Social Category (optional)
            </label>
            <select
              id="prof-social"
              value={socialCategory}
              onChange={(e) => setSocialCategory(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
            >
              <option value="">Prefer not to specify</option>
              <option value="general">General</option>
              <option value="ews">EWS</option>
              <option value="obc">OBC</option>
              <option value="sc">SC</option>
              <option value="st">ST</option>
              <option value="minority">Minority</option>
            </select>
          </div>

          <div>
            <label htmlFor="prof-disability" className="block text-sm font-bold text-navy-900">
              Disability Status (optional)
            </label>
            <select
              id="prof-disability"
              value={disabilityStatus}
              onChange={(e) => setDisabilityStatus(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
            >
              <option value="none">None</option>
              <option value="locomotor">Locomotor disability</option>
              <option value="visual">Visual impairment</option>
              <option value="hearing">Hearing impairment</option>
              <option value="intellectual">Intellectual / developmental</option>
              <option value="multiple">Multiple disabilities</option>
            </select>
          </div>

          {disabilityStatus !== 'none' && (
            <div>
              <label htmlFor="prof-dis-pct" className="block text-sm font-bold text-navy-900">
                Certified Disability Percentage (%)
              </label>
              <input
                id="prof-dis-pct"
                type="number"
                min={0}
                max={100}
                value={disabilityPercentage}
                onChange={(e) => setDisabilityPercentage(e.target.value)}
                placeholder="e.g. 40"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
              />
            </div>
          )}

          <div>
            <label htmlFor="prof-marital" className="block text-sm font-bold text-navy-900">
              Marital Status (optional)
            </label>
            <select
              id="prof-marital"
              value={maritalStatus}
              onChange={(e) => setMaritalStatus(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
            >
              <option value="">Prefer not to specify</option>
              <option value="single">Single</option>
              <option value="married">Married</option>
              <option value="widowed">Widowed</option>
              <option value="divorced">Divorced / Separated</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-navy-900 px-7 text-sm font-extrabold text-white shadow-sm transition hover:bg-purple-700 disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            <span>{saving ? 'Saving...' : 'Save Profile'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
