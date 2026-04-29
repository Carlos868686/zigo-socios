import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL as string,
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY as string
);

const SERVICES_ES = [
  'Aerolíneas',
  'Hoteles & Airbnb',
  'Taxis & Traslados',
  'Restaurantes',
  'Tours & Agencias',
  'Traductores',
  'Renta de Autos',
  'Tiendas Local',
];

const SERVICES_EN = [
  'Airlines',
  'Hotels & Airbnb',
  'Taxis & Transfers',
  'Restaurants',
  'Tours & Agencies',
  'Translators',
  'Car Rental',
  'Local Shops',
];

export default function RegistroForm() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [error, setError] = useState('');

  const services = i18n.language === 'es' ? SERVICES_ES : SERVICES_EN;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      nombre: data.get('nombre') as string,
      empresa: data.get('empresa') as string,
      email: data.get('email') as string,
      telefono: data.get('telefono') as string,
      ciudad: data.get('ciudad') as string,
      tipo_servicio: data.get('tipo_servicio') as string,
      descripcion: data.get('descripcion') as string,
      como_conociste: data.get('como_conociste') as string,
    };

    setLoading(true);
    setError('');

    try {
      const { error: fnError } = await supabase.functions.invoke('register-partner', {
        body: payload,
      });

      if (fnError) {
        console.error('Edge function error:', fnError);
        setError(i18n.language === 'es' ? 'Ocurrió un error. Por favor intenta de nuevo.' : 'An error occurred. Please try again.');
      } else {
        navigate('/gracias');
      }
    } catch (err) {
      console.error('Submit error:', err);
      setError(i18n.language === 'es' ? 'Ocurrió un error. Por favor intenta de nuevo.' : 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="registro" className="py-20 bg-[#faf9f7]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left info */}
          <div>
            <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
              {t('reg_badge')}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
              {t('reg_title')}<br />
              <span className="text-orange-500">{t('reg_title2')}</span>
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              {t('reg_desc')}
            </p>

            <div className="space-y-4">
              {[
                t('reg_check1'),
                t('reg_check2'),
                t('reg_check3'),
                t('reg_check4'),
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                    <i className="ri-check-double-line text-orange-500 text-base"></i>
                  </div>
                  <span className="text-gray-600 text-sm">{item}</span>
                </div>
              ))}
            </div>

            {/* Launch badge */}
            <div className="mt-10 inline-flex items-center gap-3 bg-orange-50 border border-orange-200 rounded-2xl px-5 py-4">
              <div className="w-10 h-10 flex items-center justify-center bg-orange-500 rounded-xl flex-shrink-0">
                <i className="ri-rocket-line text-white text-lg"></i>
              </div>
              <div>
                <div className="text-xs text-orange-600 font-semibold uppercase tracking-wide">
                  {i18n.language === 'es' ? 'Lanzamiento oficial' : 'Official launch'}
                </div>
                <div className="text-sm font-bold text-gray-900">
                  {i18n.language === 'es' ? 'Mayo 2026 — ¡Regístrate ya!' : 'May 2026 — Register now!'}
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100">
            {submitted ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4 bg-orange-100 rounded-full">
                  <i className="ri-check-line text-3xl text-orange-500"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t('reg_success_title')}</h3>
                <p className="text-gray-500 text-sm">{t('reg_success_desc')}</p>
              </div>
            ) : (
              <form
                data-readdy-form
                id="registro-socios-zigo"
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">{t('reg_nombre')} *</label>
                    <input
                      type="text"
                      name="nombre"
                      required
                      placeholder="Juan García"
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">{t('reg_empresa')} *</label>
                    <input
                      type="text"
                      name="empresa"
                      required
                      placeholder="Mi Empresa S.A."
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-400 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">{t('reg_email')} *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="juan@empresa.com"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-400 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">{t('reg_telefono')} *</label>
                    <input
                      type="tel"
                      name="telefono"
                      required
                      placeholder="+502 0000 0000"
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">{t('reg_ciudad')} *</label>
                    <input
                      type="text"
                      name="ciudad"
                      required
                      placeholder="Guatemala, Quetzaltenango..."
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-400 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">{t('reg_tipo')} *</label>
                  <select
                    name="tipo_servicio"
                    required
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-orange-400 transition-colors cursor-pointer"
                  >
                    <option value="">{t('reg_tipo_placeholder')}</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                    {t('reg_descripcion')}
                    <span className="text-gray-400 font-normal ml-1">({charCount}/500)</span>
                  </label>
                  <textarea
                    name="descripcion"
                    rows={3}
                    maxLength={500}
                    placeholder={t('reg_descripcion_placeholder')}
                    onChange={(e) => setCharCount(e.target.value.length)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-400 transition-colors resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                    {t('reg_como_conociste')}
                  </label>
                  <select
                    name="como_conociste"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-orange-400 transition-colors cursor-pointer"
                  >
                    <option value="">{t('reg_como_conociste_placeholder')}</option>
                    <option value={t('reg_como_redes')}>{t('reg_como_redes')}</option>
                    <option value={t('reg_como_google')}>{t('reg_como_google')}</option>
                    <option value={t('reg_como_recomendacion')}>{t('reg_como_recomendacion')}</option>
                    <option value={t('reg_como_evento')}>{t('reg_como_evento')}</option>
                    <option value={t('reg_como_whatsapp')}>{t('reg_como_whatsapp')}</option>
                    <option value={t('reg_como_youtube')}>{t('reg_como_youtube')}</option>
                    <option value={t('reg_como_otro')}>{t('reg_como_otro')}</option>
                  </select>
                </div>

                {error && (
                  <p className="text-red-500 text-xs">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="whitespace-nowrap w-full flex items-center justify-center gap-2 py-3.5 rounded-lg bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <i className="ri-loader-4-line animate-spin"></i>
                      {t('reg_sending')}
                    </>
                  ) : (
                    <>
                      <i className="ri-send-plane-line"></i>
                      {t('reg_submit')}
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-gray-400">
                  {t('reg_terms')}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
