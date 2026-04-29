import { Link } from 'react-router-dom';
import AnimatedSection from '@/components/base/AnimatedSection';

export default function DestinosCTA() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=Guatemala%20beautiful%20landscape%20collage%20Lake%20Atitlan%20volcanoes%20Tikal%20jungle%20Antigua%20colonial%20colorful%20travel%20destination%20aerial%20view%20warm%20golden%20tones%20cinematic%20photography&width=1600&height=700&seq=destinos-cta-bg-v1&orientation=landscape"
          alt="Guatemala destinos"
          className="w-full h-full object-cover object-top"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 flex flex-col lg:flex-row items-center justify-between gap-10">
        <AnimatedSection animation="fade-left" className="max-w-xl w-full">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-5 bg-orange-500/90 text-white">
            Programa de Socios Zigo
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
            ¿Tu negocio está en alguno de estos destinos?
          </h2>
          <p className="text-white/75 text-base md:text-lg leading-relaxed mb-8">
            Conecta tu hotel, restaurante, agencia de tours o cualquier servicio turístico con miles de viajeros que visitan Guatemala cada año. Regístrate gratis antes del lanzamiento en mayo 2026.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/"
              state={{ scrollTo: 'registro' }}
              className="whitespace-nowrap inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 transition-all cursor-pointer"
            >
              <i className="ri-user-add-line"></i>
              Registrarme como socio — Es gratis
            </Link>
            <Link
              to="/"
              className="whitespace-nowrap inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/15 backdrop-blur-sm text-white font-bold text-sm hover:bg-white/25 transition-all cursor-pointer border border-white/30"
            >
              <i className="ri-arrow-left-line"></i>
              Volver al inicio
            </Link>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fade-right" delay={150} className="grid grid-cols-2 gap-4 flex-shrink-0 w-full lg:w-auto">
          {[
            { icon: 'ri-map-pin-line', label: 'Destinos activos', value: '22 departamentos' },
            { icon: 'ri-user-star-line', label: 'Socios registrados', value: '+500 socios' },
            { icon: 'ri-calendar-check-line', label: 'Lanzamiento', value: 'Mayo 2026' },
            { icon: 'ri-money-dollar-circle-line', label: 'Costo de afiliación', value: 'Completamente gratis' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 md:p-5 text-center">
              <div className="w-10 h-10 flex items-center justify-center mx-auto mb-3">
                <i className={`${stat.icon} text-2xl text-orange-400`}></i>
              </div>
              <div className="text-white font-bold text-sm md:text-base mb-1">{stat.value}</div>
              <div className="text-white/60 text-xs">{stat.label}</div>
            </div>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
