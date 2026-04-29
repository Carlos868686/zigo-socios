import { useTranslation } from 'react-i18next';

export default function CTA() {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-gradient-to-r from-orange-500 to-amber-500 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-white -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white translate-x-1/3 translate-y-1/3"></div>
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
          {t('cta_title')}
        </h2>
        <p className="text-white/80 text-base mb-8 max-w-xl mx-auto">
          {t('cta_desc')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <a
            href="#registro"
            className="whitespace-nowrap inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-orange-600 font-bold text-sm hover:bg-orange-50 transition-colors cursor-pointer"
          >
            <i className="ri-user-add-line"></i>
            {t('cta_btn')}
          </a>
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          {[
            { icon: 'ri-price-tag-3-line', textKey: 'cta_feat1' },
            { icon: 'ri-calendar-check-line', textKey: 'cta_feat2' },
            { icon: 'ri-customer-service-2-line', textKey: 'cta_feat3' },
          ].map((f) => (
            <div key={f.textKey} className="flex items-center gap-2 text-white/90 text-sm">
              <div className="w-5 h-5 flex items-center justify-center">
                <i className={`${f.icon} text-base`}></i>
              </div>
              {t(f.textKey)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
