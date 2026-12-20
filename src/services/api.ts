import type {
  AssistantMessage,
  EligibilityResultItem,
  Lang,
  ScamAnalysisResult,
  SchemeRecord,
  UserAccount,
  UserProfileData,
} from '../types/apiTypes';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const TOKEN_KEY = 'schemesathi_auth_token';

export function getStoredToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    credentials: 'include',
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(data?.error || `Request failed (${res.status})`, res.status);
  }
  return data as T;
}

export const api = {
  // Health
  health: () =>
    request<{ status: string; database: string; schemes: number; aiProviderMode: string }>(
      '/api/health'
    ),

  // Auth
  register: (payload: {
    name: string;
    email: string;
    password: string;
    preferredLanguage?: Lang;
  }) =>
    request<{ token: string; user: UserAccount; profile: UserProfileData }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: { email: string; password: string }) =>
    request<{ token: string; user: UserAccount; profile: UserProfileData }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  logout: () => request<{ ok: boolean }>('/api/auth/logout', { method: 'POST' }),

  me: () => request<{ user: UserAccount; profile: UserProfileData | null }>('/api/auth/me'),

  // Profile & Preferences
  getProfile: () => request<{ profile: UserProfileData }>('/api/profile'),
  updateProfile: (profile: Partial<UserProfileData>) =>
    request<{ profile: UserProfileData }>('/api/profile', {
      method: 'PUT',
      body: JSON.stringify(profile),
    }),
  updatePreferences: (preferredLanguage: Lang) =>
    request<{ user: UserAccount }>('/api/profile/preferences', {
      method: 'PATCH',
      body: JSON.stringify({ preferredLanguage }),
    }),

  // Schemes
  listSchemes: (params?: {
    q?: string;
    state?: string;
    category?: string;
    beneficiary?: string;
    level?: string;
    verification?: string;
  }) => {
    const qs = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v && v !== 'all') qs.set(k, v);
      });
    }
    const query = qs.toString();
    return request<{ schemes: SchemeRecord[]; total: number }>(
      `/api/schemes${query ? `?${query}` : ''}`
    );
  },

  getScheme: (idOrSlug: string) =>
    request<{ scheme: SchemeRecord }>(`/api/schemes/${encodeURIComponent(idOrSlug)}`),

  // Eligibility
  checkEligibility: (payload: {
    profile?: Partial<UserProfileData>;
    beneficiaryGroups?: string[];
  }) =>
    request<{
      results: EligibilityResultItem[];
      summary: {
        total: number;
        likelyEligible: number;
        additionalVerification: number;
        likelyNotEligible: number;
      };
      disclaimer: string;
    }>('/api/eligibility/check', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Saved & Recently Viewed
  getSavedSchemes: () =>
    request<{ savedSchemes: Array<{ id: string; schemeId: string; savedAt: string; scheme: SchemeRecord }> }>(
      '/api/saved-schemes'
    ),
  saveScheme: (schemeId: string) =>
    request<{ saved: { id: string; schemeId: string } }>(`/api/saved-schemes/${schemeId}`, {
      method: 'POST',
    }),
  removeSavedScheme: (schemeId: string) =>
    request<{ ok: boolean }>(`/api/saved-schemes/${schemeId}`, { method: 'DELETE' }),

  getRecentlyViewed: () =>
    request<{ recentlyViewed: Array<{ schemeId: string; viewedAt: string; scheme: SchemeRecord }> }>(
      '/api/recently-viewed'
    ),

  // Checklists
  getChecklists: () =>
    request<{
      items: Array<{ schemeId: string; documentId: string; checked: boolean; updatedAt: string }>;
      map: Record<string, { schemeId: string; documentId: string; checked: boolean; updatedAt: string }>;
    }>('/api/checklists'),
  setChecklistItem: (schemeId: string, documentId: string, checked: boolean) =>
    request<{ item: { schemeId: string; documentId: string; checked: boolean; updatedAt: string } }>(
      `/api/checklists/${encodeURIComponent(schemeId)}/${encodeURIComponent(documentId)}`,
      { method: 'PUT', body: JSON.stringify({ checked }) }
    ),

  // Assistant
  assistantStatus: () =>
    request<{ providerMode: string; isExternalAiConnected: boolean }>('/api/assistant/status'),
  assistantHistory: () =>
    request<{ providerMode: string; messages: AssistantMessage[] }>('/api/assistant/history'),
  clearAssistantHistory: () =>
    request<{ ok: boolean }>('/api/assistant/history', { method: 'DELETE' }),
  assistantChat: (payload: { message: string; language: Lang; sessionId?: string }) =>
    request<{
      providerMode: 'rule_based' | 'openai' | 'gemini';
      isExternalAiConnected: boolean;
      reply: AssistantMessage;
    }>('/api/assistant/chat', { method: 'POST', body: JSON.stringify(payload) }),

  // Scam Awareness Analyzer
  checkScamMessage: (payload: { message: string; language: Lang }) =>
    request<ScamAnalysisResult>('/api/scam-check', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Admin
  adminStats: () =>
    request<{
      stats: {
        totalSchemes: number;
        publishedSchemes: number;
        verifiedSchemes: number;
        totalUsers: number;
        savedCount: number;
        chatCount: number;
      };
    }>('/api/admin/stats'),
  adminUsers: () =>
    request<{
      users: Array<
        UserAccount & {
          state?: string | null;
          occupation?: string | null;
          savedCount: number;
          checklistCount: number;
          chatCount: number;
        }
      >;
    }>('/api/admin/users'),
  adminSchemes: () => request<{ schemes: SchemeRecord[] }>('/api/admin/schemes'),
  adminCreateScheme: (payload: Record<string, unknown>) =>
    request<{ scheme: SchemeRecord }>('/api/admin/schemes', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  adminUpdateScheme: (id: string, payload: Record<string, unknown>) =>
    request<{ scheme: SchemeRecord }>(`/api/admin/schemes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  adminDeleteScheme: (id: string) =>
    request<{ ok: boolean }>(`/api/admin/schemes/${id}`, { method: 'DELETE' }),
};
