import { defaultLocale, locales } from '@/langs/locales';

export class ApiError extends Error {
  constructor(
    public status: number,
    public message: string,
    public errors?: Record<string, string[]>,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8000/api/v1';

const SUPPORTED_LOCALES: readonly string[] = locales;

function resolveAcceptLanguage(): string {
  if (typeof window === 'undefined') return defaultLocale;
  try {
    const stored = localStorage.getItem('locale');
    if (stored && SUPPORTED_LOCALES.includes(stored)) {
      return stored;
    }
  } catch {
    // localStorage may be unavailable
  }
  const nav = navigator.language ?? navigator.languages?.[0] ?? defaultLocale;
  const primary = nav.split('-')[0].toLowerCase();
  return SUPPORTED_LOCALES.includes(primary) ? primary : defaultLocale;
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const res = await fetch(`${BASE_URL}${path}`, {
    cache: 'no-store',
    ...init,
    headers: {
      Accept: 'application/json',
      'Accept-Language': resolveAcceptLanguage(),
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init?.headers,
    },
  });

  if (!res.ok) {
    let body;
    try {
      body = await res.json();
    } catch {
      body = { message: 'Unknown error' };
    }
    throw new ApiError(res.status, body.message, body.errors);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return res.json() as Promise<T>;
}
