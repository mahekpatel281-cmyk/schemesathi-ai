import { getSupabaseClient } from '../lib/supabase/client';
import type { ChecklistItemState } from '../types';

const CHECKLIST_STORAGE_KEY = 'schemesathi_document_checklist_v1';

export function loadChecklistState(): Record<string, ChecklistItemState> {
  try {
    const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, ChecklistItemState>;
  } catch {
    return {};
  }
}

export function buildChecklistKey(schemeId: string, documentId: string): string {
  return `${schemeId}::${documentId}`;
}

export async function toggleChecklistItem(
  schemeId: string,
  documentId: string,
  checked: boolean
): Promise<Record<string, ChecklistItemState>> {
  const current = loadChecklistState();
  const key = buildChecklistKey(schemeId, documentId);
  const updated: Record<string, ChecklistItemState> = {
    ...current,
    [key]: {
      schemeId,
      documentId,
      checked,
      updatedAt: new Date().toISOString(),
    },
  };

  localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(updated));

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        await supabase.from('user_document_checklists').upsert({
          user_id: user.id,
          scheme_id: schemeId,
          document_key: documentId,
          is_completed: checked,
          updated_at: new Date().toISOString(),
        });
      }
    } catch {
      // Non-blocking fallback
    }
  }

  return updated;
}

export function resetChecklistState(): Record<string, ChecklistItemState> {
  localStorage.removeItem(CHECKLIST_STORAGE_KEY);
  return {};
}
