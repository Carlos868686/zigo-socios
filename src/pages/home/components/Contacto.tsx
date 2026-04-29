import { useTranslation } from 'react-i18next';
import AnimatedSection from '@/components/base/AnimatedSection';

export default function Contacto() {
  const { t } = useTranslation();

  const contacts = [
    {
      icon: 'ri-mail-line',
      label: 'Email',
      value: 'hello@travelzigo.com',
      href: 'mailto:hello@travelzigo.com',
      color: 'bg-orange-50 text-orange-500',
    },
    {
      icon: 'ri-instagram-line',
      label: 'Instagram',
      value: '@travelzigo',
      href: 'https://www.instagram.com/travelzigo',
      color: 'bg-pink-50 text-pink-500',
    },
    {
      icon: 'ri-facebook-line',
      label: 'Facebook',
      value: 'travelzigo',
      href: 'https://www.facebook.com/travelzigo/',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: 'ri-tiktok-line',
      label: 'TikTok',
      value: '@travelzigo',
      href: 'https://www.tiktok.com/@travelzigo',
      color: 'bg-gray-50 text-gray-700',
    },
  ];

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <AnimatedSection animation="fade-left">
            <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
              {t('cont_badge')}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
              {t('cont_title')}<br />
              <span className="text-orange-500">{t('cont_title2')}</span>
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              {t('cont_desc')}
            </p>

            <div className="space-y-4">
              {contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className={`w-11 h-11 flex items-center justify-center rounded-xl ${c.color} flex-shrink-0`}>
                    <i className={`${c.icon} text-lg`}></i>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">{c.label}</div>
                    <div className="text-sm font-semibold text-gray-800 group-hover:text-orange-500 transition-colors">
                      {c.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </AnimatedSection>

          {/* Right - image */}
          <AnimatedSection animation="fade-right" delay={100} className="relative">
            <div className="w-full h-80 md:h-96 rounded-2xl overflow-hidden">
              <img
                src="https://readdy.ai/api/search-image?query=friendly%20customer%20support%20team%20Guatemala%20travel%20company%20office%20warm%20tones%20professional%20smiling%20diverse%20team&width=600&height=400&seq=contact-zigo-gt&orientation=landscape"
                alt="Equipo Zigo"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-5 -left-5 bg-white rounded-xl p-4 border border-gray-100 flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-orange-100 rounded-lg">
                <i className="ri-time-line text-orange-500 text-lg"></i>
              </div>
              <div>
                <div className="text-xs text-gray-400">{t('cont_resp')}</div>
                <div className="text-sm font-bold text-gray-900">{t('cont_resp_val')}</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
