import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import AnimatedSection from '@/components/base/AnimatedSection';

const testimonials = [
  {
    id: 1,
    name: 'Ana Lucía Pérez',
    business: 'Hotel Boutique Quetzal',
    location: 'Guatemala',
    category: 'hotel',
    categoryIcon: 'ri-hotel-line',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20guatemalan%20woman%20hotel%20owner%20smiling%20warm%20confident%20portrait%20clean%20background&width=120&height=120&seq=socio-ana-lucia&orientation=squarish',
    quote: 'Desde que me registré en Zigo, la visibilidad de mi hotel se multiplicó. Recibo consultas de viajeros de Europa y Norteamérica que nunca hubiera alcanzado por mi cuenta.',
    quoteEn: 'Since I registered with Zigo, my hotel\'s visibility multiplied. I receive inquiries from European and North American travelers I would never have reached on my own.',
    rating: 5,
    stat: '+65% reservas',
    statEn: '+65% bookings',
    color: 'from-amber-50 to-orange-50',
    accent: 'text-orange-500',
    border: 'border-orange-200',
  },
  {
    id: 2,
    name: 'Diego Ajú Tzul',
    business: 'Tours Mayas Atitlán',
    location: 'Lago de Atitlán, Sololá',
    category: 'tours',
    categoryIcon: 'ri-map-2-line',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20guatemalan%20man%20tour%20guide%20smiling%20confident%20portrait%20clean%20background%20outdoor&width=120&height=120&seq=socio-diego-aju&orientation=squarish',
    quote: 'Soy guía de turismo desde hace 12 años y nunca había tenido tanta demanda. Zigo me conecta con grupos de todo el mundo que quieren conocer la cultura maya de Atitlán.',
    quoteEn: 'I\'ve been a tour guide for 12 years and have never had so much demand. Zigo connects me with groups from around the world who want to experience Maya culture at Atitlán.',
    rating: 5,
    stat: '+80% clientes',
    statEn: '+80% clients',
    color: 'from-teal-50 to-cyan-50',
    accent: 'text-teal-600',
    border: 'border-teal-200',
  },
  {
    id: 3,
    name: 'Sofía Morales',
    business: 'Restaurante Sabores de Guatemala',
    location: 'Ciudad de Guatemala',
    category: 'restaurante',
    categoryIcon: 'ri-restaurant-line',
    avatar: 'https://readdy.ai/api/search-image?query=traditional%20guatemalan%20restaurant%20Antigua%20Guatemala%20colonial%20interior%20colorful%20walls%20wooden%20tables%20local%20cuisine%20pepian%20kakik%20warm%20cozy%20atmosphere%20photography&width=120&height=120&seq=socio-rest-antigua-v2&orientation=squarish',
    quote: 'Mi restaurante de comida típica guatemalteca ahora aparece en los itinerarios de los turistas. Los viajeros llegan específicamente a probar nuestro pepián y kak\'ik. ¡Es increíble!',
    quoteEn: 'My traditional Guatemalan restaurant now appears in tourist itineraries. Travelers come specifically to try our pepián and kak\'ik. It\'s incredible!',
    rating: 5,
    stat: '+50% comensales',
    statEn: '+50% diners',
    color: 'from-rose-50 to-pink-50',
    accent: 'text-rose-500',
    border: 'border-rose-200',
  },
  {
    id: 4,
    name: 'Marcos Hernández',
    business: 'Traslados Express GT',
    location: 'Aeropuerto La Aurora, Guatemala',
    category: 'traslados',
    categoryIcon: 'ri-taxi-line',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20guatemalan%20man%20driver%20transport%20service%20smiling%20confident%20portrait%20clean%20background&width=120&height=120&seq=socio-marcos-hndz&orientation=squarish',
    quote: 'Tengo 3 vehículos y antes solo trabajaba con agencias locales. Con Zigo ahora tengo reservas directas de turistas internacionales. Mis ingresos aumentaron considerablemente.',
    quoteEn: 'I have 3 vehicles and used to only work with local agencies. With Zigo I now have direct bookings from international tourists. My income has increased considerably.',
    rating: 5,
    stat: '+3x ingresos',
    statEn: '+3x income',
    color: 'from-blue-50 to-indigo-50',
    accent: 'text-indigo-500',
    border: 'border-indigo-200',
  },
  {
    id: 5,
    name: 'Ixchel Coyoy',
    business: 'Artesanías Ixchel',
    location: 'Chichicastenango, Quiché',
    category: 'tienda',
    categoryIcon: 'ri-store-2-line',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20guatemalan%20indigenous%20woman%20artisan%20crafts%20shop%20owner%20smiling%20colorful%20traditional%20clothing%20portrait&width=120&height=120&seq=socio-ixchel-coyoy&orientation=squarish',
    quote: 'Vendo textiles mayas hechos a mano. Gracias a Zigo, turistas de Japón, Alemania y Estados Unidos llegan a mi tienda. Mis tejidos ahora viajan por todo el mundo.',
    quoteEn: 'I sell handmade Maya textiles. Thanks to Zigo, tourists from Japan, Germany and the United States come to my shop. My weavings now travel around the world.',
    rating: 5,
    stat: '+120% ventas',
    statEn: '+120% sales',
    color: 'from-purple-50 to-violet-50',
    accent: 'text-violet-500',
    border: 'border-violet-200',
  },
  {
    id: 6,
    name: 'Roberto Samayoa',
    business: 'Renta de Autos Samayoa',
    location: 'Flores, Petén',
    category: 'autos',
    categoryIcon: 'ri-car-line',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20guatemalan%20man%20car%20rental%20business%20owner%20smiling%20confident%20portrait%20clean%20background&width=120&height=120&seq=socio-roberto-sam&orientation=squarish',
    quote: 'Tengo mi negocio de renta de autos en Petén, cerca de Tikal. Zigo me trajo clientes que quieren explorar la selva y las ruinas mayas. El negocio nunca había ido tan bien.',
    quoteEn: 'I have my car rental business in Petén, near Tikal. Zigo brought me clients who want to explore the jungle and Maya ruins. Business has never been so good.',
    rating: 5,
    stat: '+90% ocupación',
    statEn: '+90% occupancy',
    color: 'from-green-50 to-emerald-50',
    accent: 'text-emerald-600',
    border: 'border-emerald-200',
  },
];

export default function SociosDestacados() {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language === 'en';
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="socios-destacados" className="py-24 bg-gradient-to-b from-[#fdf8f3] to-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-16">
          <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-5">
            {t('socios_badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            {t('socios_title')}{' '}
            <span className="text-orange-500">{t('socios_title2')}</span>
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            {t('socios_subtitle')}
          </p>
        </AnimatedSection>

        {/* Featured testimonial */}
        <AnimatedSection animation="fade-up" delay={100} className="mb-10">
          <div className={`relative rounded-2xl border ${testimonials[activeIdx].border} bg-gradient-to-br ${testimonials[activeIdx].color} p-8 md:p-10 transition-all duration-500`}>
            {/* Quote icon */}
            <div className={`absolute top-6 right-8 text-7xl font-serif leading-none ${testimonials[activeIdx].accent} opacity-20 select-none`}>"</div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden border-2 border-white">
                  <img
                    src={testimonials[activeIdx].avatar}
                    alt={testimonials[activeIdx].name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonials[activeIdx].rating }).map((_, i) => (
                    <i key={i} className="ri-star-fill text-amber-400 text-sm"></i>
                  ))}
                </div>

                <blockquote className="text-gray-700 text-base md:text-lg leading-relaxed mb-6 italic">
                  "{isEn ? testimonials[activeIdx].quoteEn : testimonials[activeIdx].quote}"
                </blockquote>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <div className="font-bold text-gray-900 text-base">{testimonials[activeIdx].name}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <div className={`w-5 h-5 flex items-center justify-center ${testimonials[activeIdx].accent}`}>
                        <i className={`${testimonials[activeIdx].categoryIcon} text-sm`}></i>
                      </div>
                      <span className="text-sm text-gray-600">{testimonials[activeIdx].business}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <i className="ri-map-pin-line text-gray-400 text-xs"></i>
                      <span className="text-xs text-gray-400">{testimonials[activeIdx].location}</span>
                    </div>
                  </div>
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border ${testimonials[activeIdx].border}`}>
                    <i className="ri-arrow-up-line text-green-500 text-sm"></i>
                    <span className={`font-bold text-sm ${testimonials[activeIdx].accent}`}>
                      {isEn ? testimonials[activeIdx].statEn : testimonials[activeIdx].stat}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Thumbnails grid */}
        <AnimatedSection animation="fade-up" delay={150}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {testimonials.map((t2, idx) => (
              <button
                key={t2.id}
                onClick={() => setActiveIdx(idx)}
                className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                  activeIdx === idx
                    ? `border-orange-400 bg-orange-50`
                    : 'border-gray-100 bg-white hover:border-orange-200 hover:bg-orange-50/50'
                }`}
              >
                <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-white">
                  <img
                    src={t2.avatar}
                    alt={t2.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="text-center">
                  <div className="text-xs font-semibold text-gray-800 leading-tight">{t2.name.split(' ')[0]}</div>
                  <div className={`text-xs ${t2.accent} font-medium`}>
                    {isEn ? t2.statEn : t2.stat}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Bottom CTA */}
        <AnimatedSection animation="fade-up" delay={200} className="mt-14 text-center">
          <p className="text-gray-500 text-sm mb-4">{t('socios_cta_desc')}</p>
          <a
            href="#registro"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full transition-colors cursor-pointer whitespace-nowrap"
          >
            <i className="ri-user-add-line"></i>
            {t('socios_cta_btn')}
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
