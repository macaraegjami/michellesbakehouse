import React from 'react';

const CallToAction = () => {
  return (
    <section className="py-16 px-4 bg-gradient-to-r from-amber-600 to-amber-700">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
          "Want a cake, supplies,<br />
          or to learn baking?<br />
          Let's get started!"
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-white text-amber-700 px-8 py-4 rounded-lg hover:bg-gray-100 transition duration-300 font-semibold text-lg w-full sm:w-auto">
            Contact Us
          </button>
          <button className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-amber-700 transition duration-300 font-semibold text-lg w-full sm:w-auto">
            Call us to Order: (555) 123-4567
          </button>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;