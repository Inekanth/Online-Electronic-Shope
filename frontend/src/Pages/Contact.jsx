import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Message sent:', form);
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="flex flex-col space-y-10 min-h-screen bg-gray-100 px-4 py-16 items-center justify-center">
      <div className="bg-white shadow-md rounded-2xl p-8 max-w-xl w-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Contact Us</h2>

        {submitted ? (
          <p className="text-green-600 text-center text-lg">Thank you! Your message has been sent.</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="5"
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
      
    <div className='flex flex-row space-x-4'>
      <div className=" flex flex-row bg-white w-full max-w-3xl rounded-xl shadow-md p-6 space-y-6">
        {/* Contact Number */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">📞 Our Phone</h2>
          <p className="text-gray-600 text-lg">+94 77 123 4567</p>
        </div>

        {/* Location */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">📍 Our Location</h2>
          <p className="text-gray-600 text-lg">
            No. 123, Main Street, Colombo, Sri Lanka
          </p>
        </div>

        {/* Optional: Google Maps Embed */}
        <div>
          <iframe
            title="map"
            className="w-full h-64 rounded-lg shadow"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.09823696943!2d79.7861641!3d6.9270786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae259452a9a1a65%3A0x2d4e748d0a6d5c15!2sColombo!5e0!3m2!1sen!2slk!4v1652345678901!5m2!1sen!2slk"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Contact;
