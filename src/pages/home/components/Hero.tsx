import { useEffect, useRef, useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

const slides = [
  {
    image: 'https://readdy.ai/api/search-image?query=Lake%20Atitlan%20Guatemala%20breathtaking%20panoramic%20view%20deep%20blue%20water%20three%20majestic%20volcanoes%20San%20Pedro%20Toliman%20Atitlan%20colorful%20indigenous%20villages%20shoreline%20lush%20tropical%20vegetation%20golden%20sunset%20warm%20orange%20tones%20cinematic%20wide%20angle%20photography%20stunning&width=1440&height=900&seq=hero-atitlan-zigo-v2&orientation=landscape',
    label: 'Lago de Atitlán',
    region: 'Sololá',
  },
  {
    image: 'https://readdy.ai/api/search-image?query=Antigua%20Guatemala%20colonial%20city%20aerial%20view%20cobblestone%20streets%20colorful%20buildings%20Arco%20de%20Santa%20Catalina%20yellow%20arch%20Volcan%20de%20Agua%20background%20warm%20golden%20hour%20light%20dramatic%20sky%20beautiful%20UNESCO%20heritage%20travel%20photography&width=1440&height=900&seq=hero-antigua-zigo-v1&orientation=landscape',
    label: 'Antigua Guatemala',
    region: 'Sacatepéquez',
  },
  {
    image: 'https://readdy.ai/api/search-image?query=Tikal%20Guatemala%20ancient%20Maya%20pyramid%20Temple%20I%20rising%20above%20dense%20jungle%20canopy%20morning%20mist%20golden%20sunrise%20dramatic%20clouds%20UNESCO%20world%20heritage%20site%20epic%20wide%20angle%20cinematic%20photography%20lush%20tropical%20forest&width=1440&height=900&seq=hero-tikal-zigo-v1&orientation=landscape',
    label: 'Tikal',
    region: 'Petén',
  },
];

export default function Hero() {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState<boolean[]>([true, false, false]);

  const logoRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback((idx: number) => {
    setCurrent(idx);
    setLoaded((prev) => {
      const next = [...prev];
      next[idx] = true;
      return next;
    });
  }, []);

  // Auto-advance slider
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

  // Entrance animations
  useEffect(() => {
    const elements = [
      { ref: logoRef, delay: 0 },
      { ref: badgeRef, delay: 200 },
      { ref: titleRef, delay: 400 },
      { ref: descRef, delay: 580 },
      { ref: btnsRef, delay: 740 },
      { ref: statsRef, delay: 920 },
    ];

    const timers: ReturnType<typeof setTimeout>[] = [];

    elements.forEach(({ ref, delay }) => {
      if (ref.current) {
        ref.current.style.opacity = '0';
        ref.current.style.transform = 'translateY(36px)';
        ref.current.style.transition =
          'opacity 0.75s cubic-bezier(0.22,1,0.36,1), transform 0.75s cubic-bezier(0.22,1,0.36,1)';
        const timer = setTimeout(() => {
          if (ref.current) {
            ref.current.style.opacity = '1';
            ref.current.style.transform = 'translateY(0)';
          }
        }, delay);
        timers.push(timer);
      }
    });

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Slider backgrounds */}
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
      <div className="absolute inset-0 bg-gradient-to-br from-black/65 via-black/45 to-orange-900/55 pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 md:px-6 text-center">
        {/* Logo */}
        <div ref={logoRef} className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-orange-500/30 blur-3xl scale-[2]"></div>
            <img
              src="https://static.readdy.ai/image/eca6f2bfdd83cf542937be33ff1b48f8/0b747ad58dcd8d25f89c074b7846c9a5.png"
              alt="Zigo Logo"
              className="relative h-28 md:h-44 w-auto object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        <div ref={badgeRef} className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse inline-block"></span>
          <span className="text-white/90 text-xs font-medium tracking-widest uppercase">{t('hero_badge')}</span>
        </div>

        <h1 ref={titleRef} className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
          <strong>{t('hero_title')}</strong>
          <span className="block text-orange-400 italic font-light text-3xl md:text-5xl mt-1">
            {t('hero_subtitle')}
          </span>
        </h1>

        <p ref={descRef} className="text-white/80 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          {t('hero_desc')}
        </p>

        <div ref={btnsRef} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#registro"
            className="whitespace-nowrap inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-orange-500 text-white font-bold text-base hover:bg-orange-600 transition-all cursor-pointer"
          >
            <i className="ri-user-add-line"></i>
            {t('hero_cta_primary')}
          </a>
          <a
            href="#beneficios"
            className="whitespace-nowrap inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold text-base hover:bg-white/20 transition-all cursor-pointer"
          >
            <i className="ri-arrow-down-line"></i>
            {t('hero_cta_secondary')}
          </a>
        </div>

        {/* Stats */}
        <div ref={statsRef} className="mt-14 md:mt-16 grid grid-cols-3 gap-4 md:gap-6 max-w-xl mx-auto">
          {[
            { value: '446+', labelKey: 'hero_stat1_socios' },
            { value: '100%', labelKey: 'hero_stat2' },
            { value: '24/7', labelKey: 'hero_stat3' },
          ].map((s) => (
            <div key={s.labelKey} className="text-center">
              <div className="text-2xl md:text-3xl font-extrabold text-orange-400">{s.value}</div>
              <div className="text-white/70 text-xs mt-1">{t(s.labelKey)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-16 md:bottom-20 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goTo(idx)}
            aria-label={`Ir a ${slides[idx].label}`}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              idx === current ? 'w-8 h-2 bg-orange-400' : 'w-2 h-2 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>

      {/* Location badge */}
      <div className="absolute bottom-16 md:bottom-20 right-4 md:right-8 z-10 flex items-center gap-2 bg-black/40 backdrop-blur-sm rounded-full px-3 md:px-4 py-1.5 md:py-2">
        <i className="ri-map-pin-fill text-orange-400 text-sm"></i>
        <span className="text-white text-xs font-semibold">{slides[current].label}</span>
        <span className="text-white/50 text-xs hidden sm:inline">·</span>
        <span className="text-white/70 text-xs hidden sm:inline">{slides[current].region}</span>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce z-10">
        <div className="w-px h-6 bg-white/40"></div>
        <i className="ri-arrow-down-s-line text-white/50 text-lg"></i>
      </div>
    </section>
  );
}
