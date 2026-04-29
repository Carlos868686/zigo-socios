import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL as string,
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY as string
);

export interface PartnerApplication {
  id: string;
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  ciudad: string;
  tipo_servicio: string;
  descripcion: string;
  como_conociste?: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  reminder_sent_at?: string | null;
  internal_notes?: string | null;
  decided_at?: string | null;
}

export function usePartnerApplications(sessionToken: string | null) {
  const [applications, setApplications] = useState<PartnerApplication[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchApplications = useCallback(async () => {
    if (!sessionToken) return;
    setLoading(true);
    setError('');
    try {
      const { data, error: dbError } = await supabase
        .from('partner_applications')
        .select('*')
        .order('created_at', { ascending: false });

      if (dbError) {
        setError('Error al cargar solicitudes');
      } else {
        setApplications((data as PartnerApplication[]) ?? []);
      }
    } catch {
      setError('Error de conexión');
    } finally {
      setLoading(false);
    }
  }, [sessionToken]);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const updateStatus = useCallback(async (
    applicationId: string,
    action: 'approve' | 'reject',
    notes?: string
  ) => {
    if (!sessionToken) return false;
    setActionLoading(applicationId);
    try {
      const { error: fnError } = await supabase.functions.invoke('notify-partner-status', {
        body: { application_id: applicationId, action, session_token: sessionToken, notes },
      });
      if (fnError) return false;

      // Also persist decided_at in DB
      await supabase
        .from('partner_applications')
        .update({ decided_at: new Date().toISOString() })
        .eq('id', applicationId);

      setApplications((prev) =>
        prev.map((app) =>
          app.id === applicationId
            ? { ...app, status: action === 'approve' ? 'approved' : 'rejected', decided_at: new Date().toISOString() }
            : app
        )
      );
      return true;
    } catch {
      return false;
    } finally {
      setActionLoading(null);
    }
  }, [sessionToken]);

  const saveInternalNote = useCallback(async (
    applicationId: string,
    note: string
  ): Promise<boolean> => {
    try {
      const { error: dbError } = await supabase
        .from('partner_applications')
        .update({ internal_notes: note.trim() || null })
        .eq('id', applicationId);

      if (dbError) return false;

      setApplications((prev) =>
        prev.map((app) =>
          app.id === applicationId
            ? { ...app, internal_notes: note.trim() || null }
            : app
        )
      );
      return true;
    } catch {
      return false;
    }
  }, []);

  return { applications, loading, error, actionLoading, fetchApplications, updateStatus, saveInternalNote };
}
