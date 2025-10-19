import React from 'react';

const BakingTutorials = () => {
  return (
    <section className="py-16 px-4 bg-[#f0e7d8]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Images Section */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="h-32 md:h-48 bg-gradient-to-br from-[#ab9ba6]/30 to-[#ba6e6e]/30 rounded-lg overflow-hidden">
                <img 
                  src="https://i.pinimg.com/736x/fc/25/44/fc25448433588cb4536ca12d9c1d782e.jpg"
                  alt="Baking tutorial step 1" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-32 md:h-48 bg-amber-200 rounded-lg overflow-hidden">
                <img 
                  src="https://i.pinimg.com/736x/1e/9f/4b/1e9f4b64f13c5b30b7f9ac6bd17a2d1a.jpg" 
                  alt="Baking tutorial step 2" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="mt-8 space-y-4">
              <div className="h-32 md:h-48 bg-amber-200 rounded-lg overflow-hidden">
                <img 
                  src="https://i.pinimg.com/736x/f5/7a/de/f57ade49f751f4ca3f1cbe1e069394eb.jpg" 
                  alt="Baking tutorial step 3" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-32 md:h-48 bg-amber-200 rounded-lg overflow-hidden">
                <img 
                  src="https://i.pinimg.com/1200x/28/af/a8/28afa809d1f1b69cef3b2ca2c9c06d08.jpg" 
                  alt="Baking tutorial step 4" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          
          {/* Content Section */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-[#a63a50] mb-6">Baking Tutorials</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Learning to bake is a journey, and we're here to guide you every step of the way. Our comprehensive video tutorials cover everything from basic techniques to advanced decorating skills.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Whether you're a complete beginner or looking to refine your skills, our step-by-step guides make baking accessible and enjoyable. Join thousands of home bakers who have transformed their kitchens into creative spaces.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              From mixing the perfect batter to creating stunning decorations, we cover all the fundamentals you need to succeed in your baking journey.
            </p>
            <button className="bg-[#ba6e6e] text-white px-8 py-3 rounded-lg hover:bg-[#a63a50] transition duration-300 font-semibold">
              Watch Tutorials →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BakingTutorials;