import React from 'react';
import Hero from '../components/Hero';
import BizzomationShowcase from '../components/BizzomationShowcase';
import Projects from '../components/Projects';
import TechStack from '../components/TechStack';
import About from '../components/About';
import Metrics from '../components/Metrics';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <main className="relative bg-[#050907] overflow-x-clip">
      <Hero />
      <BizzomationShowcase />
      <Projects />
      <TechStack />
      <About />
      <Metrics />
      <Contact />
      <Footer />
    </main>
  );
};

export default Home;
