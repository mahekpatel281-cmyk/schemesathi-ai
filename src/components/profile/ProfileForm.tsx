import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, RotateCcw, ArrowRight, Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { INDIAN_STATES_AND_DISTRICTS } from '../../data/indianStates';
import { DEFAULT_CITIZEN_PROFILE } from '../../services/profileService';
import type {
  CitizenProfile,
  DisabilityStatus,
  GenderOption,
  OccupationType,
} from '../../types';

interface ProfileFormProps {
  onSaved?: (profile: CitizenProfile, navigateToResults: boolean) => void;
  compact?: boolean;
}

interface FormErrors {
  age?: string;
  annualIncome?: string;
  occupation?: string;
  state?: string;
  district?: string;
  disabilityPercentage?: string;
}

const OCCUPATION_OPTIONS: Array<{ value: OccupationType; label: Record<'en' | 'hi' | 'mr', string> }> = [
  { value: '', label: { en: 'Select occupation...', hi: 'व्यवसाय चुनें...', mr: 'व्यवसाय निवडा...' } },
  { value: 'student', label: { en: 'Student', hi: 'छात्र / विद्यार्थी', mr: 'विद्यार्थी' } },
  { value: 'farmer', label: { en: 'Farmer / Cultivator', hi: 'किसान / कृषक', mr: 'शेतकरी' } },
  { value: 'daily_wage', label: { en: 'Daily Wage / Informal Worker', hi: 'दैनिक वेतन श्रमिक', mr: 'रोजंदारी कामगार' } },
  { value: 'self_employed', label: { en: 'Self-Employed / Artisan / MSME', hi: 'स्व-रोजगार / कारीगर', mr: 'स्वयंरोजगार / कारागीर' } },
  { value: 'salaried', label: { en: 'Salaried Employee', hi: 'वेतनभोगी कर्मचारी', mr: 'पगारदार कर्मचारी' } },
  { value: 'homemaker', label: { en: 'Homemaker', hi: 'गृहिणी', mr: 'गृहिणी' } },
  { value: 'unemployed', label: { en: 'Job Seeker / Unemployed', hi: 'रोजगार की तलाश / बेरोजगार', mr: 'बेरोजगार / नोकरी शोधत' } },
  { value: 'senior_retired', label: { en: 'Retired / Senior Citizen', hi: 'सेवानिवृत्त / वरिष्ठ नागरिक', mr: 'निवृत्त / ज्येष्ठ नागरिक' } },
];

const GENDER_OPTIONS: Array<{ value: GenderOption; label: Record<'en' | 'hi' | 'mr', string> }> = [
  { value: 'prefer_not_to_say', label: { en: 'Prefer not to say (Optional)', hi: 'नहीं बताना चाहते (वैकल्पिक)', mr: 'सांगू इच्छित नाही (ऐच्छिक)' } },
  { value: 'female', label: { en: 'Female', hi: 'महिला', mr: 'महिला' } },
  { value: 'male', label: { en: 'Male', hi: 'पुरुष', mr: 'पुरुष' } },
  { value: 'other', label: { en: 'Other / Transgender', hi: 'अन्य / ट्रांसजेंडर', mr: 'इतर / ट्रान्सजेंडर' } },
];

const DISABILITY_OPTIONS: Array<{ value: DisabilityStatus; label: Record<'en' | 'hi' | 'mr', string> }> = [
  { value: 'none', label: { en: 'None', hi: 'कोई नहीं', mr: 'नाही' } },
  { value: 'locomotor', label: { en: 'Locomotor / Mobility Disability', hi: 'चलने-फिरने संबंधी दिव्यांगता', mr: 'अस्थिव्यंग / हालचाल दिव्यांगता' } },
  { value: 'visual', label: { en: 'Visual Impairment / Low Vision', hi: 'दृष्टि बाधित / कम दृष्टि', mr: 'दृष्टीदोष / अंधत्व' } },
  { value: 'hearing', label: { en: 'Hearing / Speech Impairment', hi: 'श्रवण / वाक् बाधित', mr: 'श्रवण / वाचा दोष' } },
  { value: 'intellectual', label: { en: 'Intellectual / Developmental', hi: 'बौद्धिक / विकासात्मक दिव्यांगता', mr: 'बौद्धिक / विकासात्मक दिव्यांगता' } },
  { value: 'multiple', label: { en: 'Multiple Disabilities', hi: 'बहु-दिव्यांगता', mr: 'बहु-दिव्यांगता' } },
];

export const ProfileForm: React.FC<ProfileFormProps> = ({ onSaved, compact = false }) => {
  const { language, t, profile, updateProfile, resetProfile } = useApp();

  const [ageInput, setAgeInput] = useState<string>(profile.age !== null ? String(profile.age) : '');
  const [incomeInput, setIncomeInput] = useState<string>(
    profile.annualIncome !== null ? String(profile.annualIncome) : ''
  );
  const [occupation, setOccupation] = useState<OccupationType>(profile.occupation);
  const [gender, setGender] = useState<GenderOption>(profile.gender || 'prefer_not_to_say');
  const [stateName, setStateName] = useState<string>(profile.state);
  const [district, setDistrict] = useState<string>(profile.district);
  const [disabilityStatus, setDisabilityStatus] = useState<DisabilityStatus>(
    profile.disabilityStatus || 'none'
  );
  const [disabilityPercentage, setDisabilityPercentage] = useState<string>(
    profile.disabilityPercentage !== null && profile.disabilityPercentage !== undefined
      ? String(profile.disabilityPercentage)
      : ''
  );

  const [errors, setErrors] = useState<FormErrors>({});
  const [savedNotice, setSavedNotice] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setAgeInput(profile.age !== null ? String(profile.age) : '');
    setIncomeInput(profile.annualIncome !== null ? String(profile.annualIncome) : '');
    setOccupation(profile.occupation);
    setGender(profile.gender || 'prefer_not_to_say');
    setStateName(profile.state);
    setDistrict(profile.district);
    setDisabilityStatus(profile.disabilityStatus || 'none');
    setDisabilityPercentage(
      profile.disabilityPercentage !== null && profile.disabilityPercentage !== undefined
        ? String(profile.disabilityPercentage)
        : ''
    );
  }, [profile]);

  const selectedStateEntry = INDIAN_STATES_AND_DISTRICTS.find((s) => s.state === stateName);
  const districtChoices = selectedStateEntry ? selectedStateEntry.districts : [];

  const validate = (): { valid: boolean; parsed?: CitizenProfile } => {
    const nextErrors: FormErrors = {};

    const trimmedAge = ageInput.trim();
    const parsedAge = trimmedAge === '' ? NaN : Number(trimmedAge);
    if (trimmedAge === '' || Number.isNaN(parsedAge) || !Number.isInteger(parsedAge) || parsedAge < 0 || parsedAge > 120) {
      nextErrors.age = 'Please enter a valid whole age between 0 and 120.';
    }

    const trimmedIncome = incomeInput.trim();
    const parsedIncome = trimmedIncome === '' ? NaN : Number(trimmedIncome);
    if (trimmedIncome === '' || Number.isNaN(parsedIncome) || parsedIncome < 0 || parsedIncome > 100000000) {
      nextErrors.annualIncome = 'Please enter a valid annual family income (0 or higher in INR).';
    }

    if (!occupation) {
      nextErrors.occupation = 'Please select your primary occupation.';
    }

    if (!stateName.trim()) {
      nextErrors.state = 'Please select your State or Union Territory.';
    }

    if (!district.trim() || district.trim().length < 2) {
      nextErrors.district = 'Please select or enter your District (at least 2 characters).';
    }

    let parsedDisPct: number | null = null;
    if (disabilityStatus !== 'none' && disabilityPercentage.trim() !== '') {
      const pct = Number(disabilityPercentage.trim());
      if (Number.isNaN(pct) || pct < 1 || pct > 100) {
        nextErrors.disabilityPercentage = 'Disability percentage must be between 1 and 100.';
      } else {
        parsedDisPct = Math.round(pct);
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return { valid: false };
    }

    return {
      valid: true,
      parsed: {
        age: parsedAge,
        annualIncome: Math.round(parsedIncome),
        occupation,
        gender,
        state: stateName.trim(),
        district: district.trim(),
        disabilityStatus,
        disabilityPercentage: parsedDisPct,
      },
    };
  };

  const handleSave = async (navigateToResults: boolean) => {
    setSavedNotice(false);
    const result = validate();
    if (!result.valid || !result.parsed) return;

    setSubmitting(true);
    try {
      const saved = await updateProfile(result.parsed);
      setSavedNotice(true);
      onSaved?.(saved, navigateToResults);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    resetProfile();
    setAgeInput('');
    setIncomeInput('');
    setOccupation(DEFAULT_CITIZEN_PROFILE.occupation);
    setGender('prefer_not_to_say');
    setStateName('');
    setDistrict('');
    setDisabilityStatus('none');
    setDisabilityPercentage('');
    setErrors({});
    setSavedNotice(false);
  };

  const errorList = Object.values(errors).filter(Boolean);

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        void handleSave(true);
      }}
      className="space-y-6"
    >
      {errorList.length > 0 && (
        <div
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
            <div>
              <p className="font-bold">{t.profile.validationSummary}</p>
              <ul className="mt-1 list-disc pl-5">
                {errorList.map((msg, i) => (
                  <li key={i}>{msg}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {savedNotice && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2.5 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm font-semibold text-emerald-900"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          <span>{t.profile.savedBanner}</span>
        </div>
      )}

      <div className={`grid gap-5 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        {/* Age */}
        <div>
          <label htmlFor="profile-age" className="block text-sm font-bold text-navy-900">
            {t.profile.ageLabel} <span className="text-red-600">*</span>
          </label>
          <input
            id="profile-age"
            type="number"
            min={0}
            max={120}
            inputMode="numeric"
            value={ageInput}
            onChange={(e) => setAgeInput(e.target.value)}
            placeholder={t.profile.agePlaceholder}
            aria-invalid={Boolean(errors.age)}
            className={`mt-1.5 w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-base text-slate-900 shadow-sm transition ${
              errors.age ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-300'
            }`}
          />
          {errors.age && <p className="mt-1 text-xs font-semibold text-red-600">{errors.age}</p>}
        </div>

        {/* Annual Family Income */}
        <div>
          <label htmlFor="profile-income" className="block text-sm font-bold text-navy-900">
            {t.profile.incomeLabel} <span className="text-red-600">*</span>
          </label>
          <input
            id="profile-income"
            type="number"
            min={0}
            step={1000}
            inputMode="numeric"
            value={incomeInput}
            onChange={(e) => setIncomeInput(e.target.value)}
            placeholder={t.profile.incomePlaceholder}
            aria-invalid={Boolean(errors.annualIncome)}
            className={`mt-1.5 w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-base text-slate-900 shadow-sm transition ${
              errors.annualIncome ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-300'
            }`}
          />
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {[100000, 250000, 500000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setIncomeInput(String(preset))}
                className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-royal-50 hover:text-royal-700"
              >
                ₹{preset.toLocaleString('en-IN')}
              </button>
            ))}
          </div>
          {errors.annualIncome && (
            <p className="mt-1 text-xs font-semibold text-red-600">{errors.annualIncome}</p>
          )}
        </div>

        {/* Occupation */}
        <div>
          <label htmlFor="profile-occupation" className="block text-sm font-bold text-navy-900">
            {t.profile.occupationLabel} <span className="text-red-600">*</span>
          </label>
          <select
            id="profile-occupation"
            value={occupation}
            onChange={(e) => setOccupation(e.target.value as OccupationType)}
            aria-invalid={Boolean(errors.occupation)}
            className={`mt-1.5 w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-base text-slate-900 shadow-sm ${
              errors.occupation ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-300'
            }`}
          >
            {OCCUPATION_OPTIONS.map((opt) => (
              <option key={opt.value || 'empty'} value={opt.value}>
                {opt.label[language]}
              </option>
            ))}
          </select>
          {errors.occupation && (
            <p className="mt-1 text-xs font-semibold text-red-600">{errors.occupation}</p>
          )}
        </div>

        {/* Gender (Optional) */}
        <div>
          <label htmlFor="profile-gender" className="block text-sm font-bold text-navy-900">
            {t.profile.genderLabel}
          </label>
          <select
            id="profile-gender"
            value={gender}
            onChange={(e) => setGender(e.target.value as GenderOption)}
            className="mt-1.5 w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 shadow-sm"
          >
            {GENDER_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label[language]}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-slate-500">{t.profile.genderOptionalHint}</p>
        </div>

        {/* State */}
        <div>
          <label htmlFor="profile-state" className="block text-sm font-bold text-navy-900">
            {t.profile.stateLabel} <span className="text-red-600">*</span>
          </label>
          <select
            id="profile-state"
            value={stateName}
            onChange={(e) => {
              setStateName(e.target.value);
              setDistrict('');
            }}
            aria-invalid={Boolean(errors.state)}
            className={`mt-1.5 w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-base text-slate-900 shadow-sm ${
              errors.state ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-300'
            }`}
          >
            <option value="">Select State / UT...</option>
            {INDIAN_STATES_AND_DISTRICTS.map((item) => (
              <option key={item.state} value={item.state}>
                {item.state}
              </option>
            ))}
          </select>
          {errors.state && <p className="mt-1 text-xs font-semibold text-red-600">{errors.state}</p>}
        </div>

        {/* District */}
        <div>
          <label htmlFor="profile-district" className="block text-sm font-bold text-navy-900">
            {t.profile.districtLabel} <span className="text-red-600">*</span>
          </label>
          {districtChoices.length > 0 && stateName !== 'Other State / Union Territory' ? (
            <select
              id="profile-district"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              aria-invalid={Boolean(errors.district)}
              className={`mt-1.5 w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-base text-slate-900 shadow-sm ${
                errors.district ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-300'
              }`}
            >
              <option value="">{t.profile.districtPlaceholder}</option>
              {districtChoices.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          ) : (
            <input
              id="profile-district"
              type="text"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder={t.profile.districtPlaceholder}
              aria-invalid={Boolean(errors.district)}
              className={`mt-1.5 w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-base text-slate-900 shadow-sm ${
                errors.district ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-300'
              }`}
            />
          )}
          {errors.district && (
            <p className="mt-1 text-xs font-semibold text-red-600">{errors.district}</p>
          )}
        </div>

        {/* Disability Status */}
        <div>
          <label htmlFor="profile-disability" className="block text-sm font-bold text-navy-900">
            {t.profile.disabilityLabel}
          </label>
          <select
            id="profile-disability"
            value={disabilityStatus}
            onChange={(e) => setDisabilityStatus(e.target.value as DisabilityStatus)}
            className="mt-1.5 w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 shadow-sm"
          >
            {DISABILITY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label[language]}
              </option>
            ))}
          </select>
        </div>

        {/* Disability Percentage (shown if disability selected) */}
        {disabilityStatus !== 'none' && (
          <div>
            <label htmlFor="profile-disability-pct" className="block text-sm font-bold text-navy-900">
              {t.profile.disabilityPercentLabel}
            </label>
            <input
              id="profile-disability-pct"
              type="number"
              min={1}
              max={100}
              value={disabilityPercentage}
              onChange={(e) => setDisabilityPercentage(e.target.value)}
              placeholder="e.g. 40"
              aria-invalid={Boolean(errors.disabilityPercentage)}
              className={`mt-1.5 w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-base text-slate-900 shadow-sm ${
                errors.disabilityPercentage
                  ? 'border-red-500 ring-1 ring-red-500'
                  : 'border-slate-300'
              }`}
            />
            {errors.disabilityPercentage && (
              <p className="mt-1 text-xs font-semibold text-red-600">
                {errors.disabilityPercentage}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-royal-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-royal-700 disabled:opacity-60"
        >
          <span>{t.profile.saveAndCheckBtn}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          disabled={submitting}
          onClick={() => void handleSave(false)}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-navy-200 bg-navy-50 px-5 py-3 text-sm font-bold text-navy-900 transition hover:bg-navy-100 disabled:opacity-60"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>{t.profile.saveOnlyBtn}</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>{t.profile.resetBtn}</span>
        </button>
      </div>
    </form>
  );
};
