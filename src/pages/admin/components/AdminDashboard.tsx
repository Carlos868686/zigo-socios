import { useState, useMemo } from 'react';
import { usePartnerApplications } from '@/pages/admin/hooks/usePartnerApplications';
import ApplicationCard from './ApplicationCard';
import MarketingChart from './MarketingChart';
import { exportApplicationsToCsv } from '@/pages/admin/utils/exportCsv';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL as string,
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY as string
);

interface AdminDashboardProps {
  sessionToken: string;
  email: string;
  onLogout: () => void;
}

type FilterStatus = 'all' | 'pending' | 'approved' | 'rejected';
type ActiveTab = 'solicitudes' | 'marketing';

export default function AdminDashboard({ sessionToken, email, onLogout }: AdminDashboardProps) {
  const { applications, loading, error, actionLoading, fetchApplications, updateStatus, saveInternalNote } = usePartnerApplications(sessionToken);
  const [filter, setFilter] = useState<FilterStatus>('pending');
  const [search, setSearch] = useState('');
  const [exporting, setExporting] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('solicitudes');
  const [reminderLoading, setReminderLoading] = useState(false);
  const [reminderResult, setReminderResult] = useState<{ sent: number; total: number } | null>(null);
  const [reminderError, setReminderError] = useState('');

  const handleExport = (scope: 'current' | 'all') => {
    setExporting(true);
    const data = scope === 'current' ? filtered : applications;
    const label = scope === 'current' && filter !== 'all' ? `socios-zigo-${filter}` : 'socios-zigo-todos';
    exportApplicationsToCsv(data, label);
    setTimeout(() => setExporting(false), 800);
  };

  const handleSendReminders = async () => {
    setReminderLoading(true);
    setReminderResult(null);
    setReminderError('');
    try {
      const { data, error: fnError } = await supabase.functions.invoke('send-reminder-pending', {
        body: { session_token: sessionToken },
      });
      if (fnError) {
        setReminderError('Error al enviar recordatorios. Intenta de nuevo.');
      } else {
        setReminderResult({ sent: data?.sent ?? 0, total: data?.total_pending ?? 0 });
        if ((data?.sent ?? 0) > 0) {
          fetchApplications();
        }
      }
    } catch {
      setReminderError('Error de conexión.');
    } finally {
      setReminderLoading(false);
    }
  };

  const stats = useMemo(() => ({
    total: applications.length,
    pending: applications.filter((a) => a.status === 'pending').length,
    approved: applications.filter((a) => a.status === 'approved').length,
    rejected: applications.filter((a) => a.status === 'rejected').length,
  }), [applications]);

  const filtered = useMemo(() => {
    let list = applications;
    if (filter !== 'all') list = list.filter((a) => a.status === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((a) =>
        a.nombre.toLowerCase().includes(q) ||
        a.empresa.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.ciudad.toLowerCase().includes(q) ||
        a.tipo_servicio.toLowerCase().includes(q)
      );
    }
    return list;
  }, [applications, filter, search]);

  const FILTERS: { key: FilterStatus; label: string; count: number }[] = [
    { key: 'pending', label: 'Pendientes', count: stats.pending },
    { key: 'approved', label: 'Aprobados', count: stats.approved },
    { key: 'rejected', label: 'Rechazados', count: stats.rejected },
    { key: 'all', label: 'Todos', count: stats.total },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://static.readdy.ai/image/eca6f2bfdd83cf542937be33ff1b48f8/0b747ad58dcd8d25f89c074b7846c9a5.png"
              alt="Zigo"
              className="h-9 w-auto object-contain"
            />
            <div className="h-5 w-px bg-gray-200"></div>
            <span className="text-sm font-semibold text-gray-700">Panel Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400 hidden sm:block">{email}</span>
            <button
              onClick={onLogout}
              className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <i className="ri-logout-box-line text-sm"></i>
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total', value: stats.total, icon: 'ri-group-line', color: 'text-gray-700', bg: 'bg-gray-100' },
            { label: 'Pendientes', value: stats.pending, icon: 'ri-time-line', color: 'text-amber-700', bg: 'bg-amber-50' },
            { label: 'Aprobados', value: stats.approved, icon: 'ri-check-double-line', color: 'text-green-700', bg: 'bg-green-50' },
            { label: 'Rechazados', value: stats.rejected, icon: 'ri-close-circle-line', color: 'text-red-600', bg: 'bg-red-50' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-7 h-7 flex items-center justify-center rounded-lg ${s.bg}`}>
                  <i className={`${s.icon} text-sm ${s.color}`}></i>
                </div>
                <span className="text-xs text-gray-500">{s.label}</span>
              </div>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white border border-gray-100 rounded-xl p-1 mb-6 w-fit">
          <button
            onClick={() => setActiveTab('solicitudes')}
            className={`whitespace-nowrap flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'solicitudes'
                ? 'bg-orange-500 text-white'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <i className="ri-file-list-3-line text-sm"></i>
            Solicitudes
          </button>
          <button
            onClick={() => setActiveTab('marketing')}
            className={`whitespace-nowrap flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'marketing'
                ? 'bg-orange-500 text-white'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <i className="ri-bar-chart-2-line text-sm"></i>
            Marketing
            {applications.length > 0 && (
              <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${activeTab === 'marketing' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>
                {applications.filter(a => a.como_conociste && a.como_conociste.trim() !== '').length}
              </span>
            )}
          </button>
        </div>

        {/* ── TAB: SOLICITUDES ── */}
        {activeTab === 'solicitudes' && (
          <>
            {/* Reminder banner */}
            {stats.pending > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-amber-100 flex-shrink-0">
                    <i className="ri-time-line text-amber-700 text-sm"></i>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-amber-800">
                      {stats.pending} solicitud{stats.pending !== 1 ? 'es' : ''} pendiente{stats.pending !== 1 ? 's' : ''}
                    </p>
                    <p className="text-xs text-amber-600 mt-0.5">
                      Envía recordatorios automáticos a socios que llevan más de 7 días sin respuesta
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <button
                    onClick={handleSendReminders}
                    disabled={reminderLoading}
                    className="whitespace-nowrap flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 text-white text-xs font-bold hover:bg-amber-600 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {reminderLoading ? (
                      <i className="ri-loader-4-line animate-spin text-sm"></i>
                    ) : (
                      <i className="ri-mail-send-line text-sm"></i>
                    )}
                    {reminderLoading ? 'Enviando...' : 'Enviar recordatorios'}
                  </button>
                  {reminderResult && (
                    <p className="text-xs text-green-700 font-semibold">
                      {reminderResult.sent === 0
                        ? 'Ningún socio necesita recordatorio aún'
                        : `✓ ${reminderResult.sent} recordatorio${reminderResult.sent !== 1 ? 's' : ''} enviado${reminderResult.sent !== 1 ? 's' : ''}`}
                    </p>
                  )}
                  {reminderError && (
                    <p className="text-xs text-red-600 font-semibold">{reminderError}</p>
                  )}
                </div>
              </div>
            )}

            {/* Filters + Search */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="flex gap-1 bg-white border border-gray-100 rounded-xl p-1 flex-wrap">
                {FILTERS.map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setFilter(f.key)}
                    className={`whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      filter === f.key
                        ? 'bg-orange-500 text-white'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {f.label}
                    <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${filter === f.key ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>
                      {f.count}
                    </span>
                  </button>
                ))}
              </div>
              <div className="relative flex-1 min-w-0">
                <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar por nombre, empresa, ciudad..."
                  className="w-full bg-white border border-gray-100 rounded-xl pl-9 pr-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-300 transition-colors"
                />
              </div>
              <button
                onClick={fetchApplications}
                disabled={loading}
                className="whitespace-nowrap flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-gray-100 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-60"
              >
                <i className={`ri-refresh-line text-sm ${loading ? 'animate-spin' : ''}`}></i>
                Actualizar
              </button>

              {/* Export CSV dropdown */}
              <div className="relative group">
                <button
                  disabled={exporting || applications.length === 0}
                  className="whitespace-nowrap flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {exporting ? (
                    <i className="ri-loader-4-line animate-spin text-sm"></i>
                  ) : (
                    <i className="ri-download-2-line text-sm"></i>
                  )}
                  Exportar CSV
                  <i className="ri-arrow-down-s-line text-sm"></i>
                </button>
                <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-gray-100 rounded-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  <button
                    onClick={() => handleExport('current')}
                    className="whitespace-nowrap w-full flex items-center gap-2.5 px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer text-left"
                  >
                    <i className="ri-filter-line text-sm"></i>
                    <div>
                      <p className="font-semibold text-xs">Vista actual</p>
                      <p className="text-xs text-gray-400">{filtered.length} registros</p>
                    </div>
                  </button>
                  <div className="border-t border-gray-50"></div>
                  <button
                    onClick={() => handleExport('all')}
                    className="whitespace-nowrap w-full flex items-center gap-2.5 px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer text-left"
                  >
                    <i className="ri-database-2-line text-sm"></i>
                    <div>
                      <p className="font-semibold text-xs">Todos los registros</p>
                      <p className="text-xs text-gray-400">{applications.length} registros</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Applications list */}
            {loading && applications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                <i className="ri-loader-4-line text-3xl animate-spin mb-3"></i>
                <p className="text-sm">Cargando solicitudes...</p>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-20 text-red-400">
                <i className="ri-error-warning-line text-3xl mb-3"></i>
                <p className="text-sm">{error}</p>
                <button onClick={fetchApplications} className="whitespace-nowrap mt-3 text-xs text-orange-500 hover:underline cursor-pointer">
                  Reintentar
                </button>
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                <i className="ri-inbox-line text-4xl mb-3"></i>
                <p className="text-sm font-medium">No hay solicitudes</p>
                <p className="text-xs mt-1">
                  {search ? 'Intenta con otro término de búsqueda' : 'No hay solicitudes en esta categoría'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((app) => (
                  <ApplicationCard
                    key={app.id}
                    app={app}
                    actionLoading={actionLoading}
                    onAction={updateStatus}
                    onSaveNote={saveInternalNote}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {/* ── TAB: MARKETING ── */}
        {activeTab === 'marketing' && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-base font-bold text-gray-800">Estadísticas de marketing</h2>
                <p className="text-xs text-gray-500 mt-0.5">¿Por qué canal llegaron tus socios a Zigo?</p>
              </div>
              <button
                onClick={fetchApplications}
                disabled={loading}
                className="whitespace-nowrap flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-gray-100 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-60"
              >
                <i className={`ri-refresh-line text-sm ${loading ? 'animate-spin' : ''}`}></i>
                Actualizar
              </button>
            </div>

            {loading && applications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                <i className="ri-loader-4-line text-3xl animate-spin mb-3"></i>
                <p className="text-sm">Cargando datos...</p>
              </div>
            ) : (
              <MarketingChart applications={applications} />
            )}
          </div>
        )}
      </main>
    </div>
  );
}
