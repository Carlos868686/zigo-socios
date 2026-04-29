import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import AnimatedSection from '@/components/base/AnimatedSection';

export default function FAQ() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: t('faq1_q'), a: t('faq1_a') },
    { q: t('faq2_q'), a: t('faq2_a') },
    { q: t('faq3_q'), a: t('faq3_a') },
    { q: t('faq4_q'), a: t('faq4_a') },
    { q: t('faq5_q'), a: t('faq5_a') },
    { q: t('faq6_q'), a: t('faq6_a') },
    { q: t('faq7_q'), a: t('faq7_a') },
    { q: t('faq8_q'), a: t('faq8_a') },
    { q: t('faq9_q'), a: t('faq9_a') },
  ];

  return (
    <section id="faq" className="py-20 bg-[#faf9f7]">
      <div className="max-w-4xl mx-auto px-6">
        <AnimatedSection animation="fade-up" className="text-center mb-14">
          <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            {t('faq_badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            {t('faq_title')}
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            {t('faq_desc')}
          </p>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={100}>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  openIndex === i
                    ? 'border-orange-200 bg-white'
                    : 'border-gray-100 bg-white hover:border-orange-100'
                }`}
              >
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                >
                  <span className="text-sm font-semibold text-gray-900 pr-4">{faq.q}</span>
                  <div className={`w-7 h-7 flex items-center justify-center rounded-full flex-shrink-0 transition-all duration-200 ${
                    openIndex === i ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-500'
                  }`}>
                    <i className={`${openIndex === i ? 'ri-subtract-line' : 'ri-add-line'} text-sm`}></i>
                  </div>
                </button>
                {openIndex === i && (
                  <div className="px-6 pb-5">
                    <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={150} className="mt-10 text-center">
          <p className="text-gray-500 text-sm mb-4">
            {t('faq_badge') === 'Preguntas Frecuentes'
              ? '¿Tienes más preguntas? Escríbenos directamente.'
              : 'Have more questions? Write to us directly.'}
          </p>
          <a
            href="mailto:hello@travelzigo.com"
            className="whitespace-nowrap inline-flex items-center gap-2 px-6 py-3 rounded-full border border-orange-300 text-orange-600 text-sm font-semibold hover:bg-orange-50 transition-colors cursor-pointer"
          >
            <i className="ri-mail-line"></i>
            hello@travelzigo.com
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
