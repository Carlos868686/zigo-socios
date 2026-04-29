import { useState, useMemo } from 'react';
import { PartnerApplication } from '@/pages/admin/hooks/usePartnerApplications';

interface MarketingChartProps {
  applications: PartnerApplication[];
}

const CHANNEL_LABELS: Record<string, string> = {
  'Redes sociales (Instagram, Facebook, TikTok)': 'Redes sociales',
  'Búsqueda en Google': 'Google',
  'Recomendación de un amigo o colega': 'Recomendación',
  'Evento o feria de turismo': 'Evento / Feria',
  'Grupo de WhatsApp': 'WhatsApp',
  'YouTube': 'YouTube',
  'Otro': 'Otro',
};

const CHANNEL_COLORS: Record<string, string> = {
  'Redes sociales (Instagram, Facebook, TikTok)': '#f97316',
  'Búsqueda en Google': '#10b981',
  'Recomendación de un amigo o colega': '#8b5cf6',
  'Evento o feria de turismo': '#f59e0b',
  'Grupo de WhatsApp': '#06b6d4',
  'YouTube': '#ef4444',
  'Otro': '#6b7280',
};

const DEFAULT_COLOR = '#d1d5db';

export default function MarketingChart({ applications }: MarketingChartProps) {
  const [cityFilter, setCityFilter]       = useState('all');
  const [serviceFilter, setServiceFilter] = useState('all');

  // Unique cities and services for filter dropdowns
  const cities = useMemo(() => {
    const set = new Set(applications.map((a) => a.ciudad.trim()).filter(Boolean));
    return Array.from(set).sort();
  }, [applications]);

  const services = useMemo(() => {
    const set = new Set(applications.map((a) => a.tipo_servicio.trim()).filter(Boolean));
    return Array.from(set).sort();
  }, [applications]);

  // Filtered subset
  const filtered = useMemo(() => {
    return applications.filter((a) => {
      const cityOk    = cityFilter    === 'all' || a.ciudad.trim()        === cityFilter;
      const serviceOk = serviceFilter === 'all' || a.tipo_servicio.trim() === serviceFilter;
      return cityOk && serviceOk;
    });
  }, [applications, cityFilter, serviceFilter]);

  const channelData = useMemo(() => {
    const counts: Record<string, number> = {};
    let noAnswer = 0;

    filtered.forEach((app) => {
      if (!app.como_conociste || app.como_conociste.trim() === '') {
        noAnswer++;
      } else {
        const key = app.como_conociste.trim();
        counts[key] = (counts[key] ?? 0) + 1;
      }
    });

    const entries = Object.entries(counts)
      .map(([channel, count]) => ({
        channel,
        label: CHANNEL_LABELS[channel] ?? channel,
        count,
        color: CHANNEL_COLORS[channel] ?? DEFAULT_COLOR,
        percentage: filtered.length > 0 ? Math.round((count / filtered.length) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count);

    if (noAnswer > 0) {
      entries.push({
        channel: 'Sin respuesta',
        label: 'Sin respuesta',
        count: noAnswer,
        color: DEFAULT_COLOR,
        percentage: Math.round((noAnswer / filtered.length) * 100),
      });
    }

    return entries;
  }, [filtered]);

  const maxCount = useMemo(() => Math.max(...channelData.map((d) => d.count), 1), [channelData]);
  const topChannel = channelData.find((d) => d.channel !== 'Sin respuesta') ?? channelData[0];

  const isFiltered = cityFilter !== 'all' || serviceFilter !== 'all';

  if (applications.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-8 flex flex-col items-center justify-center text-gray-400">
        <i className="ri-bar-chart-2-line text-4xl mb-3"></i>
        <p className="text-sm font-medium">Sin datos de marketing aún</p>
        <p className="text-xs mt-1">Los datos aparecerán cuando haya solicitudes registradas</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">

      {/* ── FILTERS ── */}
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <i className="ri-filter-3-line text-sm text-gray-400"></i>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Filtrar por</span>
          </div>

          {/* City filter */}
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <label className="text-xs text-gray-500 whitespace-nowrap">Ciudad:</label>
            <div className="relative flex-1 min-w-0">
              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-lg pl-3 pr-7 py-1.5 text-xs text-gray-700 focus:outline-none focus:border-orange-300 cursor-pointer transition-colors"
              >
                <option value="all">Todas las ciudades ({applications.length})</option>
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c} ({applications.filter((a) => a.ciudad.trim() === c).length})
                  </option>
                ))}
              </select>
              <i className="ri-arrow-down-s-line absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none"></i>
            </div>
          </div>

          {/* Service filter */}
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <label className="text-xs text-gray-500 whitespace-nowrap">Servicio:</label>
            <div className="relative flex-1 min-w-0">
              <select
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-lg pl-3 pr-7 py-1.5 text-xs text-gray-700 focus:outline-none focus:border-orange-300 cursor-pointer transition-colors"
              >
                <option value="all">Todos los servicios ({applications.length})</option>
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s} ({applications.filter((a) => a.tipo_servicio.trim() === s).length})
                  </option>
                ))}
              </select>
              <i className="ri-arrow-down-s-line absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none"></i>
            </div>
          </div>

          {/* Clear filters */}
          {isFiltered && (
            <button
              onClick={() => { setCityFilter('all'); setServiceFilter('all'); }}
              className="whitespace-nowrap flex items-center gap-1 text-xs text-orange-500 hover:text-orange-600 font-semibold cursor-pointer transition-colors flex-shrink-0"
            >
              <i className="ri-close-circle-line text-sm"></i>
              Limpiar
            </button>
          )}
        </div>

        {/* Active filter chips */}
        {isFiltered && (
          <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-50">
            <span className="text-xs text-gray-400">Mostrando:</span>
            {cityFilter !== 'all' && (
              <span className="flex items-center gap-1 text-xs bg-orange-50 text-orange-600 border border-orange-100 px-2 py-0.5 rounded-full font-medium">
                <i className="ri-map-pin-line text-xs"></i>
                {cityFilter}
                <button onClick={() => setCityFilter('all')} className="cursor-pointer hover:text-orange-800 ml-0.5">
                  <i className="ri-close-line text-xs"></i>
                </button>
              </span>
            )}
            {serviceFilter !== 'all' && (
              <span className="flex items-center gap-1 text-xs bg-orange-50 text-orange-600 border border-orange-100 px-2 py-0.5 rounded-full font-medium">
                <i className="ri-briefcase-line text-xs"></i>
                {serviceFilter}
                <button onClick={() => setServiceFilter('all')} className="cursor-pointer hover:text-orange-800 ml-0.5">
                  <i className="ri-close-line text-xs"></i>
                </button>
              </span>
            )}
            <span className="text-xs text-gray-500 font-semibold">{filtered.length} socio{filtered.length !== 1 ? 's' : ''}</span>
          </div>
        )}
      </div>

      {/* ── SUMMARY CARDS ── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <p className="text-xs text-gray-500 mb-1">Canal principal</p>
          <p className="text-sm font-bold text-gray-800 truncate">{topChannel?.label ?? '—'}</p>
          <p className="text-xs text-orange-500 font-semibold mt-0.5">{topChannel?.percentage ?? 0}% del segmento</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <p className="text-xs text-gray-500 mb-1">Canales activos</p>
          <p className="text-2xl font-bold text-gray-800">{channelData.filter((d) => d.channel !== 'Sin respuesta').length}</p>
          <p className="text-xs text-gray-400 mt-0.5">fuentes de tráfico</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4 col-span-2 sm:col-span-1">
          <p className="text-xs text-gray-500 mb-1">{isFiltered ? 'En este segmento' : 'Respondieron'}</p>
          <p className="text-2xl font-bold text-gray-800">
            {filtered.filter((a) => a.como_conociste && a.como_conociste.trim() !== '').length}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">de {filtered.length} socios</p>
        </div>
      </div>

      {/* ── BAR CHART ── */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-8 flex flex-col items-center justify-center text-gray-400">
          <i className="ri-search-line text-3xl mb-2"></i>
          <p className="text-sm font-medium">Sin resultados para este filtro</p>
          <p className="text-xs mt-1">Prueba con otra ciudad o tipo de servicio</p>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-bold text-gray-800">Socios por canal de adquisición</h3>
              {isFiltered && (
                <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-lg">
                  Segmento filtrado · {filtered.length} socios
                </span>
              )}
            </div>
            <div className="space-y-3">
              {channelData.map((item) => (
                <div key={item.channel}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-xs font-medium text-gray-700 truncate">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                      <span className="text-xs text-gray-400">{item.percentage}%</span>
                      <span
                        className="text-xs font-bold px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: item.color + '20', color: item.color }}
                      >
                        {item.count}
                      </span>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{ width: `${(item.count / maxCount) * 100}%`, backgroundColor: item.color }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── DISTRIBUTION STRIP ── */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h3 className="text-sm font-bold text-gray-800 mb-4">Distribución porcentual</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {channelData.filter((d) => d.channel !== 'Sin respuesta').map((item) => (
                <div
                  key={item.channel}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium"
                  style={{
                    borderColor: item.color + '40',
                    backgroundColor: item.color + '10',
                    color: item.color,
                  }}
                >
                  <span className="font-bold">{item.percentage}%</span>
                  <span className="text-gray-600">{item.label}</span>
                </div>
              ))}
            </div>
            <div className="h-3 rounded-full overflow-hidden flex">
              {channelData
                .filter((d) => d.channel !== 'Sin respuesta' && d.count > 0)
                .map((item) => (
                  <div
                    key={item.channel}
                    className="h-full transition-all duration-500"
                    style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                    title={`${item.label}: ${item.count} socios (${item.percentage}%)`}
                  ></div>
                ))}
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-xs text-gray-400">0%</span>
              <span className="text-xs text-gray-400">100%</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
