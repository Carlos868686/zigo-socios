import { useState } from 'react';
import AnimatedSection from '@/components/base/AnimatedSection';

interface Destino {
  id: string;
  name: string;
  region: string;
  category: string;
  image: string;
  desc: string;
  highlights: string[];
  duration: string;
  difficulty: string;
  difficultyColor: string;
}

const destinos: Destino[] = [
  {
    id: 'atitlan',
    name: 'Lago de Atitlán',
    region: 'Sololá',
    category: 'Naturaleza',
    image: 'https://readdy.ai/api/search-image?query=Lake%20Atitlan%20Guatemala%20stunning%20panoramic%20view%20three%20volcanoes%20San%20Pedro%20Toliman%20Atitlan%20reflected%20crystal%20clear%20blue%20water%20indigenous%20Maya%20village%20colorful%20boats%20golden%20sunset%20warm%20tones%20cinematic%20photography&width=800&height=560&seq=dest-grid-atitlan-v1&orientation=landscape',
    desc: 'Considerado el lago más hermoso del mundo, rodeado de 12 pueblos mayas con tradiciones milenarias y tres imponentes volcanes.',
    highlights: ['Pueblos mayas', 'Kayak y paddleboard', 'Senderismo volcanes', 'Mercados artesanales'],
    duration: '2-4 días',
    difficulty: 'Fácil',
    difficultyColor: 'text-green-600 bg-green-50',
  },
  {
    id: 'tikal',
    name: 'Tikal',
    region: 'Petén',
    category: 'Historia',
    image: 'https://readdy.ai/api/search-image?query=Tikal%20Guatemala%20ancient%20Maya%20pyramid%20temple%20rising%20above%20jungle%20canopy%20misty%20morning%20fog%20dramatic%20sky%20archaeological%20site%20UNESCO%20heritage%20cinematic%20wide%20angle%20photography%20lush%20tropical%20forest&width=800&height=560&seq=dest-grid-tikal-v1&orientation=landscape',
    desc: 'La ciudad maya más grande de Mesoamérica. Sus pirámides emergen de la selva del Petén en un espectáculo arqueológico sin igual.',
    highlights: ['Templo I y II', 'Amanecer en la selva', 'Fauna silvestre', 'Museo arqueológico'],
    duration: '1-2 días',
    difficulty: 'Moderado',
    difficultyColor: 'text-amber-600 bg-amber-50',
  },
  {
    id: 'antigua',
    name: 'Antigua Guatemala',
    region: 'Sacatepéquez',
    category: 'Cultura',
    image: 'https://readdy.ai/api/search-image?query=Antigua%20Guatemala%20colonial%20architecture%20cobblestone%20streets%20colorful%20buildings%20Arco%20de%20Santa%20Catalina%20yellow%20arch%20Agua%20volcano%20background%20warm%20afternoon%20light%20travel%20photography%20vibrant%20colors&width=800&height=560&seq=dest-grid-antigua-v1&orientation=landscape',
    desc: 'Ciudad colonial Patrimonio de la Humanidad. Calles adoquinadas, iglesias barrocas y el volcán de Agua como telón de fondo.',
    highlights: ['Arco de Santa Catalina', 'Cerro de la Cruz', 'Mercado de artesanías', 'Semana Santa'],
    duration: '2-3 días',
    difficulty: 'Fácil',
    difficultyColor: 'text-green-600 bg-green-50',
  },
  {
    id: 'semuc',
    name: 'Semuc Champey',
    region: 'Alta Verapaz',
    category: 'Naturaleza',
    image: 'https://readdy.ai/api/search-image?query=Semuc%20Champey%20Guatemala%20natural%20limestone%20pools%20turquoise%20emerald%20green%20water%20jungle%20waterfall%20paradise%20tropical%20lush%20vegetation%20aerial%20view%20stunning%20nature%20photography&width=800&height=560&seq=dest-grid-semuc-v1&orientation=landscape',
    desc: 'Un paraíso natural escondido en la selva. Piscinas naturales de agua turquesa sobre un puente de piedra caliza sobre el río Cahabón.',
    highlights: ['Piscinas naturales', 'Cuevas de Lanquín', 'Tubing en el río', 'Mirador panorámico'],
    duration: '2-3 días',
    difficulty: 'Moderado',
    difficultyColor: 'text-amber-600 bg-amber-50',
  },
  {
    id: 'chichicastenango',
    name: 'Chichicastenango',
    region: 'Quiché',
    category: 'Cultura',
    image: 'https://readdy.ai/api/search-image?query=Chichicastenango%20Guatemala%20indigenous%20market%20colorful%20textiles%20handwoven%20fabrics%20Maya%20women%20traditional%20huipil%20clothing%20vibrant%20colors%20artisan%20crafts%20outdoor%20market%20stalls%20warm%20sunlight%20photography&width=800&height=560&seq=dest-grid-chichi-v1&orientation=landscape',
    desc: 'El mercado indígena más colorido y auténtico de Guatemala. Cada jueves y domingo, el pueblo se llena de textiles, artesanías y rituales mayas.',
    highlights: ['Mercado indígena', 'Iglesia de Santo Tomás', 'Cementerio maya', 'Textiles artesanales'],
    duration: '1 día',
    difficulty: 'Fácil',
    difficultyColor: 'text-green-600 bg-green-50',
  },
  {
    id: 'pacaya',
    name: 'Volcán Pacaya',
    region: 'Escuintla',
    category: 'Aventura',
    image: 'https://readdy.ai/api/search-image?query=Pacaya%20volcano%20Guatemala%20active%20lava%20flow%20glowing%20red%20orange%20dramatic%20volcanic%20landscape%20hikers%20silhouette%20adventure%20travel%20photography%20dark%20sky%20stars%20ash%20cloud&width=800&height=560&seq=dest-grid-pacaya-v1&orientation=landscape',
    desc: 'Uno de los volcanes más activos de Centroamérica. Sube hasta el cráter y observa la lava en una experiencia que pocos olvidan.',
    highlights: ['Lava activa', 'Caminata nocturna', 'Vistas panorámicas', 'Marshmallows en lava'],
    duration: '1 día',
    difficulty: 'Moderado',
    difficultyColor: 'text-amber-600 bg-amber-50',
  },
  {
    id: 'livingston',
    name: 'Livingston & Río Dulce',
    region: 'Izabal',
    category: 'Playa',
    image: 'https://readdy.ai/api/search-image?query=Livingston%20Guatemala%20Caribbean%20coast%20Garifuna%20culture%20colorful%20fishing%20boats%20turquoise%20sea%20tropical%20beach%20palm%20trees%20vibrant%20community%20photography%20warm%20tropical%20light&width=800&height=560&seq=dest-grid-livingston-v1&orientation=landscape',
    desc: 'La costa caribeña de Guatemala. Hogar de la cultura Garífuna, playas paradisíacas y el espectacular cañón del Río Dulce.',
    highlights: ['Playa Blanca', 'Cañón Río Dulce', 'Cultura Garífuna', 'Mariscos frescos'],
    duration: '2-3 días',
    difficulty: 'Fácil',
    difficultyColor: 'text-green-600 bg-green-50',
  },
  {
    id: 'xela',
    name: 'Quetzaltenango (Xela)',
    region: 'Quetzaltenango',
    category: 'Cultura',
    image: 'https://readdy.ai/api/search-image?query=Quetzaltenango%20Xela%20Guatemala%20colonial%20city%20central%20park%20cathedral%20mountains%20background%20cool%20highland%20climate%20cultural%20city%20travel%20photography&width=800&height=560&seq=dest-grid-xela-v1&orientation=landscape',
    desc: 'La segunda ciudad de Guatemala, rodeada de volcanes y con una rica vida cultural. Base perfecta para explorar el altiplano occidental.',
    highlights: ['Parque Central', 'Volcán Santa María', 'Fuentes Georginas', 'Escuelas de español'],
    duration: '2-3 días',
    difficulty: 'Fácil',
    difficultyColor: 'text-green-600 bg-green-50',
  },
  {
    id: 'acatenango',
    name: 'Volcán Acatenango',
    region: 'Chimaltenango',
    category: 'Aventura',
    image: 'https://readdy.ai/api/search-image?query=Acatenango%20volcano%20Guatemala%20summit%20camp%20tents%20above%20clouds%20Fuego%20volcano%20erupting%20fire%20ash%20dramatic%20night%20sky%20stars%20milky%20way%20adventure%20trekking%20photography&width=800&height=560&seq=dest-grid-acatenango-v1&orientation=landscape',
    desc: 'El trekking más épico de Guatemala. Acampa sobre las nubes y observa al Volcán de Fuego en erupción desde el campamento base.',
    highlights: ['Campamento sobre nubes', 'Fuego en erupción', 'Amanecer espectacular', 'Vía Láctea'],
    duration: '2 días',
    difficulty: 'Difícil',
    difficultyColor: 'text-red-600 bg-red-50',
  },
];

const categories = ['Todos', 'Naturaleza', 'Historia', 'Cultura', 'Aventura', 'Playa'];

export default function DestinosGrid() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selected, setSelected] = useState<Destino | null>(null);

  const filtered = activeCategory === 'Todos'
    ? destinos
    : destinos.filter((d) => d.category === activeCategory);

  return (
    <section id="destinos" className="py-20 md:py-28 bg-[#fafaf8]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 bg-orange-100 text-orange-600">
            Destinos Imperdibles
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Los mejores destinos de Guatemala
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
            Desde la majestuosidad de Tikal hasta las aguas turquesas de Semuc Champey. Guatemala tiene un destino para cada tipo de viajero.
          </p>
        </AnimatedSection>

        {/* Filters */}
        <AnimatedSection animation="fade-up" delay={100} className="flex flex-wrap justify-center gap-2 mb-10">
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
              {cat}
            </button>
          ))}
        </AnimatedSection>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((destino, idx) => (
            <AnimatedSection
              key={destino.id}
              animation="fade-up"
              delay={Math.min(idx % 3, 2) * 100}
              as="article"
              onClick={() => setSelected(destino)}
              className="group bg-white rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-1 transition-all duration-300"
              style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)' }}
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={destino.image}
                  alt={destino.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-500/90 text-white backdrop-blur-sm">
                    {destino.category}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <i className="ri-map-pin-fill text-orange-400 text-sm"></i>
                    <span className="text-white text-xs font-semibold">{destino.region}</span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${destino.difficultyColor}`}>
                    {destino.difficulty}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-base font-bold text-gray-900 leading-tight">{destino.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-gray-400 whitespace-nowrap ml-2">
                    <i className="ri-time-line text-xs"></i>
                    {destino.duration}
                  </div>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{destino.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {destino.highlights.slice(0, 3).map((h) => (
                    <span key={h} className="px-2.5 py-1 rounded-full text-xs bg-orange-50 text-orange-600 font-medium">
                      {h}
                    </span>
                  ))}
                  {destino.highlights.length > 3 && (
                    <span className="px-2.5 py-1 rounded-full text-xs bg-gray-100 text-gray-500 font-medium">
                      +{destino.highlights.length - 3} más
                    </span>
                  )}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.75)' }}
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-2xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64">
              <img src={selected.image} alt={selected.name} className="w-full h-full object-cover object-top" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors cursor-pointer"
              >
                <i className="ri-close-line text-lg"></i>
              </button>
              <div className="absolute bottom-4 left-5">
                <h2 className="text-2xl font-extrabold text-white">{selected.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <i className="ri-map-pin-fill text-orange-400 text-sm"></i>
                  <span className="text-white/80 text-sm">{selected.region}</span>
                  <span className="text-white/40">·</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${selected.difficultyColor}`}>{selected.difficulty}</span>
                </div>
              </div>
            </div>
            <div className="p-5 md:p-6">
              <div className="flex items-center gap-4 mb-5">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-600">{selected.category}</span>
                <div className="flex items-center gap-1.5 text-sm text-gray-500">
                  <i className="ri-time-line"></i>
                  <span>Duración recomendada: <strong className="text-gray-800">{selected.duration}</strong></span>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{selected.desc}</p>
              <h4 className="text-sm font-bold text-gray-900 mb-3">Qué hacer aquí</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                {selected.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 text-sm text-gray-600">
                    <i className="ri-checkbox-circle-fill text-orange-500 text-base flex-shrink-0"></i>
                    {h}
                  </div>
                ))}
              </div>
              <a
                href="/#registro"
                className="whitespace-nowrap w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 transition-colors cursor-pointer"
              >
                <i className="ri-user-add-line"></i>
                Registra tu negocio en este destino
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
