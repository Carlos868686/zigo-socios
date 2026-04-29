import { Link } from 'react-router-dom';

export default function DestinosFooter() {
  return (
    <footer className="relative overflow-hidden text-white py-12">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=Antigua%20Guatemala%20aerial%20view%20colonial%20city%20rooftops%20volcanoes%20sunset%20warm%20golden%20tones%20beautiful%20landscape%20Guatemala%20travel&width=1400&height=300&seq=footer-antigua-bg-v2&orientation=landscape"
          alt=""
          className="w-full h-full object-cover object-top"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a0f03]/95 via-[#3d2208]/90 to-[#1a0f03]/95" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Logo centrado con tagline */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative inline-flex items-center justify-center mb-2">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/50 via-amber-400/40 to-orange-500/50 blur-3xl scale-[2.2] rounded-full"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-orange-600/20 via-amber-500/15 to-orange-600/20 blur-2xl scale-[1.8] rounded-full"></div>
            <img
              src="https://static.readdy.ai/image/eca6f2bfdd83cf542937be33ff1b48f8/0b747ad58dcd8d25f89c074b7846c9a5.png"
              alt="Zigo"
              className="relative h-40 w-auto object-contain drop-shadow-2xl"
            />
          </div>
          <span className="text-orange-300/80 text-xs tracking-widest uppercase font-medium">Destinos de Guatemala</span>
        </div>

        {/* Divider */}
        <div className="w-24 h-px bg-orange-500/40 mx-auto mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">&copy; {new Date().getFullYear()} Zigo Travel. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-xs text-orange-400 hover:text-orange-300 transition-colors cursor-pointer">
              Inicio
            </Link>
            <Link to="/legal" className="text-xs text-white/40 hover:text-white/70 transition-colors cursor-pointer">
              Legal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
