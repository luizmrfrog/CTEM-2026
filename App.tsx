
import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { Local } from './components/Local';
import { Offer } from './components/Offer';
import { Workshops } from './components/Workshops';
import { Legacy } from './components/Legacy';
import { Social } from './components/Social';
import { Logos } from './components/Logos';
import { Footer } from './components/Footer';
import { WhatsApp } from './components/WhatsApp';
import { Navbar } from './components/Navbar';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-ctem-turquoise selection:text-ctem-dark">
      <Navbar isScrolled={isScrolled} />
      
      <main>
        <Hero />
        <Manifesto />
        <Local />
        <Offer />
        <Workshops />
        <Legacy />
        <Social />
        <Logos />
      </main>

      <Footer />
      <WhatsApp />
    </div>
  );
};

export default App;
