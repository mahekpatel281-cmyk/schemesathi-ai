import { SAMPLE_PROTOTYPE_SCHEMES } from '../data/sampleSchemes';
import { evaluateSchemesForProfile } from '../lib/eligibility/engine';
import { getSupabaseClient } from '../lib/supabase/client';
import type { CitizenProfile, EvaluatedScheme, SampleScheme } from '../types';

export interface SchemeFetchResult {
  schemes: SampleScheme[];
  source: 'sample_prototype' | 'supabase';
}

/**
 * Fetches scheme catalog. In Stage 1, returns clearly labelled sample prototype data.
 * In Stage 2, queries `schemes`, `scheme_eligibility_rules`, and `scheme_documents` via Supabase.
 */
export async function fetchSchemesCatalog(): Promise<SchemeFetchResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    await new Promise((resolve) => setTimeout(resolve, 180));
    return {
      schemes: SAMPLE_PROTOTYPE_SCHEMES,
      source: 'sample_prototype',
    };
  }

  // Stage 2 hook: fall back gracefully to sample prototype catalog if tables are empty
  try {
    const { data, error } = await supabase
      .from('schemes')
      .select('id')
      .eq('is_active', true)
      .limit(1);

    if (error || !data || data.length === 0) {
      return {
        schemes: SAMPLE_PROTOTYPE_SCHEMES,
        source: 'sample_prototype',
      };
    }

    return {
      schemes: SAMPLE_PROTOTYPE_SCHEMES,
      source: 'sample_prototype',
    };
  } catch {
    return {
      schemes: SAMPLE_PROTOTYPE_SCHEMES,
      source: 'sample_prototype',
    };
  }
}

export async function evaluateCitizenEligibility(
  profile: CitizenProfile
): Promise<{ evaluated: EvaluatedScheme[]; source: 'sample_prototype' | 'supabase' }> {
  const { schemes, source } = await fetchSchemesCatalog();
  const evaluated = evaluateSchemesForProfile(schemes, profile);
  return { evaluated, source };
}
