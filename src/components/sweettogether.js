import React from 'react';

const SweetTogether = () => {
  return (
    <section className="py-16 px-4 bg-gradient-to-r from-[#a63a50] to-[#ba6e6e]">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
          Let's make something sweet together!
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <button className="bg-white text-[#a63a50] px-8 py-4 rounded-lg hover:bg-[#f0e7d8] transition duration-300 font-semibold text-lg w-full sm:w-auto">
            Visit our Instagram
          </button>
          <button className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-[#a63a50] transition duration-300 font-semibold text-lg w-full sm:w-auto">
            Visit our Facebook Page
          </button>
        </div>
        
        <p className="text-white opacity-90 text-lg max-w-2xl mx-auto">
          Follow us on social media for daily baking inspiration, behind-the-scenes content, and exclusive tutorials!
        </p>
      </div>
    </section>
  );
};

export default SweetTogether;