import React from 'react';

const CakesSuppliesHero = () => {
  return (
    <section className="relative py-20 px-4 bg-cover bg-center bg-no-repeat" style={{backgroundImage: "linear-gradient(rgba(166, 58, 80, 0.7), rgba(166, 58, 80, 0.7)), url('https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"}}>
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Our Creations<br />
          and Supplies
        </h1>
        <p className="text-lg md:text-xl text-white mb-8 max-w-3xl mx-auto opacity-90">
          Discover our latest cake masterpieces and get the professional tools you need to create your own sweet successes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-white text-[#a63a50] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#f0e7d8] transition duration-300 w-full sm:w-auto">
            View New Creations
          </button>
          <button className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#a63a50] transition duration-300 w-full sm:w-auto">
            Shop Supplies
          </button>
        </div>
      </div>
    </section>
  );
};

export default CakesSuppliesHero;