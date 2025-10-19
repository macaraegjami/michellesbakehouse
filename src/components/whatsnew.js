import React from 'react';
import Cake3 from '../assets/cake3.jpg';

const WhatsNew = () => {
  return (
    <section className="py-16 px-4 bg-[#f0e7d8]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[#a63a50] mb-4">What's New</h2>
          <p className="text-[#a1674a] max-w-2xl mx-auto">
            Fresh from our kitchen - discover our latest cake creations that are making celebrations extra special
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Chocolate Fudge Cake */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-[#ab9ba6]/20">
            <div className="h-48 bg-[#ab9ba6]/20 flex items-center justify-center overflow-hidden">
              <img src={Cake3} alt="Chocolate Fudge Cake" className="w-full h-full object-cover"/>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-[#a63a50] mb-2">Chocolate Fudge Cake</h3>
              <p className="text-[#a1674a] mb-4">Rich chocolate layers with decadent fudge frosting</p>
              <div className="flex justify-between items-center">
                <span className="text-[#ba6e6e] font-semibold">From $45</span>
                <button className="bg-[#a63a50] text-white px-4 py-2 rounded hover:bg-[#ba6e6e] transition duration-300">
                  Order Now
                </button>
              </div>
            </div>
          </div>
          
          {/* Graham Brownie Cake */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-[#ab9ba6]/20">
            <div className="h-48 bg-[#ab9ba6]/20 flex items-center justify-center overflow-hidden">
              <img src="https://i.pinimg.com/1200x/d2/1e/28/d21e2838568a21d2a0c24bd3cdfa3e44.jpg" alt="Graham Brownie Cake" className="w-full h-full object-cover"/>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-[#a63a50] mb-2">Graham Brownie Cake</h3>
              <p className="text-[#a1674a] mb-4">Crunchy graham crackers meet rich brownie goodness</p>
              <div className="flex justify-between items-center">
                <span className="text-[#ba6e6e] font-semibold">From $38</span>
                <button className="bg-[#a63a50] text-white px-4 py-2 rounded hover:bg-[#ba6e6e] transition duration-300">
                  Order Now
                </button>
              </div>
            </div>
          </div>
          
          {/* Almond Cake */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-[#ab9ba6]/20">
            <div className="h-48 bg-[#ab9ba6]/20 flex items-center justify-center overflow-hidden">
              <img src="https://i.pinimg.com/1200x/79/62/a4/7962a4ffed5bb05f8f0c78b259b71e1a.jpg" alt="Almond Cake" className="w-full h-full object-cover"/>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-[#a63a50] mb-2">Almond Cake</h3>
              <p className="text-[#a1674a] mb-4">Delicate almond flavor with smooth buttercream</p>
              <div className="flex justify-between items-center">
                <span className="text-[#ba6e6e] font-semibold">From $42</span>
                <button className="bg-[#a63a50] text-white px-4 py-2 rounded hover:bg-[#ba6e6e] transition duration-300">
                  Order Now
                </button>
              </div>
            </div>
          </div>
          
          {/* Strawberry Roll Cake */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-[#ab9ba6]/20">
            <div className="h-48 bg-[#ab9ba6]/20 flex items-center justify-center overflow-hidden">
              <img src="https://i.pinimg.com/736x/19/d2/20/19d2209e78d99ffa3bfecc1656cef7f0.jpg" alt="Strawberry Roll Cake" className="w-full h-full object-cover"/>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-[#a63a50] mb-2">Strawberry Roll Cake</h3>
              <p className="text-[#a1674a] mb-4">Light sponge rolled with fresh strawberries and cream</p>
              <div className="flex justify-between items-center">
                <span className="text-[#ba6e6e] font-semibold">From $35</span>
                <button className="bg-[#a63a50] text-white px-4 py-2 rounded hover:bg-[#ba6e6e] transition duration-300">
                  Order Now
                </button>
              </div>
            </div>
          </div>
          
          {/* Custom Barbie Cake */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-[#ab9ba6]/20">
            <div className="h-48 bg-[#ab9ba6]/20 flex items-center justify-center overflow-hidden">
              <img src="https://i.pinimg.com/736x/fa/18/e7/fa18e74a47e68953efd3f031ad17101b.jpg" alt="Custom Barbie Cake" className="w-full h-full object-cover"/>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-[#a63a50] mb-2">Custom Barbie Cake</h3>
              <p className="text-[#a1674a] mb-4">Princess-themed cake perfect for little dreamers</p>
              <div className="flex justify-between items-center">
                <span className="text-[#ba6e6e] font-semibold">From $65</span>
                <button className="bg-[#a63a50] text-white px-4 py-2 rounded hover:bg-[#ba6e6e] transition duration-300">
                  Order Now
                </button>
              </div>
            </div>
          </div>
          
          {/* 3-Tier Wedding Cake */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-[#ab9ba6]/20">
            <div className="h-48 bg-[#ab9ba6]/20 flex items-center justify-center overflow-hidden">
              <img src="https://i.pinimg.com/736x/45/27/77/452777ec979803aec523e38690e3f77b.jpg" alt="3-Tier Wedding Cake" className="w-full h-full object-cover"/>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-[#a63a50] mb-2">3-Tier Wedding Cake</h3>
              <p className="text-[#a1674a] mb-4">Elegant multi-tier design for your special day</p>
              <div className="flex justify-between items-center">
                <span className="text-[#ba6e6e] font-semibold">From $150</span>
                <button className="bg-[#a63a50] text-white px-4 py-2 rounded hover:bg-[#ba6e6e] transition duration-300">
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatsNew;