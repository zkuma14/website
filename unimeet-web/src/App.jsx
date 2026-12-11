import { useEffect, useState } from 'react';
import './App.css';
import AboutSection from './components/AboutSection';
import EventsSection from './components/EventsSection';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import HistorySection from './components/HistorySection';
import Modal from './components/Modal';
import ServicePrototypePage from './components/ServicePrototypePage';
import ServicesSection from './components/ServicesSection';

function getServiceFromUrl() {
  return new URLSearchParams(window.location.search).get('service');
}

export default function App() {
  const [modal, setModal] = useState(null);
  const [serviceKey, setServiceKey] = useState(getServiceFromUrl);

  useEffect(() => {
    const handlePopState = () => {
      setServiceKey(getServiceFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToService = (key) => {
    const url = new URL(window.location.href);
    url.searchParams.set('service', key);
    url.hash = '';
    window.history.pushState({}, '', url);
    setServiceKey(key);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateToHome = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('service');
    window.history.pushState({}, '', url);
    setServiceKey(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (serviceKey) {
    return <ServicePrototypePage serviceKey={serviceKey} onBack={navigateToHome} />;
  }

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={navigateToService} />
        <EventsSection onOpenSubmit={() => setModal({ type: 'submit' })} />
        <HistorySection />
      </main>
      <Footer onOpenModal={setModal} />
      <Modal modal={modal} onClose={() => setModal(null)} />
    </>
  );
}
