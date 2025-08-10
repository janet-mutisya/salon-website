import react from 'react';

export default function ExecutiveSummary() {
    return(
         <div className='flex flex-col items-center px-4 py-8 sm:px-6 md:px-10 max-w-4xl mx-auto'>
      <h1 className='text-3xl font-bold mb-4 text-red-600'>Executive Summary</h1>
      <p className='text-gray-700 leading-relaxed bg-white p-6 rounded-lg shadow'>
        This proposal outlines our plan to design and implement a modern, responsive website for Faith Salon. 
        Our mission is to build a digital presence that reflects the professionalism, style, and hospitality 
        your salon offers. This site will include essential features like service listings, appointment scheduling, 
        contact info, and gallery highlights — all optimized for mobile and desktop.
      </p>
    </div>
    )
}