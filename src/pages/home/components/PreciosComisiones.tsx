import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import AnimatedSection from '@/components/base/AnimatedSection';

interface PlanCardProps {
  icon: string;
  titleKey: string;
  percentKey: string;
  descKey: string;
  featuresKeys: string[];
  highlighted?: boolean;
}

function PlanCard({ icon, titleKey, percentKey, descKey, featuresKeys, highlighted }: PlanCardProps) {
  const { t } = useTranslation();
  return (
    <div
      className={`relative rounded-2xl p-6 border transition-all ${
        highlighted
          ? 'bg-orange-500 border-orange-400 text-white'
          : 'bg-white border-gray-100 text-gray-900 hover:border-orange-200'
      }`}
    >
      {highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-amber-400 text-amber-900 text-xs font-bold px-4 py-1 rounded-full">
          {t('precio_popular')}
        </div>
      )}
      <div className={`w-12 h-12 flex items-center justify-center rounded-xl mb-4 ${highlighted ? 'bg-white/20' : 'bg-orange-100'}`}>
        <i className={`${icon} text-xl ${highlighted ? 'text-white' : 'text-orange-500'}`}></i>
      </div>
      <h3 className={`text-base font-bold mb-1 ${highlighted ? 'text-white' : 'text-gray-900'}`}>{t(titleKey)}</h3>
      <div className={`text-4xl font-extrabold mb-1 ${highlighted ? 'text-white' : 'text-orange-500'}`}>
        {t(percentKey)}
      </div>
      <p className={`text-xs mb-5 leading-relaxed ${highlighted ? 'text-white/80' : 'text-gray-500'}`}>{t(descKey)}</p>
      <ul className="space-y-2">
        {featuresKeys.map((fk) => (
          <li key={fk} className="flex items-start gap-2 text-xs">
            <div className={`w-4 h-4 flex items-center justify-center flex-shrink-0 mt-0.5 ${highlighted ? '' : ''}`}>
              <i className={`ri-check-line text-sm font-bold ${highlighted ? 'text-amber-300' : 'text-orange-500'}`}></i>
            </div>
            <span className={highlighted ? 'text-white/90' : 'text-gray-600'}>{t(fk)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const plans: PlanCardProps[] = [
  {
    icon: 'ri-store-2-line',
    titleKey: 'precio_plan1_title',
    percentKey: 'precio_plan1_pct',
    descKey: 'precio_plan1_desc',
    featuresKeys: [
      'precio_plan1_f1',
      'precio_plan1_f2',
      'precio_plan1_f3',
      'precio_plan1_f4',
    ],
  },
  {
    icon: 'ri-rocket-line',
    titleKey: 'precio_plan2_title',
    percentKey: 'precio_plan2_pct',
    descKey: 'precio_plan2_desc',
    featuresKeys: [
      'precio_plan2_f1',
      'precio_plan2_f2',
      'precio_plan2_f3',
      'precio_plan2_f4',
      'precio_plan2_f5',
    ],
    highlighted: true,
  },
  {
    icon: 'ri-building-line',
    titleKey: 'precio_plan3_title',
    percentKey: 'precio_plan3_pct',
    descKey: 'precio_plan3_desc',
    featuresKeys: [
      'precio_plan3_f1',
      'precio_plan3_f2',
      'precio_plan3_f3',
      'precio_plan3_f4',
    ],
  },
];

const faqs = [
  { qKey: 'precio_faq1_q', aKey: 'precio_faq1_a' },
  { qKey: 'precio_faq2_q', aKey: 'precio_faq2_a' },
  { qKey: 'precio_faq3_q', aKey: 'precio_faq3_a' },
];

export default function PreciosComisiones() {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="precios" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-14">
          <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            {t('precio_badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            {t('precio_title')}
          </h2>
          <p className="text-gray-500 text-base max-w-2xl mx-auto">
            {t('precio_desc')}
          </p>
        </AnimatedSection>

        {/* Highlight banner */}
        <AnimatedSection animation="fade-up" delay={80} className="mb-12">
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-100 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="w-16 h-16 flex items-center justify-center bg-orange-500 rounded-2xl flex-shrink-0">
              <i className="ri-hand-coin-line text-white text-3xl"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-extrabold text-gray-900 mb-1">{t('precio_banner_title')}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{t('precio_banner_desc')}</p>
            </div>
            <div className="flex flex-col items-center md:items-end gap-1 flex-shrink-0">
              <div className="text-4xl font-extrabold text-orange-500">{t('precio_banner_pct')}</div>
              <div className="text-xs text-gray-500 whitespace-nowrap">{t('precio_banner_sub')}</div>
            </div>
          </div>
        </AnimatedSection>



        {/* How it works */}
        <AnimatedSection animation="fade-up" delay={100} className="mb-16">
          <div className="bg-[#faf9f7] rounded-2xl p-8">
            <h3 className="text-xl font-extrabold text-gray-900 mb-8 text-center">{t('precio_how_title')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: 'ri-user-add-line', stepKey: 'precio_step1_title', descKey: 'precio_step1_desc', num: '01' },
                { icon: 'ri-calendar-check-line', stepKey: 'precio_step2_title', descKey: 'precio_step2_desc', num: '02' },
                { icon: 'ri-money-dollar-circle-line', stepKey: 'precio_step3_title', descKey: 'precio_step3_desc', num: '03' },
                { icon: 'ri-bank-card-line', stepKey: 'precio_step4_title', descKey: 'precio_step4_desc', num: '04' },
              ].map((step) => (
                <div key={step.num} className="flex flex-col items-center text-center">
                  <div className="relative mb-4">
                    <div className="w-14 h-14 flex items-center justify-center bg-orange-100 rounded-2xl">
                      <i className={`${step.icon} text-orange-500 text-2xl`}></i>
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 flex items-center justify-center bg-orange-500 text-white text-xs font-bold rounded-full">
                      {step.num}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-gray-900 mb-1">{t(step.stepKey)}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{t(step.descKey)}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>



        {/* Mini FAQ */}
        <AnimatedSection animation="fade-up" delay={140} className="mb-12">
          <h3 className="text-xl font-extrabold text-gray-900 mb-6 text-center">{t('precio_faq_title')}</h3>
          <div className="space-y-3 max-w-3xl mx-auto">
            {faqs.map((faq, i) => (
              <div key={faq.qKey} className="border border-gray-100 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <span className="text-sm font-semibold text-gray-900">{t(faq.qKey)}</span>
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <i className={`ri-arrow-down-s-line text-gray-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}></i>
                  </div>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-50">
                    <p className="pt-3">{t(faq.aKey)}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection animation="fade-up" delay={160} className="text-center">
          <a
            href="#registro"
            className="whitespace-nowrap inline-flex items-center gap-2 px-8 py-4 rounded-full bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 transition-colors cursor-pointer"
          >
            <i className="ri-user-add-line"></i>
            {t('precio_cta')}
          </a>
          <p className="text-gray-400 text-xs mt-3">{t('precio_cta_sub')}</p>
        </AnimatedSection>
      </div>
    </section>
  );
}
