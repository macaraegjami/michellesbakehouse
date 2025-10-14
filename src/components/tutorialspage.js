import React from 'react';
import LearnWithUs from './learnwithus.js';
import FeaturedTutorials from './featuredtutorials.js';
import WhyLearnWithUs from './whylearnwithus.js';

const TutorialsPage = () => {
  return (
    <div>
      <LearnWithUs />
      <FeaturedTutorials />
      <WhyLearnWithUs />
    </div>
  );
};

export default TutorialsPage;