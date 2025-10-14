import React from 'react';
import CakesSuppliesHero from './cakessupplieshero.js';
import WhatsNew from './whatsnew.js';
import BakingSupplies from './bakingsupplies.js';

const CakesAndSuppliesPage = () => {
  return (
    <div>
      <CakesSuppliesHero />
      <WhatsNew />
      <BakingSupplies />
    </div>
  );
};

export default CakesAndSuppliesPage;