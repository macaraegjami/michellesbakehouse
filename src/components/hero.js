import React from 'react';

const Hero = () => {
  return (
    <section className="relative py-20 px-4 bg-cover bg-center bg-no-repeat" style={{backgroundImage: "linear-gradient(rgba(166, 58, 80, 0.6), rgba(161, 103, 74, 0.6)), url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"}}>
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Bake It Possible.<br />
          Make It Memorable.
        </h1>
        <p className="text-lg md:text-xl text-white mb-8 max-w-3xl mx-auto opacity-90">
          Transform your celebrations with custom cakes, learn with our expert tutorials, 
          and create magic with professional baking supplies.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-[#a63a50] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#ba6e6e] transition duration-300 w-full sm:w-auto">
            Order Custom Cake
          </button>
          <button className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#a63a50] transition duration-300 w-full sm:w-auto">
            Shop Supplies
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
