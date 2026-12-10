
import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (status) {
      setStatus('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus('');

    try {
      const response = await fetch('https://getform.io/f/byvpnxwa', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: new FormData(e.target),
      });

      if (!response.ok) {
        throw new Error('Form submission failed');
      }

      setFormData({
        name: '',
        email: '',
        message: '',
      });

      setStatus('success');
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      name="contact"
      className="w-full min-h-screen bg-[#0a192f] text-gray-300 flex justify-center items-center py-24 px-6"
    >
      <div className="max-w-[700px] w-full">

        {/* Heading */}
        <div className="pb-8">
          <p className="text-4xl sm:text-5xl font-bold inline-block border-b-4 border-pink-600 pb-2">
            Get In Touch
          </p>

          <h2 className="text-2xl font-bold text-[#ccd6f6] mt-7">
            Let's discuss your next opportunity or project.
          </h2>

          <p className="text-[#8892b0] py-5 leading-relaxed">
            I'm interested in React.js frontend development opportunities
            and freelance website projects. If you're looking for someone
            to contribute to your team or build a web experience, feel free
            to get in touch.
          </p>

          <a
            href="mailto:balasubiramanigurusamy@gmail.com"
            className="text-pink-400 hover:text-pink-300 transition-colors break-all"
          >
            balasubiramanigurusamy@gmail.com
          </a>
        </div>

        {/* Contact form */}
        <form
          className="flex flex-col gap-5"
          method="POST"
          onSubmit={handleSubmit}
        >
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-[#ccd6f6] mb-2"
            >
              Your Name
            </label>

            <input
              id="contact-name"
              className="w-full bg-[#ccd6f6] text-[#0a192f] p-3 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
              type="text"
              name="name"
              placeholder="Enter your name"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-[#ccd6f6] mb-2"
            >
              Email Address
            </label>

            <input
              id="contact-email"
              className="w-full bg-[#ccd6f6] text-[#0a192f] p-3 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
              type="email"
              name="email"
              placeholder="Enter your email address"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium text-[#ccd6f6] mb-2"
            >
              Message
            </label>

            <textarea
              id="contact-message"
              className="w-full bg-[#ccd6f6] text-[#0a192f] p-3 rounded resize-y focus:outline-none focus:ring-2 focus:ring-pink-500"
              name="message"
              rows="6"
              placeholder="Tell me about your opportunity or project..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto sm:self-start text-white border-2 border-pink-600 bg-pink-600 hover:bg-pink-700 hover:border-pink-700 disabled:opacity-60 disabled:cursor-not-allowed px-8 py-3 rounded font-semibold transition-colors"
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>

          {status === 'success' && (
            <p className="text-green-400 text-sm" role="status">
              Your message has been sent successfully. Thank you for reaching out!
            </p>
          )}

          {status === 'error' && (
            <p className="text-red-400 text-sm" role="alert">
              Unable to send your message. Please try again or contact me directly by email.
            </p>
          )}
        </form>

        <p className="text-xs text-[#8892b0] mt-6">
          Your message is submitted securely through the contact form service.
        </p>

      </div>
    </section>
  );
};

export default Contact;
