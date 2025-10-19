import React from 'react';

const Services = () => {
  return (
    <section className="py-16 px-4 bg-pink-100">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-[#a63a50] mb-8 md:mb-12">What We Offer</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          
          <div className="bg-[#f0e7d8] p-6 rounded-lg shadow-md text-center border border-[#ab9ba6]/20">
            <div className="w-16 h-16 bg-[#ab9ba6]/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#a63a50]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#a63a50] mb-2">Baking Supplies</h3>
            <p className="text-[#a1674a]">Tools, molds, and ingredients for every baker</p>
          </div>
          
          
          <div className="bg-[#f0e7d8] p-6 rounded-lg shadow-md text-center border border-[#ab9ba6]/20">
            <div className="w-16 h-16 bg-[#ab9ba6]/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#a63a50]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#a63a50] mb-2">Video Tutorials</h3>
            <p className="text-[#a1674a]">Learn baking tips and tricks online</p>
          </div>
          
          
          <div className="bg-[#f0e7d8] p-6 rounded-lg shadow-md text-center border border-[#ab9ba6]/20">
            <div className="w-16 h-16 bg-[#ab9ba6]/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#a63a50]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A1.5 1.5 0 013 15.546V5a2 2 0 012-2h14a2 2 0 012 2v10.546z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#a63a50] mb-2">Custom Cakes</h3>
            <p className="text-[#a1674a]">Made to fit any theme or occasion. Whatever you're covered</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
