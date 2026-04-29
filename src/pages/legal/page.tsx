import { useState } from 'react';
import { Link } from 'react-router-dom';

type Tab = 'privacidad' | 'terminos';

export default function LegalPage() {
  const [activeTab, setActiveTab] = useState<Tab>('privacidad');

  return (
    <div className="min-h-screen bg-[#fafaf8] font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Header */}
      <header className="bg-gradient-to-br from-[#2d1a06] via-[#3d2208] to-[#1a0f03] text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 transition-colors text-sm mb-8 cursor-pointer">
            <i className="ri-arrow-left-line"></i>
            Volver al inicio
          </Link>
          <div className="flex justify-center mb-6">
            <div className="relative inline-flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/50 via-amber-400/40 to-orange-500/50 blur-3xl scale-[2.2] rounded-full"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-orange-600/20 via-amber-500/15 to-orange-600/20 blur-2xl scale-[1.8] rounded-full"></div>
              <img
                src="https://static.readdy.ai/image/eca6f2bfdd83cf542937be33ff1b48f8/0b747ad58dcd8d25f89c074b7846c9a5.png"
                alt="Zigo Logo"
                className="relative h-40 w-auto object-contain drop-shadow-2xl"
              />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Documentos Legales</h1>
          <p className="text-white/60 text-sm">Última actualización: 29 de abril de 2026</p>
        </div>
      </header>

      {/* Tab Switcher */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex gap-1 py-3 w-fit">
            <button
              onClick={() => setActiveTab('privacidad')}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'privacidad'
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <i className="ri-shield-check-line mr-2"></i>
              Política de Privacidad
            </button>
            <button
              onClick={() => setActiveTab('terminos')}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'terminos'
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <i className="ri-file-text-line mr-2"></i>
              Términos de Uso
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        {activeTab === 'privacidad' ? <PrivacyPolicy /> : <TermsOfUse />}
      </main>

      {/* Footer mini */}
      <footer className="bg-gradient-to-br from-[#2d1a06] via-[#3d2208] to-[#1a0f03] text-white py-8 mt-12">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">&copy; {new Date().getFullYear()} Zigo Travel. Todos los derechos reservados.</p>
          <Link to="/" className="text-xs text-orange-400 hover:text-orange-300 transition-colors cursor-pointer">
            Volver al sitio principal
          </Link>
        </div>
      </footer>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
        <span className="w-1 h-5 bg-orange-500 rounded-full inline-block"></span>
        <a id={title.toLowerCase().replace(/\s+/g, '-')} href={`#${title.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-orange-600 transition-colors">
          {title}
        </a>
      </h4>
      <div className="text-gray-600 text-sm leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

function PrivacyPolicy() {
  return (
    <article itemScope itemType="https://schema.org/WebPage">
      <div className="bg-orange-50 border border-orange-100 rounded-lg p-5 mb-10">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 flex items-center justify-center text-orange-500 flex-shrink-0">
            <i className="ri-information-line text-xl"></i>
          </div>
          <p className="text-sm text-orange-800">
            En <strong>Zigo Travel</strong> nos comprometemos a proteger tu información personal. Esta política explica qué datos recopilamos, cómo los usamos y cuáles son tus derechos como usuario.
          </p>
        </div>
      </div>

      <Section title="1. Responsable del Tratamiento">
        <p>
          El responsable del tratamiento de tus datos personales es <strong>Zigo Travel</strong>, con domicilio en Ciudad de Guatemala, Guatemala. Puedes contactarnos en cualquier momento a través de{' '}
          <a href="mailto:hello@travelzigo.com" className="text-orange-600 hover:underline">hello@travelzigo.com</a>.
        </p>
      </Section>

      <Section title="2. Datos que Recopilamos">
        <p>Recopilamos los siguientes tipos de información cuando te registras como socio o utilizas nuestros servicios:</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li><strong>Datos de identificación:</strong> nombre completo, nombre de empresa o negocio.</li>
          <li><strong>Datos de contacto:</strong> correo electrónico, número de teléfono o WhatsApp.</li>
          <li><strong>Datos del negocio:</strong> tipo de servicio, ciudad o departamento, descripción del negocio.</li>
          <li><strong>Datos de navegación:</strong> dirección IP, tipo de navegador, páginas visitadas, tiempo de sesión.</li>
          <li><strong>Cookies:</strong> utilizamos cookies técnicas y analíticas para mejorar la experiencia del usuario.</li>
        </ul>
      </Section>

      <Section title="3. Finalidad del Tratamiento">
        <p>Utilizamos tus datos personales para las siguientes finalidades:</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>Procesar y gestionar tu solicitud de registro como socio Zigo.</li>
          <li>Comunicarnos contigo sobre el proceso de incorporación y el lanzamiento de la plataforma.</li>
          <li>Enviarte información relevante sobre el programa de socios, actualizaciones y novedades.</li>
          <li>Mejorar nuestros servicios y la experiencia en la plataforma mediante análisis estadísticos.</li>
          <li>Cumplir con obligaciones legales y regulatorias aplicables en Guatemala.</li>
        </ul>
      </Section>

      <Section title="4. Base Legal del Tratamiento">
        <p>El tratamiento de tus datos se basa en:</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li><strong>Consentimiento:</strong> al completar el formulario de registro, otorgas tu consentimiento expreso para el tratamiento de tus datos.</li>
          <li><strong>Ejecución de contrato:</strong> para gestionar la relación contractual como socio de la plataforma.</li>
          <li><strong>Interés legítimo:</strong> para mejorar nuestros servicios y comunicarnos contigo sobre el programa.</li>
        </ul>
      </Section>

      <Section title="5. Compartición de Datos con Terceros">
        <p>Zigo Travel no vende, alquila ni cede tus datos personales a terceros con fines comerciales. Sin embargo, podemos compartir información con:</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li><strong>Proveedores de servicios tecnológicos:</strong> empresas especializadas que nos ayudan a operar y mejorar la plataforma, como servicios de base de datos, análisis web y comunicaciones.</li>
          <li><strong>Autoridades competentes:</strong> cuando sea requerido por ley o resolución judicial.</li>
        </ul>
        <p className="mt-2">Todos nuestros proveedores están sujetos a acuerdos de confidencialidad y solo procesan datos según nuestras instrucciones.</p>
      </Section>

      <Section title="6. Transferencias Internacionales">
        <p>
          Algunos de nuestros proveedores tecnológicos pueden procesar datos fuera de Guatemala. En estos casos, nos aseguramos de que existan garantías adecuadas de protección, como cláusulas contractuales estándar o certificaciones de privacidad reconocidas internacionalmente.
        </p>
      </Section>

      <Section title="7. Conservación de Datos">
        <p>
          Conservamos tus datos personales durante el tiempo necesario para cumplir con las finalidades descritas en esta política, y en todo caso durante el período que establezca la legislación guatemalteca aplicable. Una vez que ya no sean necesarios, los eliminaremos de forma segura.
        </p>
      </Section>

      <Section title="8. Tus Derechos">
        <p>Como titular de los datos, tienes los siguientes derechos:</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li><strong>Acceso:</strong> conocer qué datos tenemos sobre ti.</li>
          <li><strong>Rectificación:</strong> corregir datos inexactos o incompletos.</li>
          <li><strong>Cancelación/Eliminación:</strong> solicitar la eliminación de tus datos cuando ya no sean necesarios.</li>
          <li><strong>Oposición:</strong> oponerte al tratamiento de tus datos en determinadas circunstancias.</li>
          <li><strong>Portabilidad:</strong> recibir tus datos en un formato estructurado y de uso común.</li>
        </ul>
        <p className="mt-2">
          Para ejercer cualquiera de estos derechos, escríbenos a{' '}
          <a href="mailto:hello@travelzigo.com" className="text-orange-600 hover:underline">hello@travelzigo.com</a>{' '}
          indicando tu nombre completo y el derecho que deseas ejercer.
        </p>
      </Section>

      <Section title="9. Cookies y Tecnologías de Seguimiento">
        <p>Utilizamos las siguientes tecnologías en nuestro sitio web:</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li><strong>Cookies técnicas:</strong> necesarias para el funcionamiento básico del sitio.</li>
          <li><strong>Cookies analíticas:</strong> para analizar el tráfico y comportamiento de los usuarios de forma anónima y agregada, con el fin de mejorar la experiencia en el sitio.</li>
        </ul>
        <p className="mt-2">Puedes configurar tu navegador para rechazar cookies, aunque esto puede afectar la funcionalidad del sitio.</p>
      </Section>

      <Section title="10. Seguridad de los Datos">
        <p>
          Implementamos medidas técnicas y organizativas apropiadas para proteger tus datos personales contra acceso no autorizado, pérdida, destrucción o divulgación. Utilizamos cifrado SSL/TLS para todas las transmisiones de datos y almacenamiento seguro en servidores certificados.
        </p>
      </Section>

      <Section title="11. Cambios a esta Política">
        <p>
          Podemos actualizar esta Política de Privacidad periódicamente. Te notificaremos sobre cambios significativos por correo electrónico o mediante un aviso destacado en nuestro sitio web. La fecha de última actualización siempre estará visible al inicio de este documento.
        </p>
      </Section>

      <Section title="12. Contacto">
        <p>
          Si tienes preguntas, comentarios o inquietudes sobre esta Política de Privacidad, contáctanos en:{' '}
          <a href="mailto:hello@travelzigo.com" className="text-orange-600 hover:underline">hello@travelzigo.com</a>
        </p>
      </Section>
    </article>
  );
}

function TermsOfUse() {
  return (
    <article itemScope itemType="https://schema.org/WebPage">
      <div className="bg-amber-50 border border-amber-100 rounded-lg p-5 mb-10">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 flex items-center justify-center text-amber-600 flex-shrink-0">
            <i className="ri-file-text-line text-xl"></i>
          </div>
          <p className="text-sm text-amber-800">
            Al registrarte como socio o utilizar los servicios de <strong>Zigo Travel</strong>, aceptas los presentes Términos de Uso. Lee este documento detenidamente antes de completar tu registro.
          </p>
        </div>
      </div>

      <Section title="1. Aceptación de los Términos">
        <p>
          Al acceder y utilizar el sitio web de Zigo Travel (<a href="https://travelzigo.com" className="text-orange-600 hover:underline" rel="nofollow">travelzigo.com</a>) y sus servicios, aceptas quedar vinculado por estos Términos de Uso. Si no estás de acuerdo con alguno de estos términos, te pedimos que no utilices nuestros servicios.
        </p>
      </Section>

      <Section title="2. Descripción del Servicio">
        <p>
          Zigo Travel es una plataforma digital que conecta negocios de turismo y servicios relacionados con viajeros nacionales e internacionales en Guatemala. El programa de socios permite a negocios registrados recibir reservas, solicitudes y pagos a través de la plataforma.
        </p>
        <p className="mt-2">
          El lanzamiento oficial de la plataforma está programado para <strong>mayo 2026</strong>. El registro actual es de carácter previo al lanzamiento y no garantiza disponibilidad inmediata de todas las funcionalidades.
        </p>
      </Section>

      <Section title="3. Registro como Socio">
        <p>Para registrarte como socio de Zigo, debes:</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>Ser mayor de 18 años o representante legal de una empresa legalmente constituida.</li>
          <li>Proporcionar información veraz, completa y actualizada sobre tu negocio.</li>
          <li>Operar un negocio legítimo relacionado con el turismo o servicios para viajeros en Guatemala.</li>
          <li>Contar con los permisos, licencias y habilitaciones legales requeridas para operar tu negocio.</li>
          <li>Aceptar expresamente estos Términos de Uso y la Política de Privacidad.</li>
        </ul>
      </Section>

      <Section title="4. Modelo de Comisiones">
        <p>El programa de socios Zigo opera bajo un modelo de comisión por transacción. Las comisiones varían según el tipo y tamaño del negocio, y serán comunicadas directamente a cada socio durante el proceso de incorporación.</p>
        <p className="mt-2">
          Las comisiones se descuentan únicamente cuando una transacción se completa exitosamente. No se cobran comisiones por reservas canceladas antes de su confirmación. Zigo se reserva el derecho de modificar las tasas de comisión con previo aviso de 30 días.
        </p>
      </Section>

      <Section title="5. Pagos a Socios">
        <p>
          Los pagos a socios se realizan de forma semanal, directamente a la cuenta bancaria registrada. Zigo no se hace responsable por demoras causadas por el sistema bancario del socio. Para recibir pagos, el socio debe mantener información bancaria válida y actualizada en su perfil.
        </p>
      </Section>

      <Section title="6. Obligaciones del Socio">
        <p>Como socio de Zigo, te comprometes a:</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>Mantener actualizada la información de tu perfil y servicios.</li>
          <li>Cumplir con las reservas y solicitudes recibidas a través de la plataforma.</li>
          <li>Tratar a los viajeros con respeto y profesionalismo.</li>
          <li>No publicar información falsa, engañosa o que infrinja derechos de terceros.</li>
          <li>Cumplir con todas las leyes y regulaciones aplicables en Guatemala.</li>
          <li>No utilizar la plataforma para actividades ilegales o fraudulentas.</li>
        </ul>
      </Section>

      <Section title="7. Propiedad Intelectual">
        <p>
          Todo el contenido del sitio web de Zigo Travel, incluyendo textos, imágenes, logotipos, diseños y software, es propiedad de Zigo Travel o sus licenciantes y está protegido por las leyes de propiedad intelectual aplicables. Queda prohibida su reproducción, distribución o uso sin autorización expresa por escrito.
        </p>
        <p className="mt-2">
          Al registrarte como socio, otorgas a Zigo una licencia no exclusiva para usar el nombre, logotipo e imágenes de tu negocio con fines de promoción dentro de la plataforma.
        </p>
      </Section>

      <Section title="8. Limitación de Responsabilidad">
        <p>
          Zigo Travel actúa como intermediario entre socios y viajeros. No somos responsables por:
        </p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>La calidad, seguridad o legalidad de los servicios ofrecidos por los socios.</li>
          <li>Disputas entre socios y viajeros.</li>
          <li>Pérdidas económicas derivadas de cancelaciones o incumplimientos de terceros.</li>
          <li>Interrupciones del servicio por causas de fuerza mayor o mantenimiento técnico.</li>
        </ul>
      </Section>

      <Section title="9. Suspensión y Terminación">
        <p>
          Zigo Travel se reserva el derecho de suspender o cancelar la cuenta de un socio en caso de:
        </p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>Incumplimiento de estos Términos de Uso.</li>
          <li>Proporcionar información falsa o fraudulenta.</li>
          <li>Comportamiento que dañe la reputación de Zigo o de otros socios.</li>
          <li>Actividades ilegales o que violen derechos de terceros.</li>
        </ul>
        <p className="mt-2">El socio puede cancelar su cuenta en cualquier momento enviando una solicitud a <a href="mailto:hello@travelzigo.com" className="text-orange-600 hover:underline">hello@travelzigo.com</a>.</p>
      </Section>

      <Section title="10. Modificaciones al Servicio">
        <p>
          Zigo Travel se reserva el derecho de modificar, suspender o discontinuar cualquier aspecto del servicio en cualquier momento. Notificaremos a los socios sobre cambios significativos con al menos 30 días de anticipación, salvo en casos de emergencia o requerimientos legales.
        </p>
      </Section>

      <Section title="11. Ley Aplicable y Jurisdicción">
        <p>
          Estos Términos de Uso se rigen por las leyes de la República de Guatemala. Cualquier disputa que surja en relación con estos términos será sometida a la jurisdicción de los tribunales competentes de la Ciudad de Guatemala, Guatemala.
        </p>
      </Section>

      <Section title="12. Contacto">
        <p>
          Para cualquier consulta sobre estos Términos de Uso, contáctanos en:{' '}
          <a href="mailto:hello@travelzigo.com" className="text-orange-600 hover:underline">hello@travelzigo.com</a>
        </p>
      </Section>
    </article>
  );
}
