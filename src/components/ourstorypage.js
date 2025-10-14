import React from 'react';
import OurStory from './ourstory.js';
import StoryDetails from './storydetails.js';
import OurValues from './ourvalues.js';
import Testimonials from './testimonials.js';

const OurStoryPage = () => {
  return (
    <div>
      <OurStory />
      <StoryDetails />
      <OurValues />
      <Testimonials />
    </div>
  );
};

export default OurStoryPage;