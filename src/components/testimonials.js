import React from 'react';

const Testimonials = () => {
  return (
    <section className="py-16 px-4 bg-pink-100">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-pink-600 mb-4">What Our Customers Say</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Hearing wonderful feedback from customers and students is what motivates us daily to create exceptional experiences
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Testimonial 1 */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="flex items-center mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                ))}
              </div>
            </div>
            <p className="text-gray-700 mb-6 italic">
              "The cake was the centerpiece of our wedding! Michelle's attention to detail and artistic vision exceeded all our expectations. Every guest was amazed by both the beauty and taste."
            </p>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center">
                <span className="text-pink-600 font-bold">S</span>
              </div>
              <div className="ml-4">
                <h4 className="font-semibold text-gray-800">Sarah M.</h4>
                <p className="text-gray-500 text-sm">Bride</p>
              </div>
            </div>
          </div>
          
          {/* Testimonial 2 */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="flex items-center mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                ))}
              </div>
            </div>
            <p className="text-gray-700 mb-6 italic">
              "Loved their tutorials! I baked my first layered cake following Michelle's step-by-step videos. The quality supplies from their store made all the difference. Highly recommended!"
            </p>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center">
                <span className="text-pink-600 font-bold">J</span>
              </div>
              <div className="ml-4">
                <h4 className="font-semibold text-gray-800">James R.</h4>
                <p className="text-gray-500 text-sm">Home Baker</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-pink-500 text-white px-8 py-3 rounded-lg hover:bg-pink-600 transition duration-300 font-semibold">
            Check Our Reviews →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;