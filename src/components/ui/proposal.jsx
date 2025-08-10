import React from 'react'
import {
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  BuildingStorefrontIcon,
  PencilIcon
} from '@heroicons/react/24/outline'

export default function Proposal() {
  return (
    <div className='flex justify-center mt-10 px-4 sm:px-6 md:px-10'>
      <div className='w-full max-w-6xl p-6 sm:p-8 bg-gradient-to-r from-pink-500 to-red-500 rounded-xl shadow-lg'>

        
        <div className='flex flex-col md:flex-row gap-6'>

          {/* Prepared By */}
          <div className='flex-1 bg-white p-6 rounded-lg shadow-md border border-gray-200'>
            <h2 className='text-2xl font-bold mb-4 text-gray-700'>Prepared By</h2>

            <div className='flex items-center text-gray-600 mb-2'>
              <UserIcon className='w-5 h-5 mr-2 text-purple-500' />
              <span className='font-semibold'>Janety K. Mutisya</span>
            </div>

            <div className='flex items-center text-gray-600 mb-2'>
              <EnvelopeIcon className='w-5 h-5 mr-2 text-purple-500' />
              <span className='font-semibold'>janetymutisya@gmail.com</span>
            </div>

            <div className='flex items-center text-gray-600'>
              <PhoneIcon className='w-5 h-5 mr-2 text-purple-500' />
              <span className='font-semibold'>0793995864</span>
            </div>
          </div>

          {/* Prepared For */}
          <div className='flex-1 bg-white p-6 rounded-lg shadow-md border border-gray-200'>
            <h2 className='text-2xl font-bold mb-4 text-gray-700'>Prepared For</h2>

            <div className='flex items-center text-gray-600 mb-2'>
              <UserIcon className='w-5 h-5 mr-2 text-pink-500' />
              <span className='font-semibol'>Beauty Hub Salon</span>
            </div>

            <div className='flex items-center text-gray-600'>
              <BuildingStorefrontIcon className='w-5 h-5 mr-2 text-pink-500' />
              <span className='font-semibold'>Beauty Hub Salon</span>
            </div>
          </div>

        </div>

        {/* Signature Section */}
        <div className='mt-10 bg-white p-6 rounded-lg shadow-md border border-gray-200'>
          <h2 className='text-xl font-semibold text-gray-700 mb-4'>Signature</h2>

          <div className='flex items-center gap-4'>
            <PencilIcon className='w-6 h-6 text-gray-500' />
            <div className='border-b-2 border-gray-400 w-full max-w-xs'></div>
          </div>

          <p className='mt-2 text-gray-600 font-medium'>Janety K. Mutisya</p>
          <p className='text-gray-500 text-sm italic'>Project Preparer / Consultant</p>
        </div>

      </div>
    </div>
  )
}
