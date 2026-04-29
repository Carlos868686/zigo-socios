import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import AnimatedSection from '@/components/base/AnimatedSection';

interface GalleryItem {
  id: string;
  imageUrl: string;
  location: string;
  descKey: string;
  category: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 'atitlan',
    imageUrl: 'https://readdy.ai/api/search-image?query=Lake%20Atitlan%20Guatemala%20stunning%20panoramic%20view%20with%20three%20volcanoes%20San%20Pedro%20Toliman%20Atitlan%20reflected%20in%20crystal%20clear%20blue%20water%20indigenous%20Maya%20village%20colorful%20boats%20golden%20sunset%20warm%20tones%20cinematic%20photography&width=800&height=600&seq=gt-gallery-atitlan-01&orientation=landscape',
    location: 'Lago de Atitlán',
    descKey: 'gallery_atitlan_desc',
    category: 'Naturaleza',
  },
  {
    id: 'antigua',
    imageUrl: 'https://readdy.ai/api/search-image?query=Antigua%20Guatemala%20colonial%20architecture%20cobblestone%20streets%20colorful%20buildings%20Arco%20de%20Santa%20Catalina%20yellow%20arch%20Agua%20volcano%20background%20warm%20afternoon%20light%20travel%20photography%20vibrant%20colors&width=800&height=600&seq=gt-gallery-antigua-01&orientation=landscape',
    location: 'Antigua Guatemala',
    descKey: 'gallery_antigua_desc',
    category: 'Cultura',
  },
  {
    id: 'tikal',
    imageUrl: 'https://readdy.ai/api/search-image?query=Tikal%20Guatemala%20ancient%20Maya%20pyramid%20temple%20rising%20above%20jungle%20canopy%20misty%20morning%20fog%20dramatic%20sky%20archaeological%20site%20UNESCO%20heritage%20cinematic%20wide%20angle%20photography%20lush%20tropical%20forest&width=800&height=600&seq=gt-gallery-tikal-01&orientation=landscape',
    location: 'Tikal, Petén',
    descKey: 'gallery_tikal_desc',
    category: 'Historia',
  },
  {
    id: 'chichicastenango',
    imageUrl: 'https://readdy.ai/api/search-image?query=Chichicastenango%20Guatemala%20indigenous%20market%20colorful%20textiles%20handwoven%20fabrics%20Maya%20women%20traditional%20huipil%20clothing%20vibrant%20colors%20artisan%20crafts%20outdoor%20market%20stalls%20warm%20sunlight%20photography&width=800&height=600&seq=gt-gallery-chichi-01&orientation=landscape',
    location: 'Chichicastenango',
    descKey: 'gallery_chichi_desc',
    category: 'Cultura',
  },
  {
    id: 'semuc',
    imageUrl: 'https://readdy.ai/api/search-image?query=Semuc%20Champey%20Guatemala%20natural%20limestone%20pools%20turquoise%20emerald%20green%20water%20jungle%20waterfall%20paradise%20tropical%20lush%20vegetation%20aerial%20view%20stunning%20nature%20photography&width=800&height=600&seq=gt-gallery-semuc-01&orientation=landscape',
    location: 'Semuc Champey',
    descKey: 'gallery_semuc_desc',
    category: 'Naturaleza',
  },
  {
    id: 'pacaya',
    imageUrl: 'https://readdy.ai/api/search-image?query=Pacaya%20volcano%20Guatemala%20active%20lava%20flow%20glowing%20red%20orange%20at%20night%20dramatic%20volcanic%20eruption%20hikers%20silhouette%20adventure%20travel%20photography%20dark%20sky%20stars&width=800&height=600&seq=gt-gallery-pacaya-01&orientation=landscape',
    location: 'Volcán Pacaya',
    descKey: 'gallery_pacaya_desc',
    category: 'Aventura',
  },
  {
    id: 'livingston',
    imageUrl: 'https://readdy.ai/api/search-image?query=Livingston%20Guatemala%20Caribbean%20coast%20Garifuna%20culture%20colorful%20fishing%20boats%20turquoise%20sea%20tropical%20beach%20palm%20trees%20vibrant%20community%20photography%20warm%20tropical%20light&width=800&height=600&seq=gt-gallery-livingston-01&orientation=landscape',
    location: 'Livingston, Izabal',
    descKey: 'gallery_livingston_desc',
    category: 'Playa',
  },
  {
    id: 'artesanias',
    imageUrl: 'https://readdy.ai/api/search-image?query=Guatemala%20artisan%20crafts%20colorful%20handmade%20textiles%20pottery%20jade%20jewelry%20traditional%20weaving%20loom%20Maya%20woman%20creating%20beautiful%20fabric%20vibrant%20colors%20cultural%20heritage%20photography&width=800&height=600&seq=gt-gallery-artesanias-01&orientation=landscape',
    location: 'Artesanías Mayas',
    descKey: 'gallery_artesanias_desc',
    category: 'Cultura',
  },
];

const categories = ['Todos', 'Naturaleza', 'Cultura', 'Historia', 'Aventura', 'Playa'];

export default function GaleriaGuatemala() {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered = activeCategory === 'Todos'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section id="galeria" className="py-20 md:py-28" style={{ background: 'rgb(250, 248, 245)' }}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ background: 'rgba(249,115,22,0.1)', color: '#ea580c' }}>
            {t('gallery_badge')}
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            {t('gallery_title')}
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
            {t('gallery_desc')}
          </p>
        </AnimatedSection>

        {/* Category Filter */}
        <AnimatedSection animation="fade-up" delay={80} className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-orange-50 hover:text-orange-600 border border-gray-200'
              }`}
            >
              {t(`gallery_cat_${cat.toLowerCase()}`) || cat}
            </button>
          ))}
        </AnimatedSection>

        {/* Masonry-style Grid */}
        <AnimatedSection animation="fade-up" delay={120}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filtered.map((item, index) => {
              const isFeatured = index === 0 || index === 4;
              return (
                <div
                  key={item.id}
                  onClick={() => setLightboxItem(item)}
                  className={`group relative overflow-hidden rounded-xl cursor-pointer ${
                    isFeatured ? 'sm:col-span-2 sm:row-span-2' : ''
                  }`}
                  style={{ height: isFeatured ? '380px' : '220px' }}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.location}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-500/90 text-white backdrop-blur-sm">
                      {item.category}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="flex items-center gap-1.5 mb-1">
                      <i className="ri-map-pin-line text-orange-400 text-sm"></i>
                      <span className="text-white font-bold text-sm">{item.location}</span>
                    </div>
                    <p className="text-white/80 text-xs leading-relaxed line-clamp-2">
                      {t(item.descKey)}
                    </p>
                  </div>
                  <div className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <i className="ri-zoom-in-line text-white text-sm"></i>
                  </div>
                </div>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Bottom CTA */}
        <AnimatedSection animation="fade-up" delay={150} className="text-center mt-14">
          <p className="text-gray-500 text-sm mb-4">{t('gallery_cta_desc')}</p>
          <a
            href="#registro"
            className="whitespace-nowrap inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 transition-all cursor-pointer"
          >
            <i className="ri-map-2-line"></i>
            {t('gallery_cta_btn')}
          </a>
        </AnimatedSection>
      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.85)' }}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxItem.imageUrl}
              alt={lightboxItem.location}
              className="w-full h-auto max-h-[75vh] object-cover object-top"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
              <div className="flex items-center gap-2 mb-1">
                <i className="ri-map-pin-fill text-orange-400"></i>
                <span className="text-white font-bold text-lg">{lightboxItem.location}</span>
                <span className="ml-2 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-orange-500/90 text-white">
                  {lightboxItem.category}
                </span>
              </div>
              <p className="text-white/80 text-sm">{t(lightboxItem.descKey)}</p>
            </div>
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors cursor-pointer"
            >
              <i className="ri-close-line text-lg"></i>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
