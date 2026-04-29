import { useState } from 'react';
import AnimatedSection from '@/components/base/AnimatedSection';

interface Ruta {
  id: string;
  name: string;
  duration: string;
  difficulty: string;
  difficultyColor: string;
  stops: string[];
  image: string;
  desc: string;
  highlights: string;
  color: string;
  icon: string;
}

const rutas: Ruta[] = [
  {
    id: 'ruta-maya',
    name: 'Ruta Maya Clásica',
    duration: '7-10 días',
    difficulty: 'Moderado',
    difficultyColor: 'text-amber-600 bg-amber-50',
    stops: ['Ciudad de Guatemala', 'Antigua Guatemala', 'Chichicastenango', 'Lago de Atitlán', 'Tikal'],
    image: 'https://readdy.ai/api/search-image?query=Guatemala%20Maya%20route%20collage%20ancient%20ruins%20Tikal%20pyramid%20Antigua%20colonial%20city%20Lake%20Atitlan%20colorful%20market%20Chichicastenango%20travel%20route%20map%20concept%20warm%20earthy%20tones&width=900&height=560&seq=ruta-maya-clasica-v1&orientation=landscape',
    desc: 'El recorrido más completo de Guatemala. Combina la historia colonial de Antigua, la espiritualidad maya de Chichicastenango, la belleza natural del Lago de Atitlán y la grandeza arqueológica de Tikal.',
    highlights: 'Ideal para quienes visitan Guatemala por primera vez y quieren ver lo mejor del país.',
    color: 'from-amber-500 to-orange-500',
    icon: 'ri-ancient-gate-line',
  },
  {
    id: 'ruta-aventura',
    name: 'Ruta de Aventura y Volcanes',
    duration: '5-7 días',
    difficulty: 'Difícil',
    difficultyColor: 'text-red-600 bg-red-50',
    stops: ['Antigua Guatemala', 'Volcán Pacaya', 'Volcán Acatenango', 'Volcán Santa María', 'Quetzaltenango'],
    image: 'https://readdy.ai/api/search-image?query=Guatemala%20volcano%20adventure%20route%20Acatenango%20summit%20camp%20above%20clouds%20Fuego%20erupting%20lava%20Pacaya%20active%20volcano%20hikers%20trekking%20dramatic%20landscape%20adventure%20photography&width=900&height=560&seq=ruta-aventura-v1&orientation=landscape',
    desc: 'Para los amantes de la adrenalina. Sube volcanes activos, acampa sobre las nubes y observa erupciones en vivo. Una experiencia que pocos viajeros olvidan.',
    highlights: 'Perfecta para aventureros y amantes del trekking que buscan experiencias extremas.',
    color: 'from-red-500 to-orange-500',
    icon: 'ri-fire-line',
  },
  {
    id: 'ruta-naturaleza',
    name: 'Ruta de Naturaleza y Selva',
    duration: '6-8 días',
    difficulty: 'Moderado',
    difficultyColor: 'text-amber-600 bg-amber-50',
    stops: ['Cobán', 'Semuc Champey', 'Cuevas de Lanquín', 'Río Dulce', 'Livingston'],
    image: 'https://readdy.ai/api/search-image?query=Guatemala%20nature%20jungle%20route%20Semuc%20Champey%20turquoise%20pools%20Rio%20Dulce%20canyon%20tropical%20vegetation%20Livingston%20Caribbean%20coast%20lush%20green%20paradise%20photography&width=900&height=560&seq=ruta-naturaleza-v1&orientation=landscape',
    desc: 'Sumérgete en la naturaleza más exuberante de Guatemala. Desde las piscinas turquesas de Semuc Champey hasta el cañón del Río Dulce y las playas caribeñas de Livingston.',
    highlights: 'Ideal para ecoturistas y amantes de la naturaleza que buscan paisajes vírgenes.',
    color: 'from-teal-500 to-green-500',
    icon: 'ri-leaf-line',
  },
  {
    id: 'ruta-cultural',
    name: 'Ruta Cultural del Altiplano',
    duration: '4-6 días',
    difficulty: 'Fácil',
    difficultyColor: 'text-green-600 bg-green-50',
    stops: ['Antigua Guatemala', 'Chimaltenango', 'Chichicastenango', 'Quetzaltenango', 'Huehuetenango'],
    image: 'https://readdy.ai/api/search-image?query=Antigua%20Guatemala%20iconic%20yellow%20Santa%20Catalina%20Arch%20colonial%20cobblestone%20street%20Volcan%20de%20Agua%20background%20golden%20hour%20warm%20light%20historic%20city%20UNESCO%20heritage%20beautiful%20photography&width=900&height=560&seq=antigua-arch-cultural-v4&orientation=landscape',
    desc: 'Sumérgete en la cultura maya viva del altiplano guatemalteco. Mercados indígenas, textiles artesanales, ceremonias ancestrales y comunidades que mantienen vivas sus tradiciones.',
    highlights: 'Perfecta para viajeros culturales que quieren conectar con las comunidades mayas.',
    color: 'from-violet-500 to-purple-500',
    icon: 'ri-palette-line',
  },
];

export default function RutasTuristicas() {
  const [activeRuta, setActiveRuta] = useState(0);

  return (
    <section id="rutas" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 bg-orange-100 text-orange-600">
            Rutas Turísticas
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Rutas diseñadas para cada viajero
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
            Itinerarios cuidadosamente diseñados para aprovechar al máximo tu visita a Guatemala, sin importar cuánto tiempo tengas.
          </p>
        </AnimatedSection>

        {/* Route tabs */}
        <AnimatedSection animation="fade-up" delay={100} className="flex flex-wrap justify-center gap-3 mb-12">
          {rutas.map((ruta, idx) => (
            <button
              key={ruta.id}
              onClick={() => setActiveRuta(idx)}
              className={`whitespace-nowrap flex items-center gap-2 px-4 md:px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                activeRuta === idx
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-orange-600'
              }`}
            >
              <i className={`${ruta.icon} text-base`}></i>
              <span className="hidden sm:inline">{ruta.name}</span>
              <span className="sm:hidden">{ruta.name.split(' ').slice(0, 2).join(' ')}</span>
            </button>
          ))}
        </AnimatedSection>

        {/* Active route detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          {/* Image */}
          <AnimatedSection animation="fade-left" delay={50} className="relative rounded-2xl overflow-hidden h-64 md:h-96">
            <img
              src={rutas[activeRuta].image}
              alt={rutas[activeRuta].name}
              className="w-full h-full object-cover object-top"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <div className="flex items-center gap-3 flex-wrap">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${rutas[activeRuta].difficultyColor}`}>
                  {rutas[activeRuta].difficulty}
                </span>
                <div className="flex items-center gap-1.5 text-white/90 text-sm">
                  <i className="ri-time-line text-sm"></i>
                  {rutas[activeRuta].duration}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Info */}
          <AnimatedSection animation="fade-right" delay={100}>
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-semibold mb-5 bg-gradient-to-r ${rutas[activeRuta].color}`}>
              <i className={`${rutas[activeRuta].icon}`}></i>
              {rutas[activeRuta].name}
            </div>

            <p className="text-gray-600 text-base leading-relaxed mb-6">{rutas[activeRuta].desc}</p>

            {/* Stops */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i className="ri-route-line text-orange-500"></i>
                Paradas del recorrido
              </h4>
              <div className="relative">
                {rutas[activeRuta].stops.map((stop, idx) => (
                  <div key={stop} className="flex items-center gap-3 mb-3 last:mb-0">
                    <div className="flex flex-col items-center">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white bg-gradient-to-br ${rutas[activeRuta].color} flex-shrink-0`}>
                        {idx + 1}
                      </div>
                      {idx < rutas[activeRuta].stops.length - 1 && (
                        <div className="w-0.5 h-4 bg-gray-200 mt-1"></div>
                      )}
                    </div>
                    <span className={`text-sm font-medium ${idx === 0 || idx === rutas[activeRuta].stops.length - 1 ? 'text-gray-900 font-bold' : 'text-gray-600'}`}>
                      {stop}
                    </span>
                    {idx === 0 && <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">Inicio</span>}
                    {idx === rutas[activeRuta].stops.length - 1 && <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">Final</span>}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-6">
              <div className="flex items-start gap-2">
                <i className="ri-lightbulb-line text-orange-500 text-base mt-0.5 flex-shrink-0"></i>
                <p className="text-sm text-orange-800">{rutas[activeRuta].highlights}</p>
              </div>
            </div>

            <a
              href="/#registro"
              className="whitespace-nowrap inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 transition-all cursor-pointer"
            >
              <i className="ri-user-add-line"></i>
              Ofrece servicios en esta ruta
            </a>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
