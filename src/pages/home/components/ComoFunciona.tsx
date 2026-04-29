import { useTranslation } from 'react-i18next';
import AnimatedSection from '@/components/base/AnimatedSection';

export default function ComoFunciona() {
  const { t } = useTranslation();

  const steps = [
    {
      number: '01',
      icon: 'ri-file-list-3-line',
      titleKey: 'how_step1_title',
      descKey: 'how_step1_desc',
      color: 'from-orange-400 to-orange-600',
      bg: 'bg-orange-50',
    },
    {
      number: '02',
      icon: 'ri-user-star-line',
      titleKey: 'how_step2_title',
      descKey: 'how_step2_desc',
      color: 'from-amber-400 to-amber-600',
      bg: 'bg-amber-50',
    },
    {
      number: '03',
      icon: 'ri-store-2-line',
      titleKey: 'how_step3_title',
      descKey: 'how_step3_desc',
      color: 'from-yellow-400 to-orange-500',
      bg: 'bg-yellow-50',
    },
    {
      number: '04',
      icon: 'ri-rocket-2-line',
      titleKey: 'how_step4_title',
      descKey: 'how_step4_desc',
      color: 'from-orange-500 to-red-500',
      bg: 'bg-orange-50',
    },
    {
      number: '05',
      icon: 'ri-bank-card-line',
      titleKey: 'how_step5_title',
      descKey: 'how_step5_desc',
      color: 'from-green-400 to-emerald-600',
      bg: 'bg-green-50',
    },
  ];

  return (
    <section id="como-funciona" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection animation="fade-up" className="text-center mb-16">
          <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            {t('how_badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            {t('how_title')}
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            {t('how_desc')}
          </p>
        </AnimatedSection>

        {/* Steps */}
        <div className="relative">
          {/* Connector line desktop */}
          <div className="hidden lg:block absolute top-14 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-orange-200 via-amber-200 to-green-200 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, i) => (
              <AnimatedSection key={i} animation="fade-up" delay={i * 100}>
                <div className="flex flex-col items-center text-center group">
                  <div className={`relative w-28 h-28 flex items-center justify-center rounded-full bg-gradient-to-br ${step.color} mb-5 transition-transform group-hover:-translate-y-1`}>
                    <i className={`${step.icon} text-white text-3xl`}></i>
                    <div className="absolute -top-1 -right-1 w-7 h-7 flex items-center justify-center bg-white rounded-full border-2 border-orange-200">
                      <span className="text-xs font-extrabold text-orange-500">{step.number}</span>
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-2">{t(step.titleKey)}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{t(step.descKey)}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <AnimatedSection animation="fade-up" delay={200}>
          <div className="mt-16 bg-gradient-to-r from-orange-50 to-amber-50 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-orange-100">
            <div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-2">{t('how_cta_title')}</h3>
              <p className="text-gray-500 text-sm">{t('how_cta_desc')}</p>
            </div>
            <a
              href="#registro"
              className="whitespace-nowrap inline-flex items-center gap-2 px-8 py-4 rounded-full bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 transition-colors cursor-pointer flex-shrink-0"
            >
              <i className="ri-user-add-line"></i>
              {t('how_cta_btn')}
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
