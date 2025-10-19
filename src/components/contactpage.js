import React from 'react';
import GetInTouch from './getintouch.js';
import SweetTogether from './sweettogether.js';

const ContactPage = () => {
  return (
    <div className="bg-[#fef6f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <GetInTouch />
        <div className="my-16 border-t border-[#ab9ba6]/30"></div>
        <SweetTogether />
      </div>
    </div>
  );
};

export default ContactPage;