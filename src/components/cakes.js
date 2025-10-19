import React from 'react';

import Cake3 from '../assets/cake3.jpg'

const Cakes = () => {
  return (
    <section className="py-16 px-4 bg-pink-100">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#a63a50] mb-8 md:mb-12">Our Cakes</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Debut Celebration */}
          <div className="bg-[#f0e7d8] p-6 rounded-lg shadow-md border border-[#ab9ba6]/20">
            <div className="h-48 bg-gradient-to-br from-[#ab9ba6]/30 to-[#ba6e6e]/30 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
              <span className="text-[#a63a50] font-semibold">
                <img src="https://i.pinimg.com/736x/ad/1f/b6/ad1fb6600d9a7866eb9fec657cebc239.jpg" className="w-full h-full object-cover" alt="Debut Celebration Cake"/>
              </span>
            </div>
            <h3 className="text-lg font-semibold text-[#a63a50] mb-2">Debut Celebration</h3>
            <p className="text-[#a1674a]">A stunning centerpiece cake created to make special moments unforgettable</p>
          </div>
          
          {/* Chocolate Fudge Cake */}
          <div className="bg-[#f0e7d8] p-6 rounded-lg shadow-md border border-[#ab9ba6]/20">
            <div className="h-48 bg-gradient-to-br from-[#ab9ba6]/30 to-[#ba6e6e]/30 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
              <span className="text-[#a63a50] font-semibold">
                <img src={Cake3} className="w-full h-full object-cover" alt="Chocolate Fudge Cake"/>
              </span>
            </div>
            <h3 className="text-lg font-semibold text-[#a63a50] mb-2">Chocolate Fudge Cake</h3>
            <p className="text-[#a1674a]">Rich made of chocolate with decadent fudge flavor</p>
          </div>
          
          {/* Cartoon Themed Cake */}
          <div className="bg-[#f0e7d8] p-6 rounded-lg shadow-md border border-[#ab9ba6]/20">
            <div className="h-48 bg-gradient-to-br from-[#ab9ba6]/30 to-[#ba6e6e]/30 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
              <span className="text-[#a63a50] font-semibold">
                <img src="https://i.pinimg.com/1200x/f4/11/15/f41115112b301d4cddebebcb78fb38af.jpg" className="w-full h-full object-cover" alt="Cartoon Themed Cake"/>
              </span>
            </div>
            <h3 className="text-lg font-semibold text-[#a63a50] mb-2">Cartoon Themed Cake</h3>
            <p className="text-[#a1674a]">Fun, playful designs that bring characters to life</p>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <a href="https://www.w3schools.com" className="inline-block bg-[#ba6e6e] text-white px-6 py-3 rounded-lg hover:bg-[#a63a50] transition duration-300">
            View Full Cakes Gallery →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Cakes;
