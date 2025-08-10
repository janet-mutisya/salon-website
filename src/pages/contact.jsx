import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // simple validation
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill out all fields.');
      return;
    }

    // Simulate sending message
    console.log('Message sent:', formData);
    setSubmitted(true);

    // Reset form
    setFormData({
      name: '',
      email: '',
      message: '',
    });

    // Reset message after a delay
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="py-12 bg-gray-100">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">Contact Us</h2>

        <p className="text-center text-gray-600 mb-8">
          Have questions or want to book an appointment? Reach out to us!
        </p>

        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow space-y-4">
          <div>
            <label For="name" className="block text-sm font-medium text-gray-700">
              Your Name
            </label>
            <input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              type="text"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-coral focus:border-coral"
              placeholder="Beaty Hub."
            />
          </div>

          <div>
            <label for="email" className="block text-sm font-medium text-gray-700">
              Your Email
            </label>
            <input
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-coral focus:border-coral"
              placeholder="Beatyhub@gmail.com"
            />
          </div>

          <div>
            <label for="message" className="block text-sm font-medium text-gray-700">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-coral focus:border-coral"
              placeholder="I’d like to book a wig installation for next weekend."
            />
          </div>

          <button
            type="submit"
            className="bg-coral hover:bg-pink-600 text-white font-semibold py-2 px-6 rounded-md shadow transition"
          >
            Send Message
          </button>

          {submitted && (
            <p className="text-green-600 font-medium mt-4">Thank you! Your message has been sent.</p>
          )}
        </form>
      </div>
    </section>
  );
}
