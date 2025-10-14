import React from 'react';

const WhyLearnWithUs = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-[#a63a50] mb-12">Why Learn With Us</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Easy to follow guides */}
          <div className="bg-[#f0e7d8] p-6 rounded-lg shadow-md text-center border border-[#ab9ba6]/20">
            <div className="w-16 h-16 bg-[#ab9ba6]/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#a63a50]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#a63a50] mb-3">Easy to follow guides</h3>
            <p className="text-[#a1674a]">
              Step-by-step instructions that make complex techniques simple and achievable for bakers of all skill levels.
            </p>
          </div>
          
          {/* Tips & tricks for perfect baking */}
          <div className="bg-[#f0e7d8] p-6 rounded-lg shadow-md text-center border border-[#ab9ba6]/20">
            <div className="w-16 h-16 bg-[#ab9ba6]/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#a63a50]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#a63a50] mb-3">Tips & tricks for perfect baking</h3>
            <p className="text-[#a1674a]">
              Learn insider secrets and professional techniques that will elevate your baking from good to extraordinary.
            </p>
          </div>
          
          {/* Tips & tricks for beginners and pros */}
          <div className="bg-[#f0e7d8] p-6 rounded-lg shadow-md text-center border border-[#ab9ba6]/20">
            <div className="w-16 h-16 bg-[#ab9ba6]/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#a63a50]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#a63a50] mb-3">Tips & tricks for beginners and pros</h3>
            <p className="text-[#a1674a]">
              Whether you're just starting out or looking to master advanced techniques, our tutorials cater to every skill level.
            </p>
          </div>
        </div>
        
        <div className="text-center">
          <button className="bg-[#a63a50] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#ba6e6e] transition duration-300">
            View More Tutorials →
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyLearnWithUs;