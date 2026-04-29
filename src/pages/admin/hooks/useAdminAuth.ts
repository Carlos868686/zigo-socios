import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL as string,
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY as string
);

export type AuthStep = 'login' | 'otp' | 'authenticated';

interface AuthState {
  step: AuthStep;
  email: string;
  sessionToken: string | null;
  loading: boolean;
  error: string;
}

const SESSION_KEY = 'zigo_admin_session';
const SESSION_EMAIL_KEY = 'zigo_admin_email';

export function useAdminAuth() {
  const [state, setState] = useState<AuthState>({
    step: 'login',
    email: '',
    sessionToken: null,
    loading: false,
    error: '',
  });

  // Check existing session on mount
  useEffect(() => {
    const token = sessionStorage.getItem(SESSION_KEY);
    const email = sessionStorage.getItem(SESSION_EMAIL_KEY);
    if (token && email) {
      setState((s) => ({ ...s, step: 'authenticated', sessionToken: token, email }));
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setState((s) => ({ ...s, loading: true, error: '' }));
    try {
      const { error } = await supabase.functions.invoke('admin-auth', {
        body: { email, password },
      });
      if (error) {
        setState((s) => ({ ...s, loading: false, error: 'Credenciales incorrectas' }));
        return false;
      }
      setState((s) => ({ ...s, loading: false, step: 'otp', email }));
      return true;
    } catch {
      setState((s) => ({ ...s, loading: false, error: 'Error de conexión. Intenta de nuevo.' }));
      return false;
    }
  }, []);

  const verifyOtp = useCallback(async (otp: string) => {
    setState((s) => ({ ...s, loading: true, error: '' }));
    try {
      const { data, error } = await supabase.functions.invoke('admin-verify-otp', {
        body: { email: state.email, otp },
      });
      if (error || !data?.session_token) {
        setState((s) => ({ ...s, loading: false, error: 'Código incorrecto o expirado' }));
        return false;
      }
      sessionStorage.setItem(SESSION_KEY, data.session_token);
      sessionStorage.setItem(SESSION_EMAIL_KEY, state.email);
      setState((s) => ({ ...s, loading: false, step: 'authenticated', sessionToken: data.session_token }));
      return true;
    } catch {
      setState((s) => ({ ...s, loading: false, error: 'Error de conexión. Intenta de nuevo.' }));
      return false;
    }
  }, [state.email]);

  const logout = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_EMAIL_KEY);
    setState({ step: 'login', email: '', sessionToken: null, loading: false, error: '' });
  }, []);

  const setError = useCallback((error: string) => {
    setState((s) => ({ ...s, error }));
  }, []);

  return { ...state, login, verifyOtp, logout, setError };
}
