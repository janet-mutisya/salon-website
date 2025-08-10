import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-lightgray text-center p-6">
      <h1 className="text-4xl font-bold text-indigo-700 mb-4">Welcome to Beaty Hub Salon</h1>
      <p className="text-lg text-gray-600 max-w-xl mb-6">
        At Beaty Hub, we bring out the beauty in you. Book appointments, explore services, and get to know our talented team.
      </p>
      <Link to="/contact">
        <button className="px-6 py-2 rounded-full bg-orange-400 text-white font-semibold shadow hover:bg-coral transition">
          Get in Touch
        </button>
      </Link>
    </div>
  );
}

