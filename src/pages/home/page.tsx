import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FloatingRegisterBtn from '@/components/feature/FloatingRegisterBtn';
import CTA from './components/CTA';
import Counter from './components/Counter';
import ComoFunciona from './components/ComoFunciona';
import GaleriaGuatemala from './components/GaleriaGuatemala';
import SociosDestacados from './components/SociosDestacados';
import MapaGuatemala from './components/MapaGuatemala';
import RegistroForm from './components/RegistroForm';
import Beneficios from './components/Beneficios';
import Servicios from './components/Servicios';
import PreciosComisiones from './components/PreciosComisiones';
import FAQ from './components/FAQ';
import Contacto from './components/Contacto';
import Footer from './components/Footer';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      const el = document.getElementById(state.scrollTo);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [location.state]);

  return (
    <main className="min-h-screen font-sans">
      <Navbar />
      <Hero />
      <CTA />
      <Counter />
      <ComoFunciona />
      <GaleriaGuatemala />
      <SociosDestacados />
      <MapaGuatemala />
      <RegistroForm />
      <Beneficios />
      <Servicios />
      <PreciosComisiones />
      <FAQ />
      <Contacto />
      <Footer />
      <FloatingRegisterBtn />
    </main>
  );
}
