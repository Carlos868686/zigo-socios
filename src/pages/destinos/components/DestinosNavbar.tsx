import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function DestinosNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goToRegistro = () => {
    navigate('/', { state: { scrollTo: 'registro' } });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white border-b border-gray-100' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          <img
            src="https://static.readdy.ai/image/eca6f2bfdd83cf542937be33ff1b48f8/0b747ad58dcd8d25f89c074b7846c9a5.png"
            alt="Zigo"
            className="h-12 w-auto object-contain"
          />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="#destinos" className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${scrolled ? 'text-gray-700 hover:text-orange-500' : 'text-white/90 hover:text-white'}`}>
            Destinos
          </a>
          <a href="#rutas" className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${scrolled ? 'text-gray-700 hover:text-orange-500' : 'text-white/90 hover:text-white'}`}>
            Rutas
          </a>
          <button
            onClick={goToRegistro}
            className="whitespace-nowrap px-5 py-2 rounded-full bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition-colors cursor-pointer"
          >
            Ser Socio Zigo
          </button>
        </div>

        <button
          className="md:hidden w-9 h-9 flex items-center justify-center cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className={`${menuOpen ? 'ri-close-line' : 'ri-menu-line'} text-xl ${scrolled ? 'text-gray-800' : 'text-white'}`}></i>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          <a href="#destinos" className="text-sm font-medium text-gray-700 hover:text-orange-500 cursor-pointer" onClick={() => setMenuOpen(false)}>Destinos</a>
          <a href="#rutas" className="text-sm font-medium text-gray-700 hover:text-orange-500 cursor-pointer" onClick={() => setMenuOpen(false)}>Rutas</a>
          <button onClick={goToRegistro} className="whitespace-nowrap text-center px-5 py-2 rounded-full bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition-colors cursor-pointer">
            Ser Socio Zigo
          </button>
        </div>
      )}
    </nav>
  );
}
