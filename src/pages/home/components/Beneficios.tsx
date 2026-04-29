import { useTranslation } from 'react-i18next';
import AnimatedSection from '@/components/base/AnimatedSection';

export default function Beneficios() {
  const { t } = useTranslation();

  const benefits = [
    { icon: 'ri-global-line', titleKey: 'ben1_title', descKey: 'ben1_desc', color: 'bg-orange-50 text-orange-500' },
    { icon: 'ri-money-dollar-circle-line', titleKey: 'ben2_title', descKey: 'ben2_desc', color: 'bg-amber-50 text-amber-500' },
    { icon: 'ri-bar-chart-2-line', titleKey: 'ben3_title', descKey: 'ben3_desc', color: 'bg-orange-50 text-orange-500' },
    { icon: 'ri-customer-service-2-line', titleKey: 'ben4_title', descKey: 'ben4_desc', color: 'bg-amber-50 text-amber-500' },
    { icon: 'ri-star-line', titleKey: 'ben5_title', descKey: 'ben5_desc', color: 'bg-orange-50 text-orange-500' },
    { icon: 'ri-calendar-check-line', titleKey: 'ben6_title', descKey: 'ben6_desc', color: 'bg-amber-50 text-amber-500' },
  ];

  const testimonials: { quoteKey: string; nameKey: string; roleKey: string }[] = [];

  return (
    <section id="beneficios" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection animation="fade-up" className="text-center mb-14">
          <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            {t('ben_badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            {t('ben_title')}
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            {t('ben_desc')}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <AnimatedSection key={b.titleKey} animation="fade-up" delay={i * 80}>
              <div className="group p-6 rounded-2xl border border-gray-100 hover:border-orange-200 transition-all hover:-translate-y-1 cursor-default h-full">
                <div className={`w-12 h-12 flex items-center justify-center rounded-xl mb-4 ${b.color}`}>
                  <i className={`${b.icon} text-xl`}></i>
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{t(b.titleKey)}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{t(b.descKey)}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>


      </div>
    </section>
  );
}
