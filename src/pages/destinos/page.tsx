import { useEffect } from 'react';
import DestinosHero from './components/DestinosHero';
import RutasTuristicas from './components/RutasTuristicas';
import DestinosGrid from './components/DestinosGrid';
import DestinosCTA from './components/DestinosCTA';
import DestinosNavbar from './components/DestinosNavbar';
import DestinosFooter from './components/DestinosFooter';

const DESTINOS_SEO = {
  title: 'Destinos Guatemala | Lago Atitlán, Tikal, Antigua, Semuc Champey — Zigo Travel',
  description:
    'Descubre los mejores destinos turísticos de Guatemala: Lago de Atitlán, Tikal, Antigua Guatemala, Semuc Champey, Volcán Acatenango y más. Rutas, itinerarios y experiencias únicas para cada viajero.',
  keywords:
    'destinos Guatemala, turismo Guatemala, Lago Atitlán, Tikal, Antigua Guatemala, Semuc Champey, Volcán Acatenango, Chichicastenango, Livingston, rutas turísticas Guatemala',
  canonical: 'https://travelzigo.com/destinos',
  ogImage:
    'https://readdy.ai/api/search-image?query=Guatemala%20travel%20destinations%20collage%20Lake%20Atitlan%20Tikal%20Antigua%20volcanoes%20colorful%20culture%20tourism%20banner%20wide%20format%20professional&width=1200&height=630&seq=zigo-destinos-og-v1&orientation=landscape',
};

const SCHEMA_DESTINOS = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Destinos Turísticos de Guatemala — Zigo Travel',
  url: 'https://travelzigo.com/destinos',
  description:
    'Guía completa de los mejores destinos turísticos de Guatemala: Lago de Atitlán, Tikal, Antigua Guatemala, Semuc Champey, Volcán Acatenango, Chichicastenango, Livingston y más.',
  inLanguage: 'es-GT',
  dateModified: '2026-04-29',
  publisher: {
    '@type': 'Organization',
    name: 'Zigo Travel',
    url: 'https://travelzigo.com/',
    logo: 'https://static.readdy.ai/image/eca6f2bfdd83cf542937be33ff1b48f8/0b747ad58dcd8d25f89c074b7846c9a5.png',
  },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://travelzigo.com/' },
      { '@type': 'ListItem', position: 2, name: 'Destinos', item: 'https://travelzigo.com/destinos' },
    ],
  },
  mainEntity: {
    '@type': 'ItemList',
    name: 'Destinos Turísticos de Guatemala',
    numberOfItems: 9,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Lago de Atitlán', url: 'https://travelzigo.com/destinos#atitlan' },
      { '@type': 'ListItem', position: 2, name: 'Tikal', url: 'https://travelzigo.com/destinos#tikal' },
      { '@type': 'ListItem', position: 3, name: 'Antigua Guatemala', url: 'https://travelzigo.com/destinos#antigua' },
      { '@type': 'ListItem', position: 4, name: 'Semuc Champey', url: 'https://travelzigo.com/destinos#semuc' },
      { '@type': 'ListItem', position: 5, name: 'Chichicastenango', url: 'https://travelzigo.com/destinos#chichicastenango' },
      { '@type': 'ListItem', position: 6, name: 'Volcán Pacaya', url: 'https://travelzigo.com/destinos#pacaya' },
      { '@type': 'ListItem', position: 7, name: 'Livingston & Río Dulce', url: 'https://travelzigo.com/destinos#livingston' },
      { '@type': 'ListItem', position: 8, name: 'Quetzaltenango (Xela)', url: 'https://travelzigo.com/destinos#xela' },
      { '@type': 'ListItem', position: 9, name: 'Volcán Acatenango', url: 'https://travelzigo.com/destinos#acatenango' },
    ],
  },
};

const SCHEMA_TOURIST_ATTRACTION = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Atracciones Turísticas de Guatemala',
  description: 'Los destinos más visitados de Guatemala para turistas nacionales e internacionales.',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'TouristAttraction',
        name: 'Lago de Atitlán',
        description: 'Considerado el lago más hermoso del mundo, rodeado de 12 pueblos mayas y tres volcanes.',
        address: { '@type': 'PostalAddress', addressRegion: 'Sololá', addressCountry: 'GT' },
        geo: { '@type': 'GeoCoordinates', latitude: 14.6908, longitude: -91.2048 },
        touristType: ['Naturaleza', 'Cultura Maya', 'Aventura'],
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'TouristAttraction',
        name: 'Tikal',
        description: 'La ciudad maya más grande de Mesoamérica. Pirámides que emergen de la selva del Petén.',
        address: { '@type': 'PostalAddress', addressRegion: 'Petén', addressCountry: 'GT' },
        geo: { '@type': 'GeoCoordinates', latitude: 17.2220, longitude: -89.6237 },
        touristType: ['Historia', 'Arqueología', 'Naturaleza'],
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': 'TouristAttraction',
        name: 'Antigua Guatemala',
        description: 'Ciudad colonial Patrimonio de la Humanidad con calles adoquinadas e iglesias barrocas.',
        address: { '@type': 'PostalAddress', addressRegion: 'Sacatepéquez', addressCountry: 'GT' },
        geo: { '@type': 'GeoCoordinates', latitude: 14.5586, longitude: -90.7295 },
        touristType: ['Cultura', 'Historia', 'Gastronomía'],
      },
    },
    {
      '@type': 'ListItem',
      position: 4,
      item: {
        '@type': 'TouristAttraction',
        name: 'Semuc Champey',
        description: 'Paraíso natural con piscinas turquesas sobre un puente de piedra caliza en Alta Verapaz.',
        address: { '@type': 'PostalAddress', addressRegion: 'Alta Verapaz', addressCountry: 'GT' },
        geo: { '@type': 'GeoCoordinates', latitude: 15.5333, longitude: -89.9667 },
        touristType: ['Naturaleza', 'Aventura', 'Ecoturismo'],
      },
    },
  ],
};

export default function DestinosPage() {
  useEffect(() => {
    // Title
    document.title = DESTINOS_SEO.title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        const [attrName, attrVal] = selector.replace('meta[', '').replace(']', '').split('=');
        el.setAttribute(attrName.trim(), attrVal.replace(/"/g, '').trim());
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', DESTINOS_SEO.description);
    setMeta('meta[name="keywords"]', 'content', DESTINOS_SEO.keywords);

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = DESTINOS_SEO.canonical;

    // OG tags
    const ogTags: Record<string, string> = {
      'og:title': DESTINOS_SEO.title,
      'og:description': DESTINOS_SEO.description,
      'og:url': DESTINOS_SEO.canonical,
      'og:image': DESTINOS_SEO.ogImage,
      'og:type': 'website',
    };
    Object.entries(ogTags).forEach(([prop, content]) => {
      let el = document.querySelector(`meta[property="${prop}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('property', prop);
        document.head.appendChild(el);
      }
      el.content = content;
    });

    // Twitter tags
    const twitterTags: Record<string, string> = {
      'twitter:title': DESTINOS_SEO.title,
      'twitter:description': DESTINOS_SEO.description,
      'twitter:image': DESTINOS_SEO.ogImage,
    };
    Object.entries(twitterTags).forEach(([name, content]) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.content = content;
    });

    // Schema.org scripts
    const addSchema = (id: string, data: object) => {
      let script = document.getElementById(id) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = id;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(data);
    };

    addSchema('schema-destinos-collection', SCHEMA_DESTINOS);
    addSchema('schema-destinos-attractions', SCHEMA_TOURIST_ATTRACTION);

    // hreflang links for /destinos
    const hreflangTags = [
      { hreflang: 'es-GT', href: 'https://travelzigo.com/destinos' },
      { hreflang: 'en', href: 'https://travelzigo.com/destinos' },
      { hreflang: 'x-default', href: 'https://travelzigo.com/destinos' },
    ];
    const addedLinks: HTMLLinkElement[] = [];
    hreflangTags.forEach(({ hreflang, href }) => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = hreflang;
      link.href = href;
      link.setAttribute('data-destinos-hreflang', 'true');
      document.head.appendChild(link);
      addedLinks.push(link);
    });

    // Cleanup on unmount — restore home defaults
    return () => {
      addedLinks.forEach((l) => l.remove());
      document.title = 'Zigo Socios Guatemala | Programa Afiliados Turismo Viajes Guatemala 2026';
      const descEl = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
      if (descEl) descEl.content = 'Únete al programa de socios Zigo Guatemala 2026. Conecta tu negocio de turismo con miles de viajeros. Hoteles, taxis, restaurantes, tours y traslados Guatemala. Registro gratuito, pagos semanales garantizados. Lanzamiento mayo 2026.';
      const canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (canonicalEl) canonicalEl.href = 'https://travelzigo.com/';
      document.getElementById('schema-destinos-collection')?.remove();
      document.getElementById('schema-destinos-attractions')?.remove();
    };
  }, []);

  return (
    <main className="min-h-screen font-['Plus_Jakarta_Sans',sans-serif] bg-[#fafaf8]">
      <DestinosNavbar />
      <DestinosHero />
      <DestinosGrid />
      <RutasTuristicas />
      <DestinosCTA />
      <DestinosFooter />
    </main>
  );
}
