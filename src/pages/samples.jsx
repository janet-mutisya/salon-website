import React from 'react';

const samples = [
  {
    title: 'Wig Installation',
    image: '/src/assets/wiginstallation.jpeg',
  },
  {
    title: 'Nail Art Sample',
    image: '/src/assets/pedicure.jpeg',
  },
  {
    title: 'massage',
    image: '/src/assets/massage.jpeg',
  },
  {
    title: 'facials',
    image: '/src/assets/facials.jpeg'
  },
  {
    title: 'Braiding',
    image: '/src/assets/braiding.jpeg'
  },
  {
    title: 'Makeup',
    image: '/src/assets/bridesmaids makeup.jpeg'
  }
];

export default function Samples() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-indigo-700 text-center mb-8">Sample Work</h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-8">
          See examples of our recent transformations and beauty services.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {samples.map((sample, index) => (
            <div key={index} className="rounded-xl shadow hover:shadow-lg transition overflow-hidden">
              <img src={sample.image} alt={sample.title} className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="text-lg text-coral font-semibold">{sample.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
