import React, { useState } from 'react';

import {
  //FaScissors,
  FaSpa,
  FaPaintBrush,
  FaHandSparkles,
  FaMagic,
  FaAirFreshener,
  FaHotTub,
} from 'react-icons/fa';

const serviceList = [
  {
    name: 'Hair Styling',
    //icon: <FaScissors />,
    description: 'Professional haircuts and styling for every hair type.',
    price: 'KES 800 - 2000',
  },

  {
    name: 'Wig Installation',
    icon: <FaPaintBrush />,
    description: 'Secure, stylish wig installs customized for you.',
    price: 'KES 1500 - 3000',
  },

  {
    name: 'Nail Installation',
    icon: <FaHandSparkles />,
    description: 'Acrylics, gel polish, and full nail makeovers.',
    price: 'KES 1000 - 2500',
  },

  {
    name: 'Facials & Skin Treatment',
    icon: <FaSpa />,
    description: 'Glowing skin treatments with natural ingredients.',
    price: 'KES 1200 - 3500',
  },

  {
    name: 'Makeup Services',
    icon: <FaMagic />,
    description: 'Flawless makeup for events, photoshoots, and more.',
    price: 'KES 1000 - 3000',
  },

  {
    name: 'Body Massage',
    icon: <FaHotTub />,
    description: 'Relaxing full body or targeted massage options.',
    price: 'KES 2000 - 5000',
  },
  {
    name: 'Fragrance & Aftercare',
    icon: <FaAirFreshener />,
    description: 'Salon-quality fragrance and maintenance kits.',
    price: 'KES 500 - 1500',
  },
  
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleDetails = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-12 px-4 sm:px-8">
      <h2 className="text-3xl font-bold text-center text-indigo-700 mb-10">
        Our Services
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 max-w-6xl mx-auto">
        {serviceList.map((service, index) => (
          <div
            key={index}
            className="bg-indigo-50 p-6 rounded-xl shadow hover:shadow-xl transition-all duration-200"
          >
            <div className="text-4xl text-coral mb-4 flex justify-center">{service.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800 text-center mb-2">
              {service.name}
            </h3>

            {activeIndex === index && (
              <div className="text-gray-700 text-sm mt-2 text-center">
                <p className="mb-1">{service.description}</p>
                <p className="font-semibold text-indigo-600">{service.price}</p>
              </div>
            )}

            <div className="flex justify-center mt-4">
              <button
                onClick={() => toggleDetails(index)}
                className="text-sm text-white bg-pink-500  hover:bg-coral px-4 py-1.5 rounded-full transition"
              >
                {activeIndex === index ? 'Hide Details' : 'View More'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}