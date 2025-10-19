import React from 'react';

const BakingSupplies = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#a63a50] mb-4">Baking Supplies</h2>
        <p className="text-center text-[#ba6e6e] mb-8 max-w-2xl mx-auto text-lg font-medium">
          Your baking partner starts with the right tools.
        </p>
        <p className="text-center text-[#a1674a] mb-12 max-w-3xl mx-auto">
          From essential measuring cups to professional-grade mixers, we provide everything you need to create perfect bakes every time. Quality tools make all the difference in your baking journey.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {/* Whisk */}
          <div className="bg-[#f0e7d8] rounded-lg shadow-md overflow-hidden border border-[#ab9ba6]/20">
            <div className="h-32 md:h-48 bg-gradient-to-br from-[#ab9ba6]/30 to-[#ba6e6e]/30 flex items-center justify-center">
              <img 
                src="https://i.pinimg.com/736x/bb/5f/70/bb5f70f103a6b2d001da0dab93e4f8dd.jpg" 
                alt="Professional whisk" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3 md:p-4">
              <h3 className="font-semibold text-[#a63a50] text-sm md:text-base">Whisk</h3>
              <p className="text-[#a1674a] text-xs md:text-sm">Stainless steel</p>
              <button className="mt-2 text-[#ba6e6e] text-xs font-medium hover:text-[#a63a50] transition duration-300">
                Shop Now →
              </button>
            </div>
          </div>
          
          {/* Measuring Cups */}
          <div className="bg-[#f0e7d8] rounded-lg shadow-md overflow-hidden border border-[#ab9ba6]/20">
            <div className="h-32 md:h-48 bg-gradient-to-br from-[#ab9ba6]/30 to-[#ba6e6e]/30 flex items-center justify-center">
              <img 
                src="https://i.pinimg.com/736x/62/33/4c/62334c4030901aedd393e36f06bb9a6e.jpg" 
                alt="Measuring cups set" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3 md:p-4">
              <h3 className="font-semibold text-[#a63a50] text-sm md:text-base">Wilton Baking Cups</h3>
              <p className="text-[#a1674a] text-xs md:text-sm">Precision tools</p>
              <button className="mt-2 text-[#ba6e6e] text-xs font-medium hover:text-[#a63a50] transition duration-300">
                Shop Now →
              </button>
            </div>
          </div>
          
          {/* Mittens */}
          <div className="bg-[#f0e7d8] rounded-lg shadow-md overflow-hidden border border-[#ab9ba6]/20">
            <div className="h-32 md:h-48 bg-gradient-to-br from-[#ab9ba6]/30 to-[#ba6e6e]/30 flex items-center justify-center">
              <img 
                src="https://i.pinimg.com/1200x/29/31/3f/29313fa9238a8fbb777035a7548e73fa.jpg" 
                alt="Baking mittens" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3 md:p-4">
              <h3 className="font-semibold text-[#a63a50] text-sm md:text-base">Mittens</h3>
              <p className="text-[#a1674a] text-xs md:text-sm">Heat protection</p>
              <button className="mt-2 text-[#ba6e6e] text-xs font-medium hover:text-[#a63a50] transition duration-300">
                Shop Now →
              </button>
            </div>
          </div>
          
          {/* Dough Cutter */}
          <div className="bg-[#f0e7d8] rounded-lg shadow-md overflow-hidden border border-[#ab9ba6]/20">
            <div className="h-32 md:h-48 bg-gradient-to-br from-[#ab9ba6]/30 to-[#ba6e6e]/30 flex items-center justify-center">
              <img 
                src="https://i.pinimg.com/1200x/56/0a/f3/560af382ce66b81e1efea6dba1514c01.jpg" 
                alt="Dough cutter" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3 md:p-4">
              <h3 className="font-semibold text-[#a63a50] text-sm md:text-base">Dough Cutter</h3>
              <p className="text-[#a1674a] text-xs md:text-sm">Professional grade</p>
              <button className="mt-2 text-[#ba6e6e] text-xs font-medium hover:text-[#a63a50] transition duration-300">
                Shop Now →
              </button>
            </div>
          </div>
          
          {/* Pizza Cutter */}
          <div className="bg-[#f0e7d8] rounded-lg shadow-md overflow-hidden border border-[#ab9ba6]/20">
            <div className="h-32 md:h-48 bg-gradient-to-br from-[#ab9ba6]/30 to-[#ba6e6e]/30 flex items-center justify-center">
              <img 
                src="https://i.pinimg.com/736x/21/6a/13/216a13177ec59d4998165dcfe499fb2a.jpg" 
                alt="Pizza cutter" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3 md:p-4">
              <h3 className="font-semibold text-[#a63a50] text-sm md:text-base">Pizza Cutter</h3>
              <p className="text-[#a1674a] text-xs md:text-sm">Sharp blade</p>
              <button className="mt-2 text-[#ba6e6e] text-xs font-medium hover:text-[#a63a50] transition duration-300">
                Shop Now →
              </button>
            </div>
          </div>
          
          {/* KitchenAid Hand Mixer */}
          <div className="bg-[#f0e7d8] rounded-lg shadow-md overflow-hidden border border-[#ab9ba6]/20">
            <div className="h-32 md:h-48 bg-gradient-to-br from-[#ab9ba6]/30 to-[#ba6e6e]/30 flex items-center justify-center">
              <img 
                src="https://i.pinimg.com/1200x/0e/05/d0/0e05d0742e2c9351ea69bdd5d5950e7d.jpg" 
                alt="KitchenAid hand mixer" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3 md:p-4">
              <h3 className="font-semibold text-[#a63a50] text-sm md:text-base">KitchenAid Hand Mixer</h3>
              <p className="text-[#a1674a] text-xs md:text-sm">Professional power</p>
              <button className="mt-2 text-[#ba6e6e] text-xs font-medium hover:text-[#a63a50] transition duration-300">
                Shop Now →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BakingSupplies;