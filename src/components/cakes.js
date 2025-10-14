import React from 'react';

import Cake3 from '../assets/cake3.jpg'

const Cakes = () => {
  return (
    <section className="py-16 px-4 bg-amber-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-amber-800 mb-8 md:mb-12">Our Cakes</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Debut Celebration */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="h-48 bg-amber-200 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-amber-700 font-semibold"><img src={Cake3}/></span>
            </div>
            <h3 className="text-xl font-semibold text-amber-800 mb-2">Debut Celebration</h3>
            <p className="text-amber-600">A stunning centerpiece cake created to make special moments unforgettable</p>
          </div>
          
          {/* Chocolate Fudge Cake */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="h-48 bg-amber-200 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-amber-700 font-semibold"><img src={Cake3}/></span>
            </div>
            <h3 className="text-xl font-semibold text-amber-800 mb-2">Chocolate Fudge Cake</h3>
            <p className="text-amber-600">Rich made of chocolate with decadent fudge flavor</p>
          </div>
          
          {/* Cartoon Themed Cake */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="h-48 bg-amber-200 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-amber-700 font-semibold"><img src={Cake3}/></span>
            </div>
            <h3 className="text-xl font-semibold text-amber-800 mb-2">Cartoon Themed Cake</h3>
            <p className="text-amber-600">Fun, playful designs that bring characters to life</p>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <a href="https://www.w3schools.com" className="inline-block bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition duration-300">
            View Full Cakes Gallery →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Cakes;
