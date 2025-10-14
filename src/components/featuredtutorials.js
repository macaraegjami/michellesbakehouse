import React from 'react';

const FeaturedTutorials = () => {
  return (
    <section className="py-16 px-4 bg-[#f0e7d8]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-[#a63a50] mb-8 md:mb-12">Featured Tutorials</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* How to Make a Perfect Sponge Cake */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-[#ab9ba6]/20">
            <div className="h-64 bg-gradient-to-br from-[#ab9ba6]/30 to-[#ba6e6e]/30 flex items-center justify-center overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Perfect Sponge Cake Tutorial" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="bg-[#a63a50] text-white px-3 py-1 rounded-full text-sm font-medium inline-block mb-4">
                How to Make a Perfect Sponge Cake
              </div>
              <p className="text-[#a1674a] mb-4 leading-relaxed">
                Master the art of creating light, fluffy sponge cakes that serve as the perfect base for any celebration. Learn the secrets to achieving the ideal texture and rise.
              </p>
              <button className="bg-[#a63a50] text-white px-6 py-3 rounded-lg hover:bg-[#ba6e6e] transition duration-300 font-semibold">
                Watch Tutorial →
              </button>
            </div>
          </div>
          
          {/* Beginner's Guide to Decorating with Frosting */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-[#ab9ba6]/20">
            <div className="h-64 bg-gradient-to-br from-[#ab9ba6]/30 to-[#ba6e6e]/30 flex items-center justify-center overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Frosting Decoration Tutorial" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="bg-[#ba6e6e] text-white px-3 py-1 rounded-full text-sm font-medium inline-block mb-4">
                Beginner's Guide to Decorating with Frosting
              </div>
              <p className="text-[#a1674a] mb-4 leading-relaxed">
                Transform simple cakes into stunning masterpieces with professional frosting techniques. Perfect for beginners looking to elevate their cake decorating skills.
              </p>
              <button className="bg-[#a63a50] text-white px-6 py-3 rounded-lg hover:bg-[#ba6e6e] transition duration-300 font-semibold">
                Watch Tutorial →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTutorials;