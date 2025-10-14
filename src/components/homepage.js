import React from 'react';
import Hero from './hero.js';
import Services from './services.js';
import Cakes from './cakes.js';
import BakingSupplies from './bakingsupplies.js';
import BakingTutorials from './bakingtutorials.js';
import CallToAction from './calltoaction.js';

const HomePage = () => {
  return (
    <div>
      <Hero />
      <Services />
      <Cakes />
      <BakingSupplies />
      <BakingTutorials />
      <CallToAction />
    </div>
  );
};

export default HomePage;