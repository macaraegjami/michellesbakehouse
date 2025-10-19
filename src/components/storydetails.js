import React from 'react';
import IconLogo from '../assets/icon logo.png';

const StoryDetails = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Logo/Brand Section */}
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start mb-6">
              <img 
                src={IconLogo} 
                alt="Michelle's Bakehouse Icon" 
                className="w-50 h-40 mr-4"
              />
              {/* <div>
                <h2 className="text-3xl font-bold text-[#a63a50]">Michelle's</h2>
                <p className="text-lg text-[#a1674a]">bakehouse</p>
              </div> */}
            </div>
          </div>
          
          {/* Story Content */}
          <div>
            <h3 className="text-2xl font-bold text-[#a63a50] mb-4">How it all began</h3>
            <p className="text-[#a1674a] mb-6 leading-relaxed">
              What started simply as a dream for Michelle became a reality when she discovered her passion for baking. With years of experience in the culinary arts and a deep love for creating something sweet, Today, we make creative beautiful cakes while sharing our knowledge with others through our baking supplies and tutorial content. We believe in the joy of making something beautiful with your own hands.
            </p>
            <button className="bg-[#a63a50] text-white px-6 py-3 rounded-lg hover:bg-[#ba6e6e] transition duration-300 font-semibold">
              More about our story →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoryDetails;