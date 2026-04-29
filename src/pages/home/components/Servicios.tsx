import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import AnimatedSection from '@/components/base/AnimatedSection';

interface ServiceCardProps {
  icon: string;
  nameKey: string;
  descKey: string;
  images: string[];
}

function ServiceCard({ icon, nameKey, descKey, images }: ServiceCardProps) {
  const { t } = useTranslation();
  const [currentImg, setCurrentImg] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [images.length]);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-orange-200 transition-all hover:-translate-y-1 cursor-default">
      <div className="w-full h-40 overflow-hidden relative">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={t(nameKey)}
            className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-1000 ${
              i === currentImg ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        {/* Dots */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentImg(i)}
              className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                i === currentImg ? 'bg-white w-3' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 flex items-center justify-center bg-orange-100 rounded-lg">
            <i className={`${icon} text-orange-500 text-sm`}></i>
          </div>
          <h3 className="text-sm font-bold text-gray-900">{t(nameKey)}</h3>
        </div>
        <p className="text-gray-500 text-xs leading-relaxed">{t(descKey)}</p>
      </div>
    </div>
  );
}

const services: (Omit<ServiceCardProps, 'nameKey' | 'descKey'> & { nameKey: string; descKey: string })[] = [
  {
    icon: 'ri-plane-line',
    nameKey: 'srv1_name',
    descKey: 'srv1_desc',
    images: [
      'https://readdy.ai/api/search-image?query=Guatemala%20City%20La%20Aurora%20International%20Airport%20terminal%20modern%20architecture%20warm%20sunny%20day%20travelers&width=400&height=260&seq=gt-aero-1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=aerial%20view%20Guatemala%20City%20skyline%20mountains%20volcanoes%20background%20golden%20hour%20warm%20tones&width=400&height=260&seq=gt-aero-2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=airplane%20flying%20over%20Guatemala%20green%20mountains%20jungle%20landscape%20tropical%20warm%20tones&width=400&height=260&seq=gt-aero-3&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Guatemala%20airport%20departure%20lounge%20passengers%20travel%20warm%20lighting%20modern&width=400&height=260&seq=gt-aero-4&orientation=landscape',
    ],
  },
  {
    icon: 'ri-hotel-line',
    nameKey: 'srv2_name',
    descKey: 'srv2_desc',
    images: [
      'https://readdy.ai/api/search-image?query=luxury%20boutique%20hotel%20Antigua%20Guatemala%20colonial%20courtyard%20lush%20tropical%20garden%20stone%20fountain%20bougainvillea%20flowers%20arched%20corridors%20warm%20candlelight%20terracotta%20tiles%20elegant%20intimate%20atmosphere%20heritage%20building%20warm%20golden%20tones&width=400&height=260&seq=gt-hotel-boutique-antigua-v1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=boutique%20eco%20lodge%20Lake%20Atitlan%20Guatemala%20stunning%20infinity%20pool%20terrace%20overlooking%20deep%20blue%20lake%20three%20volcanoes%20San%20Pedro%20Toliman%20Atitlan%20sunrise%20golden%20hour%20warm%20tones%20luxurious%20intimate%20natural%20stone%20wood%20decor&width=400&height=260&seq=gt-hotel-atitlan-v1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=jungle%20lodge%20boutique%20hotel%20Peten%20Guatemala%20lush%20tropical%20rainforest%20canopy%20view%20wooden%20bungalow%20elevated%20platform%20natural%20materials%20thatched%20roof%20warm%20earthy%20tones%20near%20Tikal%20Maya%20ruins%20intimate%20eco%20retreat&width=400&height=260&seq=gt-hotel-peten-v1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=boutique%20hotel%20room%20Antigua%20Guatemala%20colonial%20style%20handwoven%20Maya%20textile%20bedspread%20colorful%20huipil%20cushions%20exposed%20stone%20walls%20wooden%20beams%20warm%20amber%20lighting%20local%20artisan%20decor%20authentic%20Guatemalan%20heritage%20intimate%20cozy&width=400&height=260&seq=gt-hotel-boutique-antigua-v2&orientation=landscape',
    ],
  },
  {
    icon: 'ri-taxi-line',
    nameKey: 'srv3_name',
    descKey: 'srv3_desc',
    images: [
      'https://readdy.ai/api/search-image?query=taxi%20transfer%20service%20Guatemala%20City%20streets%20professional%20driver%20warm%20tones&width=400&height=260&seq=gt-taxi-1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=shuttle%20van%20transfer%20Antigua%20Guatemala%20colonial%20streets%20tourists%20warm%20sunny&width=400&height=260&seq=gt-taxi-2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=private%20transfer%20Guatemala%20airport%20professional%20car%20service%20warm%20tones&width=400&height=260&seq=gt-taxi-3&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Guatemala%20road%20trip%20mountains%20landscape%20driver%20professional%20warm%20golden%20hour&width=400&height=260&seq=gt-taxi-4&orientation=landscape',
    ],
  },
  {
    icon: 'ri-restaurant-line',
    nameKey: 'srv4_name',
    descKey: 'srv4_desc',
    images: [
      'https://readdy.ai/api/search-image?query=rustic%20authentic%20restaurant%20interior%20Antigua%20Guatemala%20colonial%20stone%20walls%20wooden%20beams%20colorful%20handwoven%20Maya%20textiles%20on%20chairs%20warm%20candlelight%20clay%20pots%20local%20indigenous%20decor%20earthy%20warm%20tones%20inviting%20traditional%20atmosphere%20roots%20Guatemala&width=400&height=260&seq=gt-rest-antigua-v1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=traditional%20highland%20restaurant%20Quetzaltenango%20Xela%20Guatemala%20cozy%20interior%20stone%20walls%20indigenous%20woven%20tablecloths%20steaming%20pepian%20stew%20clay%20bowls%20local%20Maya%20decor%20warm%20amber%20lighting%20authentic%20Guatemalan%20roots%20culture&width=400&height=260&seq=gt-rest-xela-v1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=open%20air%20jungle%20restaurant%20Peten%20Guatemala%20thatched%20palapa%20roof%20wooden%20tables%20tropical%20lush%20vegetation%20Mayan%20ruins%20nearby%20kak%20ik%20turkey%20stew%20clay%20bowls%20warm%20natural%20light%20authentic%20indigenous%20Maya%20roots%20atmosphere&width=400&height=260&seq=gt-rest-peten-v1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=colonial%20courtyard%20patio%20restaurant%20Antigua%20Guatemala%20bougainvillea%20flowers%20stone%20fountain%20colorful%20walls%20local%20Guatemalan%20traditional%20dishes%20table%20warm%20golden%20afternoon%20light%20authentic%20roots%20culture%20heritage&width=400&height=260&seq=gt-rest-antigua-v2&orientation=landscape',
    ],
  },
  {
    icon: 'ri-map-pin-line',
    nameKey: 'srv5_name',
    descKey: 'srv5_desc',
    images: [
      'https://readdy.ai/api/search-image?query=Tikal%20Guatemala%20ancient%20Mayan%20ruins%20jungle%20tour%20guide%20tourists%20warm%20sunrise&width=400&height=260&seq=gt-tour-1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Lake%20Atitlan%20Guatemala%20boat%20tour%20colorful%20villages%20volcano%20warm%20tones&width=400&height=260&seq=gt-tour-2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Pacaya%20volcano%20Guatemala%20hiking%20tour%20adventure%20warm%20tones%20lava&width=400&height=260&seq=gt-tour-3&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Chichicastenango%20market%20Guatemala%20colorful%20textiles%20tour%20group%20warm%20tones&width=400&height=260&seq=gt-tour-4&orientation=landscape',
    ],
  },
  {
    icon: 'ri-translate-2',
    nameKey: 'srv6_name',
    descKey: 'srv6_desc',
    images: [
      'https://readdy.ai/api/search-image?query=beautiful%20Guatemalan%20indigenous%20woman%20wearing%20vibrant%20colorful%20traditional%20Mayan%20huipil%20traje%20tipico%20well-groomed%20attractive%20face%20confident%20smile%20professional%20translator%20warm%20studio%20lighting%20Guatemala&width=400&height=260&seq=gt-trans-woman-1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=young%20professional%20Hispanic%20Guatemalan%20man%20translator%20interpreter%20smart%20casual%20attire%20confident%20smile%20office%20setting%20warm%20tones%20Guatemala&width=400&height=260&seq=gt-trans-hisp-1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=professional%20Hispanic%20Guatemalan%20woman%20translator%20business%20casual%20attire%20friendly%20smile%20documents%20warm%20tones%20office%20Guatemala&width=400&height=260&seq=gt-trans-hisp-2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=young%20Hispanic%20Guatemalan%20bilingual%20guide%20professional%20attire%20warm%20smile%20confident%20tourism%20Guatemala%20warm%20tones&width=400&height=260&seq=gt-trans-hisp-3&orientation=landscape',
    ],
  },
  {
    icon: 'ri-car-line',
    nameKey: 'srv7_name',
    descKey: 'srv7_desc',
    images: [
      'https://readdy.ai/api/search-image?query=car%20rental%20Guatemala%20City%20modern%20vehicles%20fleet%20warm%20tones%20road&width=400&height=260&seq=gt-car-1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=SUV%204x4%20rental%20Guatemala%20mountains%20roads%20adventure%20warm%20tones&width=400&height=260&seq=gt-car-2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=road%20trip%20Guatemala%20scenic%20route%20mountains%20jungle%20warm%20golden%20hour&width=400&height=260&seq=gt-car-3&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Guatemala%20rental%20car%20keys%20modern%20vehicle%20warm%20tones%20professional%20service&width=400&height=260&seq=gt-car-4&orientation=landscape',
    ],
  },
  {
    icon: 'ri-store-2-line',
    nameKey: 'srv8_name',
    descKey: 'srv8_desc',
    images: [
      'https://readdy.ai/api/search-image?query=Chichicastenango%20indigenous%20Maya%20market%20Guatemala%20vibrant%20colorful%20handwoven%20huipil%20textiles%20stacked%20high%20vendor%20stalls%20incense%20smoke%20Santo%20Tomas%20church%20steps%20traditional%20Maya%20women%20traje%20tipico%20warm%20golden%20morning%20light%20authentic%20cultural%20roots&width=400&height=260&seq=gt-shop-chichi-v1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=San%20Juan%20La%20Laguna%20Guatemala%20artisan%20cooperative%20Maya%20women%20weaving%20natural%20dye%20textiles%20backstrap%20loom%20colorful%20threads%20indigo%20red%20yellow%20Lake%20Atitlan%20background%20authentic%20indigenous%20craft%20roots%20warm%20tones&width=400&height=260&seq=gt-shop-sanjuan-v1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Momostenango%20Guatemala%20traditional%20wool%20blanket%20market%20Maya%20artisans%20thick%20woven%20rugs%20ponchos%20natural%20wool%20earthy%20tones%20highland%20market%20stalls%20authentic%20indigenous%20roots%20warm%20afternoon%20light&width=400&height=260&seq=gt-shop-momostenango-v1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Chichicastenango%20market%20Guatemala%20close%20up%20colorful%20handmade%20jade%20jewelry%20wooden%20masks%20carved%20ceremonial%20objects%20copal%20incense%20Maya%20artisan%20crafts%20authentic%20cultural%20heritage%20warm%20tones&width=400&height=260&seq=gt-shop-chichi-v2&orientation=landscape',
    ],
  },
];

export default function Servicios() {
  const { t } = useTranslation();

  return (
    <section id="servicios" className="py-20 bg-[#faf9f7]">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection animation="fade-up" className="text-center mb-14">
          <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            {t('srv_badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            {t('srv_title')}
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            {t('srv_desc')}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <AnimatedSection key={s.nameKey} animation="fade-up" delay={i * 60}>
              <ServiceCard {...s} />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection animation="fade-up" delay={200} className="mt-12 text-center">
          <a
            href="#registro"
            className="whitespace-nowrap inline-flex items-center gap-2 px-8 py-4 rounded-full bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 transition-colors cursor-pointer"
          >
            <i className="ri-user-add-line"></i>
            {t('srv_cta')}
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
