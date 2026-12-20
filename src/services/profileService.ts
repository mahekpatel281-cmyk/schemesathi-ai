import { getSupabaseClient } from '../lib/supabase/client';
import type { CitizenProfile } from '../types';

const PROFILE_STORAGE_KEY = 'schemesathi_citizen_profile_v1';

export const DEFAULT_CITIZEN_PROFILE: CitizenProfile = {
  age: null,
  annualIncome: null,
  occupation: '',
  gender: 'prefer_not_to_say',
  state: '',
  district: '',
  disabilityStatus: 'none',
  disabilityPercentage: null,
};

export function loadLocalProfile(): CitizenProfile {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_CITIZEN_PROFILE;
    const parsed = JSON.parse(raw) as Partial<CitizenProfile>;
    return {
      ...DEFAULT_CITIZEN_PROFILE,
      ...parsed,
    };
  } catch {
    return DEFAULT_CITIZEN_PROFILE;
  }
}

export async function saveCitizenProfile(profile: CitizenProfile): Promise<CitizenProfile> {
  const normalized: CitizenProfile = {
    ...profile,
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(normalized));

  const supabase = getSupabaseClient();
  if (supabase) {
    // Stage 2: persist to `citizen_profiles` when authenticated session is active
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        await supabase.from('citizen_profiles').upsert({
          user_id: user.id,
          age: normalized.age,
          annual_income: normalized.annualIncome,
          occupation: normalized.occupation,
          gender: normalized.gender,
          state: normalized.state,
          district: normalized.district,
          disability_status: normalized.disabilityStatus,
          disability_percentage: normalized.disabilityPercentage ?? null,
          updated_at: normalized.updatedAt,
        });
      }
    } catch {
      // Local persistence already succeeded; Stage 2 sync stays non-blocking
    }
  }

  return normalized;
}

export function clearCitizenProfile(): CitizenProfile {
  localStorage.removeItem(PROFILE_STORAGE_KEY);
  return DEFAULT_CITIZEN_PROFILE;
}

export function isProfileSubstantiallyFilled(profile: CitizenProfile): boolean {
  return (
    profile.age !== null ||
    profile.annualIncome !== null ||
    Boolean(profile.occupation) ||
    Boolean(profile.state)
  );
}
