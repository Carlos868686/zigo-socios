/**
 * OG Image Preview — Solo para referencia visual de la imagen de portada social
 * Esta página muestra cómo se ve la imagen OG de Zigo para redes sociales
 */
export default function OgPreviewPage() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-8">
      <div className="text-center mb-6">
        <p className="text-white/50 text-sm mb-4">Vista previa de imagen OG (1200×630px)</p>

        {/* OG Image — exactamente 1200x630 proporción */}
        <div
          className="relative overflow-hidden mx-auto"
          style={{ width: '100%', maxWidth: '900px', aspectRatio: '1200/630' }}
        >
          {/* Background image */}
          <img
            src="https://public.readdy.ai/ai/img_res/edited_11e24eeda70d43d16c7a55510e968240_058d98e6.jpg"
            alt="Zigo OG Background"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Dark overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1c0a00]/90 via-[#1c0a00]/70 to-[#7c2d12]/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

          {/* Content */}
          <div className="relative z-10 h-full flex items-center px-[6%]">
            <div className="flex-1">
              {/* Logo */}
              <img
                src="https://static.readdy.ai/image/eca6f2bfdd83cf542937be33ff1b48f8/0b747ad58dcd8d25f89c074b7846c9a5.png"
                alt="Zigo Logo"
                className="h-[10%] w-auto object-contain mb-[3%]"
                style={{ height: 'clamp(32px, 8%, 64px)' }}
              />

              {/* Badge */}
              <div className="flex items-center gap-2 mb-[2%]">
                <span
                  className="rounded-full bg-orange-500"
                  style={{ width: 'clamp(6px, 1%, 10px)', height: 'clamp(6px, 1%, 10px)' }}
                />
                <span
                  className="text-orange-400 font-semibold tracking-widest uppercase"
                  style={{ fontSize: 'clamp(9px, 1.2%, 14px)' }}
                >
                  Programa de Socios · Guatemala 2026
                </span>
              </div>

              {/* Main headline */}
              <h1
                className="font-extrabold text-white leading-tight"
                style={{ fontSize: 'clamp(22px, 4.5%, 54px)', lineHeight: 1.1 }}
              >
                Conviértete en Socio
                <span
                  className="block text-orange-400 font-light italic"
                  style={{ fontSize: 'clamp(18px, 3.8%, 46px)' }}
                >
                  y Crece con Zigo
                </span>
              </h1>

              {/* Divider */}
              <div
                className="bg-orange-500 rounded-full my-[2.5%]"
                style={{ width: 'clamp(40px, 8%, 80px)', height: 'clamp(2px, 0.4%, 4px)' }}
              />

              {/* Description */}
              <p
                className="text-white/75 leading-relaxed max-w-[80%]"
                style={{ fontSize: 'clamp(9px, 1.4%, 16px)' }}
              >
                Únete a la red de servicios de viaje más completa de Guatemala.
                Registro gratuito · Pagos semanales · Soporte 24/7
              </p>

              {/* Stats row */}
              <div className="flex items-center gap-[4%] mt-[3%]">
                {[
                  { val: '446+', label: 'Socios' },
                  { val: '100%', label: 'Gratis' },
                  { val: '8', label: 'Categorías' },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div
                      className="font-extrabold text-orange-400"
                      style={{ fontSize: 'clamp(14px, 2.5%, 28px)' }}
                    >
                      {s.val}
                    </div>
                    <div
                      className="text-white/60"
                      style={{ fontSize: 'clamp(7px, 1%, 11px)' }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side — CTA pill */}
            <div className="flex flex-col items-center justify-center ml-[4%]">
              <div
                className="rounded-2xl bg-orange-500/20 border border-orange-400/40 text-center"
                style={{ padding: 'clamp(12px, 2%, 24px)', minWidth: 'clamp(80px, 14%, 160px)' }}
              >
                <div
                  className="font-extrabold text-white"
                  style={{ fontSize: 'clamp(10px, 1.6%, 18px)' }}
                >
                  Lanzamiento
                </div>
                <div
                  className="font-extrabold text-orange-400"
                  style={{ fontSize: 'clamp(14px, 2.4%, 28px)' }}
                >
                  Mayo 2026
                </div>
                <div
                  className="text-white/60 mt-1"
                  style={{ fontSize: 'clamp(7px, 0.9%, 10px)' }}
                >
                  travelzigo.com
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-r from-orange-600/80 to-orange-800/60 flex items-center justify-between"
            style={{ padding: 'clamp(4px, 0.8%, 10px) clamp(16px, 4%, 48px)' }}
          >
            <span
              className="text-white/90 font-medium"
              style={{ fontSize: 'clamp(7px, 1%, 12px)' }}
            >
              🇬🇹 Red de Turismo Guatemala
            </span>
            <span
              className="text-white/70"
              style={{ fontSize: 'clamp(7px, 1%, 12px)' }}
            >
              hello@travelzigo.com
            </span>
          </div>
        </div>

        <p className="text-white/30 text-xs mt-4">
          Esta es la imagen que aparece cuando se comparte el link en WhatsApp, Facebook, Twitter, etc.
        </p>
      </div>
    </div>
  );
}