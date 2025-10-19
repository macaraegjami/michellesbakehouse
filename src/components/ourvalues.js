import React from 'react';

const OurValues = () => {
  return (
    <section className="py-16 px-4 bg-pink-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-[#a63a50] mb-8 md:mb-12">Our Values</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
          
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-orange-200 to-orange-300 flex items-center justify-center">
              <img 
                src="https://i.pinimg.com/736x/5f/ab/8a/5fab8a251f4fbc2c26c2c9f220c74036.jpg" 
                alt="Creative cake design" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Creativity</h3>
              <p className="text-gray-600">
                Every cake is a canvas for our artistic expression. We believe in pushing boundaries and creating unique designs that tell your story and reflect your personality in every detail.
              </p>
            </div>
          </div>
          
          
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-amber-200 to-amber-300 flex items-center justify-center">
              <img 
                src="https://i.pinimg.com/736x/6b/75/c8/6b75c8f92cb1356e6d2ab7a0030138dc.jpg" 
                alt="Quality ingredients" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Quality</h3>
              <p className="text-gray-600">
                We use only the finest ingredients and maintain the highest standards in every aspect of our work. From sourcing premium materials to our meticulous attention to detail.
              </p>
            </div>
          </div>
          
          {/* Supplies */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-green-200 to-green-300 flex items-center justify-center">
              <img 
                src="https://i.pinimg.com/736x/01/2a/63/012a63bb99b80274f45cd30b9b673a68.jpg" 
                alt="Baking supplies" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Supplies</h3>
              <p className="text-gray-600">
                We provide premium baking tools, molds, and ingredients to help fellow bakers create their own masterpieces. Quality supplies are the foundation of great baking.
              </p>
            </div>
          </div>
          
          {/* Learning */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-purple-200 to-purple-300 flex items-center justify-center">
              <img 
                src="https://i.pinimg.com/736x/94/fa/8c/94fa8c9830f7848372b3d5fb97e65020.jpg" 
                alt="Learning and teaching" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Learning</h3>
              <p className="text-gray-600">
                Knowledge grows when shared. Through our video tutorials and workshops, we're committed to teaching others the art and science of baking, fostering a community of passionate bakers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurValues;