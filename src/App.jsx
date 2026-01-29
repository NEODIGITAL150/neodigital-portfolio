import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Systems from './components/Systems';
import Work from './components/Work';
import Process from './components/Process';
import About from './components/About';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WhatsAppBtn from './components/WhatsAppBtn';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Services />
      <Systems />
      <Work />
      <Process />
      <About />
      <FAQ />
      <Footer />
      <WhatsAppBtn />
    </div>
  );
}

export default App;
