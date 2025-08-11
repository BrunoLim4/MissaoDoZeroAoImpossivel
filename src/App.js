import React from 'react';
import HeroSection from './components/HeroSection';
import BenefitsSection from './components/BenefitsSection';
import CallToAction from './components/CallToAction';
import CarouselSection from './components/CarouselSection';
import PackBeneficio from './components/PackBeneficio';
import Chamada from './components/chamada';
import Rodape from './components/Rodape';
import './App.css';

function App() {
  return (
    <div className="App">
      <HeroSection />
      <BenefitsSection />
      <CallToAction />
      <CarouselSection />
      <PackBeneficio />
      <Chamada />
      <Rodape />
    </div>
  );
}

export default App;
