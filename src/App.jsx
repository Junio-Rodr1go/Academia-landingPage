import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Plans from './components/Plans';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FAQ from './components/FAQ';
import IconZap from './assets/IconZap'

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Benefits />
      <Plans />
      <Testimonials />
      <FAQ/>
      <Contact />
      <Footer />
      <IconZap />
    </div>
  );
}

export default App;