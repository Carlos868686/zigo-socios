import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function GraciasPage() {
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  const [countdown, setCountdown] = useState(15);

  // noindex: esta página no debe indexarse en Google
  useEffect(() => {
    let robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    const prevContent = robotsMeta?.content ?? '';
    if (robotsMeta) {
      robotsMeta.content = 'noindex, nofollow';
    } else {
      robotsMeta = document.createElement('meta');
      robotsMeta.name = 'robots';
      robotsMeta.content = 'noindex, nofollow';
      document.head.appendChild(robotsMeta);
    }
    return () => {
      const el = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
      if (el) el.content = prevContent || 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate('/');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [navigate]);

  const isEs = i18n.language === 'es';

  const steps = isEs
    ? [
        { icon: 'ri-mail-check-line', title: 'Correo de confirmación', desc: 'Revisa tu bandeja de entrada, te enviamos un correo con los detalles de tu registro.' },
        { icon: 'ri-calendar-event-line', title: 'Lanzamiento en Mayo 2026', desc: 'Serás notificado antes del lanzamiento oficial para que estés listo desde el primer día.' },
        { icon: 'ri-rocket-2-line', title: '¡A crecer juntos!', desc: 'Como socio tendrás ventajas exclusivas y acceso prioritario a la plataforma.' },
      ]
    : [
        { icon: 'ri-mail-check-line', title: 'Confirmation email', desc: 'Check your inbox, we sent you an email with your registration details.' },
        { icon: 'ri-calendar-event-line', title: 'Launch in May 2026', desc: 'You will be notified before the official launch so you are ready from day one.' },
        { icon: 'ri-rocket-2-line', title: "Let's grow together!", desc: 'As a partner you will have exclusive advantages and priority access to the platform.' },
      ];

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-16 overflow-hidden">
      {/* Background image - Lago Atitlán */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://readdy.ai/api/search-image?query=Lake%20Atitlan%20Guatemala%20stunning%20aerial%20view%20crystal%20blue%20water%20three%20volcanoes%20San%20Pedro%20Toliman%20Atitlan%20surrounding%20lush%20green%20villages%20sunrise%20golden%20warm%20light%20magical%20landscape&width=1440&height=900&seq=gracias-atitlan-bg-01&orientation=landscape')",
        }}
      />
      {/* Dark overlay with warm orange tint */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/75 via-[#1a0800]/70 to-orange-950/75" />
      {/* Subtle color overlay for gallery feel */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

      {/* Logo */}
      <a href="/" className="relative z-10 mb-10 cursor-pointer">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-orange-500/25 blur-2xl scale-150"></div>
          <img
            src="https://static.readdy.ai/image/eca6f2bfdd83cf542937be33ff1b48f8/0b747ad58dcd8d25f89c074b7846c9a5.png"
            alt="Zigo Logo"
            className="relative h-14 w-auto object-contain drop-shadow-2xl"
          />
        </div>
      </a>

      {/* Main card */}
      <div className="relative z-10 w-full max-w-2xl bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-8 md:p-10 text-center">
        {/* Animated checkmark */}
        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full bg-orange-400/30 animate-ping opacity-60"></div>
          <div className="relative w-24 h-24 flex items-center justify-center bg-gradient-to-br from-orange-400 to-orange-600 rounded-full shadow-lg">
            <i className="ri-check-double-line text-white text-4xl"></i>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-400/40 rounded-full px-4 py-1.5 mb-5">
          <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse inline-block"></span>
          <span className="text-orange-300 text-xs font-semibold tracking-widest uppercase">
            {isEs ? 'Registro completado' : 'Registration complete'}
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
          {isEs ? '¡Bienvenido a la familia Zigo!' : 'Welcome to the Zigo family!'}
        </h1>
        <p className="text-white/75 text-base leading-relaxed max-w-lg mx-auto mb-8">
          {isEs
            ? 'Tu solicitud fue recibida exitosamente. Eres parte de los socios de Zigo en Guatemala. ¡Esto es solo el comienzo!'
            : "Your application was successfully received. You are part of Zigo's partners in Guatemala. This is just the beginning!"}
        </p>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center p-4 rounded-2xl bg-white/10 border border-white/15">
              <div className="w-12 h-12 flex items-center justify-center bg-orange-500/30 border border-orange-400/30 rounded-xl mb-3">
                <i className={`${step.icon} text-orange-300 text-xl`}></i>
              </div>
              <h3 className="text-sm font-bold text-white mb-1">{step.title}</h3>
              <p className="text-xs text-white/65 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Launch badge */}
        <div className="inline-flex items-center gap-3 bg-orange-500/20 border border-orange-400/30 rounded-2xl px-6 py-4 mb-7">
          <div className="w-10 h-10 flex items-center justify-center bg-orange-500 rounded-xl flex-shrink-0">
            <i className="ri-rocket-line text-white text-lg"></i>
          </div>
          <div className="text-left">
            <div className="text-xs text-orange-300 font-semibold uppercase tracking-wide">
              {isEs ? 'Lanzamiento oficial' : 'Official launch'}
            </div>
            <div className="text-sm font-bold text-white">
              {isEs ? 'Mayo 2026 — ¡Ya eres parte!' : "May 2026 — You're already in!"}
            </div>
          </div>
        </div>

        {/* Destination highlight */}
        <div className="mb-7 p-4 rounded-2xl bg-white/8 border border-white/10">
          <p className="text-xs text-orange-300 font-semibold uppercase tracking-widest mb-2">
            {isEs ? 'Tu destino te espera' : 'Your destination awaits'}
          </p>
          <p className="text-white/70 text-sm leading-relaxed">
            {isEs
              ? 'Lago de Atitlán, Antigua, Tikal, Semuc Champey... Conectarás a viajeros de todo el mundo con la magia de Guatemala.'
              : 'Lake Atitlan, Antigua, Tikal, Semuc Champey... You will connect travelers from around the world with the magic of Guatemala.'}
          </p>
        </div>

        {/* Social share */}
        <div className="mb-7">
          <p className="text-xs text-white/50 mb-3">
            {isEs ? 'Comparte la noticia' : 'Share the news'}
          </p>
          <div className="flex items-center justify-center gap-3">
            <a
              href="https://www.instagram.com/travelzigo"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-pink-300 hover:bg-pink-500/30 transition-colors cursor-pointer"
            >
              <i className="ri-instagram-line text-lg"></i>
            </a>
            <a
              href="https://www.facebook.com/travelzigo/"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-blue-300 hover:bg-blue-500/30 transition-colors cursor-pointer"
            >
              <i className="ri-facebook-line text-lg"></i>
            </a>
            <a
              href="https://tiktok.com/@zigotravels"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-white/70 hover:bg-white/20 transition-colors cursor-pointer"
            >
              <i className="ri-tiktok-line text-lg"></i>
            </a>
          </div>
        </div>

        {/* Back button + countdown */}
        <div className="flex flex-col items-center gap-3">
          <a
            href="/"
            className="whitespace-nowrap inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 transition-colors cursor-pointer shadow-lg"
          >
            <i className="ri-home-line"></i>
            {isEs ? 'Volver al inicio' : 'Back to home'}
          </a>
          <p className="text-xs text-white/40">
            {isEs
              ? `Redirigiendo automáticamente en ${countdown}s...`
              : `Redirecting automatically in ${countdown}s...`}
          </p>
        </div>
      </div>

      {/* Footer note */}
      <p className="relative z-10 mt-8 text-xs text-white/40 text-center">
        &copy; {new Date().getFullYear()} Zigo &mdash;{' '}
        <a href="https://akodexa.com/" target="_blank" rel="noopener noreferrer nofollow" className="hover:text-orange-400 transition-colors cursor-pointer">
          Powered by Akodexa
        </a>
      </p>
    </div>
  );
}
