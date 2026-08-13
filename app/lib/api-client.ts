/**
 * Tastiq API client
 *
 * Handles:
 *   - Base URL config (change API_BASE for your dev machine IP)
 *   - Attaching Bearer token to every request
 *   - Token refresh on 401
 *   - Token storage via AsyncStorage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

// ─── Config ─────────────────────────────────────────────────────────────────
// On Android emulator use 10.0.2.2, on physical device use your machine IP.
export const API_BASE = process.env.EXPO_PUBLIC_API_BASE ?? 'http://localhost:8000';
export const API_V1 = `${API_BASE}/api/v1`;

// ─── Token storage ────────────────────────────────────────────────────────
const ACCESS_KEY = 'tastiq_access';
const REFRESH_KEY = 'tastiq_refresh';

export const tokenStore = {
  getAccess: () => AsyncStorage.getItem(ACCESS_KEY),
  getRefresh: () => AsyncStorage.getItem(REFRESH_KEY),
  setTokens: (access: string, refresh: string) =>
    Promise.all([
      AsyncStorage.setItem(ACCESS_KEY, access),
      AsyncStorage.setItem(REFRESH_KEY, refresh),
    ]),
  clear: () =>
    Promise.all([
      AsyncStorage.removeItem(ACCESS_KEY),
      AsyncStorage.removeItem(REFRESH_KEY),
    ]),
};

// ─── Core fetch wrapper ────────────────────────────────────────────────────
type RequestOptions = RequestInit & { skipAuth?: boolean };

async function tryRefresh(): Promise<string | null> {
  const refresh = await tokenStore.getRefresh();
  if (!refresh) return null;

  try {
    const res = await fetch(`${API_V1}/auth/token/refresh/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh }),
    });
    if (!res.ok) {
      await tokenStore.clear();
      return null;
    }
    const data = await res.json();
    await AsyncStorage.setItem(ACCESS_KEY, data.access);
    if (data.refresh) await AsyncStorage.setItem(REFRESH_KEY, data.refresh);
    return data.access;
  } catch {
    return null;
  }
}

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { skipAuth = false, ...init } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(init.headers as Record<string, string>),
  };

  if (!skipAuth) {
    const token = await tokenStore.getAccess();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }

  let res = await fetch(`${API_V1}${path}`, { ...init, headers });

  // 401 → try refresh once
  if (res.status === 401 && !skipAuth) {
    const newToken = await tryRefresh();
    if (newToken) {
      headers['Authorization'] = `Bearer ${newToken}`;
      res = await fetch(`${API_V1}${path}`, { ...init, headers });
    }
  }

  if (!res.ok) {
    let errorDetail = `HTTP ${res.status}`;
    try {
      const body = await res.json();
      errorDetail = body.detail ?? body.message ?? JSON.stringify(body);
    } catch {
      // ignore
    }
    throw new Error(errorDetail);
  }

  // Handle 204 No Content
  if (res.status === 204) return undefined as T;

  return res.json() as Promise<T>;
}
