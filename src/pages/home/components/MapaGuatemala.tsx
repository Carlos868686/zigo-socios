import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import AnimatedSection from '@/components/base/AnimatedSection';

interface Departamento {
  id: string;
  nombre: string;
  nombreEn: string;
  socios: number;
  descripcion: string;
  descripcionEn: string;
  region: 'norte' | 'occidente' | 'centro' | 'oriente' | 'sur';
  icon: string;
}

const activeDepts: Departamento[] = [
  { id: 'peten', nombre: 'Petén', nombreEn: 'Petén', socios: 38, descripcion: 'Tikal y la selva maya del norte', descripcionEn: 'Tikal and the northern Maya jungle', region: 'norte', icon: 'ri-tree-line' },
  { id: 'izabal', nombre: 'Izabal', nombreEn: 'Izabal', socios: 31, descripcion: 'Livingston y el Caribe guatemalteco', descripcionEn: 'Livingston and the Guatemalan Caribbean', region: 'norte', icon: 'ri-ship-line' },
  { id: 'alta-verapaz', nombre: 'Alta Verapaz', nombreEn: 'Alta Verapaz', socios: 22, descripcion: 'Semuc Champey y naturaleza exuberante', descripcionEn: 'Semuc Champey and lush nature', region: 'norte', icon: 'ri-water-flash-line' },
  { id: 'quiche', nombre: 'Quiché', nombreEn: 'Quiché', socios: 20, descripcion: 'Nebaj y el triángulo ixil', descripcionEn: 'Nebaj and the Ixil triangle', region: 'occidente', icon: 'ri-landscape-line' },
  { id: 'huehuetenango', nombre: 'Huehuetenango', nombreEn: 'Huehuetenango', socios: 17, descripcion: 'Sierra de los Cuchumatanes', descripcionEn: 'Sierra de los Cuchumatanes', region: 'occidente', icon: 'ri-cloud-windy-line' },
  { id: 'quetzaltenango', nombre: 'Quetzaltenango', nombreEn: 'Quetzaltenango', socios: 45, descripcion: 'Xela — segunda ciudad de Guatemala', descripcionEn: 'Xela — second city of Guatemala', region: 'occidente', icon: 'ri-building-2-line' },
  { id: 'solola', nombre: 'Sololá', nombreEn: 'Sololá', socios: 54, descripcion: 'Lago de Atitlán — destino estrella', descripcionEn: 'Lake Atitlán — star destination', region: 'occidente', icon: 'ri-sailboat-line' },
  { id: 'san-marcos', nombre: 'San Marcos', nombreEn: 'San Marcos', socios: 16, descripcion: 'Volcán Tajumulco y frontera con México', descripcionEn: 'Tajumulco Volcano and Mexico border', region: 'occidente', icon: 'ri-fire-line' },
  { id: 'guatemala', nombre: 'Guatemala', nombreEn: 'Guatemala City', socios: 142, descripcion: 'Capital y hub principal de Zigo', descripcionEn: 'Capital and main Zigo hub', region: 'centro', icon: 'ri-building-4-line' },
  { id: 'sacatepequez', nombre: 'Sacatepéquez', nombreEn: 'Sacatepéquez', socios: 67, descripcion: 'Antigua Guatemala — Patrimonio UNESCO', descripcionEn: 'Antigua Guatemala — UNESCO Heritage', region: 'centro', icon: 'ri-ancient-gate-line' },
  { id: 'chimaltenango', nombre: 'Chimaltenango', nombreEn: 'Chimaltenango', socios: 28, descripcion: 'Puerta al altiplano guatemalteco', descripcionEn: 'Gateway to the Guatemalan highlands', region: 'centro', icon: 'ri-road-map-line' },
  { id: 'escuintla', nombre: 'Escuintla', nombreEn: 'Escuintla', socios: 19, descripcion: 'Costa del Pacífico y volcanes', descripcionEn: 'Pacific Coast and volcanoes', region: 'sur', icon: 'ri-sun-line' },
  { id: 'retalhuleu', nombre: 'Retalhuleu', nombreEn: 'Retalhuleu', socios: 13, descripcion: 'Costa del Pacífico occidental', descripcionEn: 'Western Pacific Coast', region: 'sur', icon: 'ri-anchor-line' },
  { id: 'suchitepequez', nombre: 'Suchitepéquez', nombreEn: 'Suchitepéquez', socios: 15, descripcion: 'Mazatenango y la costa cañera', descripcionEn: 'Mazatenango and the sugar cane coast', region: 'sur', icon: 'ri-plant-line' },
];

const regionConfig = {
  norte: { label: 'Norte', labelEn: 'North', color: 'bg-emerald-50 border-emerald-200', dot: 'bg-emerald-500', text: 'text-emerald-700', badge: 'bg-emerald-100 text-emerald-700' },
  occidente: { label: 'Occidente', labelEn: 'West', color: 'bg-amber-50 border-amber-200', dot: 'bg-amber-500', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-700' },
  centro: { label: 'Centro', labelEn: 'Center', color: 'bg-orange-50 border-orange-200', dot: 'bg-orange-500', text: 'text-orange-700', badge: 'bg-orange-100 text-orange-700' },
  oriente: { label: 'Oriente', labelEn: 'East', color: 'bg-rose-50 border-rose-200', dot: 'bg-rose-500', text: 'text-rose-700', badge: 'bg-rose-100 text-rose-700' },
  sur: { label: 'Sur', labelEn: 'South', color: 'bg-teal-50 border-teal-200', dot: 'bg-teal-500', text: 'text-teal-700', badge: 'bg-teal-100 text-teal-700' },
};

const regions = ['norte', 'occidente', 'centro', 'sur'] as const;

export default function MapaGuatemala() {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language === 'en';
  const [activeRegion, setActiveRegion] = useState<string | null>(null);

  const filtered = activeRegion
    ? activeDepts.filter((d) => d.region === activeRegion)
    : activeDepts;

  const totalSocios = 446;

  return (
    <section id="mapa" className="py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-14">
          <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-5">
            {t('mapa_badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            {t('mapa_title')}{' '}
            <span className="text-orange-500">{t('mapa_title2')}</span>
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            {t('mapa_desc')}
          </p>
        </AnimatedSection>

        {/* Stats bar */}
        <AnimatedSection animation="fade-up" delay={80} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-orange-50 rounded-2xl p-5 border border-orange-100 text-center">
            <div className="text-3xl font-extrabold text-orange-600">{totalSocios}+</div>
            <div className="text-xs text-gray-500 mt-1 font-medium">{t('mapa_stat_socios')}</div>
          </div>
          <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-100 text-center">
            <div className="text-3xl font-extrabold text-emerald-600">{activeDepts.length}</div>
            <div className="text-xs text-gray-500 mt-1 font-medium">{t('mapa_stat_depts')}</div>
          </div>
          <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100 text-center">
            <div className="text-3xl font-extrabold text-amber-600">4</div>
            <div className="text-xs text-gray-500 mt-1 font-medium">{isEn ? 'Regions' : 'Regiones'}</div>
          </div>
          <div className="bg-teal-50 rounded-2xl p-5 border border-teal-100 text-center">
            <div className="text-3xl font-extrabold text-teal-600">22</div>
            <div className="text-xs text-gray-500 mt-1 font-medium">{isEn ? 'Departments' : 'Departamentos'}</div>
          </div>
        </AnimatedSection>

        {/* Region filter tabs */}
        <AnimatedSection animation="fade-up" delay={120} className="flex flex-wrap gap-2 mb-8 justify-center">
          <button
            onClick={() => setActiveRegion(null)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap border ${
              activeRegion === null
                ? 'bg-orange-500 text-white border-orange-500'
                : 'bg-white text-gray-600 border-gray-200 hover:border-orange-300'
            }`}
          >
            {isEn ? 'All regions' : 'Todas las regiones'}
          </button>
          {regions.map((r) => {
            const cfg = regionConfig[r];
            return (
              <button
                key={r}
                onClick={() => setActiveRegion(activeRegion === r ? null : r)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap border ${
                  activeRegion === r
                    ? `${cfg.dot} text-white border-transparent`
                    : `bg-white ${cfg.text} border-gray-200 hover:border-orange-300`
                }`}
              >
                <span className={`inline-block w-2 h-2 rounded-full mr-2 ${activeRegion === r ? 'bg-white' : cfg.dot}`}></span>
                {isEn ? cfg.labelEn : cfg.label}
              </button>
            );
          })}
        </AnimatedSection>

        {/* Department cards grid */}
        <AnimatedSection animation="fade-up" delay={160}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {filtered.map((dep) => {
              const cfg = regionConfig[dep.region];
              return (
                <div
                  key={dep.id}
                  className={`rounded-xl border p-4 flex flex-col gap-2 transition-all hover:-translate-y-0.5 cursor-default ${cfg.color}`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`w-8 h-8 flex items-center justify-center rounded-lg ${cfg.badge}`}>
                      <i className={`${dep.icon} text-sm`}></i>
                    </div>
                    <span className={`text-xs font-bold ${cfg.text}`}>{dep.socios}</span>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900 leading-tight">{dep.nombre}</div>
                    <div className="text-xs text-gray-500 mt-0.5 leading-snug line-clamp-2">
                      {isEn ? dep.descripcionEn : dep.descripcion}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-auto pt-1 border-t border-white/60">
                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${cfg.dot}`}></span>
                    <span className={`text-xs font-semibold ${cfg.text}`}>
                      {dep.socios} {isEn ? 'partners' : 'socios'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection animation="fade-up" delay={200} className="text-center mt-10">
          <a
            href="#registro"
            className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full transition-colors cursor-pointer whitespace-nowrap text-sm"
          >
            <i className="ri-map-pin-add-line"></i>
            {t('mapa_cta_btn')}
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
