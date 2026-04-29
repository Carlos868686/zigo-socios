import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function FloatingRegisterBtn() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a
      href="#registro"
      className={`fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-5 py-3 rounded-full transition-all duration-500 cursor-pointer whitespace-nowrap ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
      style={{ boxShadow: '0 4px 20px rgba(249,115,22,0.35)' }}
    >
      <i className="ri-user-add-line text-base"></i>
      {t('float_btn')}
    </a>
  );
}
