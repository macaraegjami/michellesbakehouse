import React from 'react';

const BakingTutorials = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Images Section */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="h-32 md:h-48 bg-amber-200 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1556909114-4eef382f6c4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                  alt="Baking tutorial step 1" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-32 md:h-48 bg-amber-200 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                  alt="Baking tutorial step 2" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="mt-8 space-y-4">
              <div className="h-32 md:h-48 bg-amber-200 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                  alt="Baking tutorial step 3" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-32 md:h-48 bg-amber-200 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1556909010-f2a74eef3c19?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                  alt="Baking tutorial step 4" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          
          {/* Content Section */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-amber-800 mb-6">Baking Tutorials</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Learning to bake is a journey, and we're here to guide you every step of the way. Our comprehensive video tutorials cover everything from basic techniques to advanced decorating skills.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Whether you're a complete beginner or looking to refine your skills, our step-by-step guides make baking accessible and enjoyable. Join thousands of home bakers who have transformed their kitchens into creative spaces.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              From mixing the perfect batter to creating stunning decorations, we cover all the fundamentals you need to succeed in your baking journey.
            </p>
            <button className="bg-amber-600 text-white px-8 py-3 rounded-lg hover:bg-amber-700 transition duration-300 font-semibold">
              Watch Tutorials →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BakingTutorials;