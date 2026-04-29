import { useEffect, useState, useCallback } from 'react';

const slides = [
  {
    image: 'https://readdy.ai/api/search-image?query=Lake%20Atitlan%20Guatemala%20breathtaking%20panoramic%20aerial%20view%20three%20majestic%20volcanoes%20San%20Pedro%20Toliman%20Atitlan%20reflected%20in%20deep%20blue%20water%20colorful%20indigenous%20boats%20at%20dawn%20golden%20mist%20rising%20cinematic%20travel%20photography%20dramatic%20sky&width=1600&height=900&seq=dest-hero-atitlan-v1&orientation=landscape',
    label: 'Lago de Atitlán',
    region: 'Sololá',
  },
  {
    image: 'https://readdy.ai/api/search-image?query=Tikal%20Guatemala%20ancient%20Maya%20temple%20pyramid%20Temple%20I%20Gran%20Jaguar%20rising%20above%20dense%20jungle%20canopy%20morning%20mist%20fog%20dramatic%20clouds%20UNESCO%20world%20heritage%20site%20epic%20wide%20angle%20photography&width=1600&height=900&seq=dest-hero-tikal-v1&orientation=landscape',
    label: 'Tikal',
    region: 'Petén',
  },
  {
    image: 'https://readdy.ai/api/search-image?query=Antigua%20Guatemala%20colonial%20city%20cobblestone%20streets%20colorful%20facades%20Arco%20de%20Santa%20Catalina%20yellow%20arch%20Agua%20volcano%20background%20warm%20golden%20afternoon%20light%20travel%20photography%20vibrant&width=1600&height=900&seq=dest-hero-antigua-v1&orientation=landscape',
    label: 'Antigua Guatemala',
    region: 'Sacatepéquez',
  },
];

export default function DestinosHero() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState<boolean[]>([true, false, false]);

  const goTo = useCallback((idx: number) => {
    setCurrent(idx);
    setLoaded((prev) => {
      const next = [...prev];
      next[idx] = true;
      return next;
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => {
        const next = (prev + 1) % slides.length;
        setLoaded((l) => {
          const arr = [...l];
          arr[next] = true;
          return arr;
        });
        return next;
      });
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[480px] md:h-[700px] overflow-hidden">
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ${idx === current ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden={idx !== current}
        >
          {loaded[idx] && (
            <img
              src={slide.image}
              alt={slide.label}
              className="w-full h-full object-cover object-top"
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={idx === 0 ? 'high' : 'low'}
            />
          )}
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/65 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 md:px-6">
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 md:mb-5 bg-orange-500/90 text-white backdrop-blur-sm">
          Destinos Destacados de Guatemala
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white mb-4 md:mb-5 leading-tight max-w-4xl">
          Descubre la magia de{' '}
          <span className="text-orange-400">Guatemala</span>
        </h1>
        <p className="text-white/80 text-sm md:text-xl max-w-2xl mb-7 md:mb-8 leading-relaxed">
          Rutas turísticas, destinos imperdibles y experiencias únicas que solo Guatemala puede ofrecerte.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="#destinos"
            className="whitespace-nowrap inline-flex items-center justify-center gap-2 px-6 md:px-7 py-3 md:py-3.5 rounded-full bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 transition-all cursor-pointer"
          >
            <i className="ri-map-2-line"></i>
            Explorar destinos
          </a>
          <a
            href="#rutas"
            className="whitespace-nowrap inline-flex items-center justify-center gap-2 px-6 md:px-7 py-3 md:py-3.5 rounded-full bg-white/20 backdrop-blur-sm text-white font-bold text-sm hover:bg-white/30 transition-all cursor-pointer border border-white/30"
          >
            <i className="ri-route-line"></i>
            Ver rutas turísticas
          </a>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-5 md:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goTo(idx)}
            aria-label={`Ir a ${slides[idx].label}`}
            className={`transition-all duration-300 rounded-full cursor-pointer ${idx === current ? 'w-8 h-2 bg-orange-400' : 'w-2 h-2 bg-white/50 hover:bg-white/80'}`}
          />
        ))}
      </div>

      {/* Current location badge */}
      <div className="absolute bottom-5 md:bottom-6 right-4 md:right-6 z-10 flex items-center gap-2 bg-black/40 backdrop-blur-sm rounded-full px-3 md:px-4 py-1.5 md:py-2">
        <i className="ri-map-pin-fill text-orange-400 text-sm"></i>
        <span className="text-white text-xs font-semibold">{slides[current].label}</span>
        <span className="text-white/50 text-xs hidden sm:inline">·</span>
        <span className="text-white/70 text-xs hidden sm:inline">{slides[current].region}</span>
      </div>
    </section>
  );
}
