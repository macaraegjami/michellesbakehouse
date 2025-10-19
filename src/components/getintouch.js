import React, { useState } from 'react';
import emailjs from 'emailjs-com';

const GetInTouch = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        'service_qpyp4p6', // Replace with your EmailJS service ID
        'template_gd8sslp', // Replace with your EmailJS template ID
        formData,
        'wF4CWtzfyErgdf-M1' // Replace with your EmailJS user ID
      )
      .then(
        (response) => {
          console.log('SUCCESS!', response.status, response.text);
          setSuccessMessage('Thank you for messaging us! We will get back to you soon.');
          setFormData({ name: '', email: '', subject: '', message: '' }); // Reset form
        },
        (err) => {
          console.error('FAILED...', err);
        }
      );
  };

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#a63a50] mb-4">Get In Touch</h1>
        </div>

        <div className="rounded-lg shadow-lg p-8 border border-[#ab9ba6]/20">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#a1674a] mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-[#ab9ba6]/30 rounded-lg focus:ring-2 focus:ring-[#a63a50] focus:border-transparent outline-none transition duration-300"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#a1674a] mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-[#ab9ba6]/30 rounded-lg focus:ring-2 focus:ring-[#a63a50] focus:border-transparent outline-none transition duration-300"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-[#a1674a] mb-2">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-[#ab9ba6]/30 rounded-lg focus:ring-2 focus:ring-[#a63a50] focus:border-transparent outline-none transition duration-300"
                placeholder="What's this about?"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-[#a1674a] mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-[#ab9ba6]/30 rounded-lg focus:ring-2 focus:ring-[#a63a50] focus:border-transparent outline-none resize-none transition duration-300"
                placeholder="Tell us about your dream cake or baking project..."
              ></textarea>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="bg-[#a63a50] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#ba6e6e] transition duration-300 w-full sm:w-auto"
              >
                Send Message
              </button>
            </div>
          </form>

          {successMessage && (
            <div className="mt-4 text-center text-green-600 font-medium">
              {successMessage}
            </div>
          )}

          <div className="mt-8 pt-8 border-t border-[#ab9ba6]/30 text-center">
            <p className="text-[#a1674a] mb-4">
              Whether you're looking for a custom cake, quality baking supplies, or just a little inspiration from our tutorials, we're here for you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;