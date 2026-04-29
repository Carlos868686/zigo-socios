import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40 || document.documentElement.scrollTop > 40);
    };
    // Fire once on mount in case page loads already scrolled
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'es' ? 'en' : 'es');
  };

  const links = [
    { label: t('nav_inicio'), href: '#inicio' },
    { label: t('nav_beneficios'), href: '#beneficios' },
    { label: t('nav_servicios'), href: '#servicios' },
    { label: 'Destinos', href: '/destinos', isRoute: true },
    { label: t('nav_contacto'), href: '#contacto' },
  ];

  return (
    <nav
      aria-label="Navegación principal"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20">
        <a href="#inicio" className="flex items-center">
          <img
            src="https://static.readdy.ai/image/eca6f2bfdd83cf542937be33ff1b48f8/0b747ad58dcd8d25f89c074b7846c9a5.png"
            alt="Zigo Logo"
            className={`w-auto object-contain transition-all duration-300 ${
              scrolled ? 'h-14' : 'h-0 opacity-0 pointer-events-none'
            }`}
          />
        </a>

        {/* Desktop links - centered */}
        <ul className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2" role="menubar" aria-label="Menú principal">
          {links.map((l) => (
            <li key={l.href}>
              {l.isRoute ? (
                <Link
                  to={l.href}
                  className={`text-sm font-medium transition-colors cursor-pointer ${
                    scrolled ? 'text-gray-700 hover:text-orange-500' : 'text-white hover:text-orange-200'
                  }`}
                >
                  {l.label}
                </Link>
              ) : (
                <a
                  href={l.href}
                  className={`text-sm font-medium transition-colors cursor-pointer ${
                    scrolled ? 'text-gray-700 hover:text-orange-500' : 'text-white hover:text-orange-200'
                  }`}
                >
                  {l.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          {/* Language toggle */}
          <button
            onClick={toggleLang}
            className={`whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
              scrolled
                ? 'border-gray-200 text-gray-600 hover:border-orange-400 hover:text-orange-500'
                : 'border-white/30 text-white hover:border-white hover:bg-white/10'
            }`}
          >
            <i className="ri-translate-2 text-sm"></i>
            {i18n.language === 'es' ? 'EN' : 'ES'}
          </button>

          <a
            href="#registro"
            className="whitespace-nowrap inline-flex items-center px-5 py-2 rounded-full bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition-colors cursor-pointer"
          >
            {t('nav_cta')}
          </a>
        </div>

        {/* Mobile hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleLang}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
              scrolled
                ? 'border-gray-200 text-gray-600'
                : 'border-white/30 text-white'
            }`}
          >
            <i className="ri-translate-2 text-sm"></i>
            {i18n.language === 'es' ? 'EN' : 'ES'}
          </button>
          <button
            className="flex items-center justify-center w-9 h-9 cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            <i className={`${menuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl ${scrolled ? 'text-gray-800' : 'text-white'}`}></i>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            l.isRoute ? (
              <Link
                key={l.href}
                to={l.href}
                className="text-sm font-medium text-gray-700 hover:text-orange-500 cursor-pointer"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-gray-700 hover:text-orange-500 cursor-pointer"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            )
          ))}
          <a
            href="#registro"
            className="whitespace-nowrap inline-flex items-center justify-center px-5 py-2 rounded-full bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition-colors cursor-pointer"
            onClick={() => setMenuOpen(false)}
          >
            {t('nav_cta')}
          </a>
        </div>
      )}
    </nav>
  );
}
