/**
 * Auth store — wraps login/register/logout and keeps user in memory.
 * Use the useAuthStore hook in components.
 */

import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { tokenStore } from '@/lib/api-client';
import { getMe, login as apiLogin, logout as apiLogout, register as apiRegister } from '@/services/tastiq-service';
import type { User } from '@/types/models';

const USER_KEY = 'tastiq_user';

// ─── Cached user ─────────────────────────────────────────────────────────

async function loadCachedUser(): Promise<User | null> {
  try {
    const raw = await AsyncStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

async function cacheUser(user: User | null) {
  if (user) {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  } else {
    await AsyncStorage.removeItem(USER_KEY);
  }
}

// ─── Hook ─────────────────────────────────────────────────────────────────

export function useAuthStore() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    (async () => {
      const access = await tokenStore.getAccess();
      if (access) {
        try {
          const me = await getMe();
          setUser(me);
          await cacheUser(me);
        } catch {
          // Token expired and refresh failed — clear
          await tokenStore.clear();
          await cacheUser(null);
        }
      }
      setLoading(false);
    })();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const { user: me } = await apiLogin(email, password);
    setUser(me);
    await cacheUser(me);
    return me;
  }, []);

  const register = useCallback(async (payload: {
    email: string;
    first_name: string;
    password: string;
    password_confirm: string;
  }) => {
    const { user: me } = await apiRegister(payload);
    setUser(me);
    await cacheUser(me);
    return me;
  }, []);

  const logout = useCallback(async () => {
    await apiLogout();
    setUser(null);
    await cacheUser(null);
  }, []);

  const updateUser = useCallback((updated: User) => {
    setUser(updated);
    cacheUser(updated);
  }, []);

  return {
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout,
    updateUser,
  };
}
