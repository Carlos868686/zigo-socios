import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface CounterItemProps {
  target: number;
  suffix?: string;
  label: string;
  icon: string;
  duration?: number;
}

function CounterItem({ target, suffix = '', label, icon, duration = 2000 }: CounterItemProps) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const steps = 60;
    const increment = target / steps;
    const interval = duration / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, interval);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center group">
      <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-orange-100 mb-4 group-hover:bg-orange-500 transition-colors duration-300">
        <i className={`${icon} text-2xl text-orange-500 group-hover:text-white transition-colors duration-300`}></i>
      </div>
      <div className="text-4xl md:text-5xl font-extrabold text-gray-900 tabular-nums">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm text-gray-500 mt-2 font-medium">{label}</div>
    </div>
  );
}

export default function Counter() {
  const { t } = useTranslation();

  const stats = [
    { target: 446, suffix: '+', label: t('counter_socios'), icon: 'ri-user-star-line' },
    { target: 18, suffix: '+', label: t('counter_ciudades'), icon: 'ri-map-pin-2-line' },
    { target: 8, suffix: '+', label: t('counter_servicios'), icon: 'ri-briefcase-4-line' },
    { target: 5000, suffix: '+', label: t('counter_viajeros'), icon: 'ri-flight-takeoff-line' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            {t('counter_title')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            {t('counter_title')}
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            {t('counter_desc')}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 md:gap-16">
          {stats.map((s) => (
            <CounterItem
              key={s.label}
              target={s.target}
              suffix={s.suffix}
              label={s.label}
              icon={s.icon}
            />
          ))}
        </div>

        {/* Guatemala departments visual */}
        <div className="mt-14 flex flex-wrap justify-center gap-2">
          {[
            'Guatemala', 'Quetzaltenango', 'Escuintla', 'Sacatepéquez',
            'Chimaltenango', 'Alta Verapaz', 'Huehuetenango', 'San Marcos',
            'Petén', 'Izabal', 'Retalhuleu', 'Suchitepéquez',
            'Jalapa', 'Jutiapa', 'El Progreso', 'Baja Verapaz',
            'Totonicapán', 'Sololá',
          ].map((dept, i) => (
            <span
              key={dept}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                i < 18
                  ? 'bg-orange-100 text-orange-700 border border-orange-200'
                  : 'bg-gray-100 text-gray-400 border border-gray-200'
              }`}
            >
              {dept}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
