import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gradient-to-br from-[#2d1a06] via-[#3d2208] to-[#1a0f03] text-white py-14" itemScope itemType="https://schema.org/WPFooter">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center mb-10">
          {/* Logo with gradient glow - no background box */}
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/50 via-amber-400/40 to-orange-500/50 blur-3xl scale-[2] rounded-full"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-orange-600/20 via-amber-500/15 to-orange-600/20 blur-2xl scale-[1.6] rounded-full"></div>
            <img
              src="https://static.readdy.ai/image/eca6f2bfdd83cf542937be33ff1b48f8/0b747ad58dcd8d25f89c074b7846c9a5.png"
              alt="Zigo Logo"
              className="relative h-28 w-auto object-contain drop-shadow-2xl"
            />
          </div>
          <p className="text-white/50 text-sm text-center max-w-md" itemProp="description">
            {t('footer_program')}
          </p>
        </div>

        <div className="flex flex-col items-center gap-6 mb-8">
          <nav aria-label="Navegación del pie de página" className="flex flex-wrap justify-center gap-6">
            {[
              { labelKey: 'nav_inicio', href: '#inicio' },
              { labelKey: 'nav_beneficios', href: '#beneficios' },
              { labelKey: 'nav_servicios', href: '#servicios' },
              { labelKey: 'nav_cta', href: '#registro' },
              { labelKey: 'nav_contacto', href: '#contacto' },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-white/60 hover:text-orange-400 transition-colors cursor-pointer"
              >
                {t(l.labelKey)}
              </a>
            ))}
            <Link
              to="/destinos"
              className="text-sm text-white/60 hover:text-orange-400 transition-colors cursor-pointer"
            >
              Destinos
            </Link>
          </nav>
          <div className="flex items-center gap-3" aria-label="Redes sociales">
            {[
              { icon: 'ri-instagram-line', href: 'https://www.instagram.com/travelzigo', label: 'Instagram de Zigo Travel' },
              { icon: 'ri-facebook-line', href: 'https://www.facebook.com/travelzigo/', label: 'Facebook de Zigo Travel' },
              { icon: 'ri-tiktok-line', href: 'https://www.tiktok.com/@travelzigo', label: 'TikTok de Zigo Travel' },
            ].map((s) => (
              <a
                key={s.icon}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label={s.label}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-orange-500 transition-colors cursor-pointer"
              >
                <i className={`${s.icon} text-sm`}></i>
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col items-center gap-3 text-center">
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <Link
              to="/legal"
              className="text-xs text-white/40 hover:text-orange-400 transition-colors cursor-pointer"
            >
              Política de Privacidad
            </Link>
            <span className="text-white/20 text-xs">|</span>
            <Link
              to="/legal"
              className="text-xs text-white/40 hover:text-orange-400 transition-colors cursor-pointer"
            >
              Términos de Uso
            </Link>
            <span className="text-white/20 text-xs">|</span>
            <a
              href="https://akodexa.com/"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-xs text-white/40 hover:text-orange-400 transition-colors cursor-pointer flex items-center gap-1"
            >
              {t('footer_powered')} <strong className="text-white/60 hover:text-orange-400">Akodexa</strong>
            </a>
          </div>
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Zigo. {t('footer_rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
