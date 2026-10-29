import React from 'react'
import { assets } from '../assets/assets'

const ExclusiveBanner = () => {
  return (
    <div className='bg-gradient-to-b from-pink-200 via-pink-100 to-white mt-25'>
      <div className='flex flex-col sm:flex-row justify-between px-15 py-10'>
        <div className='flex flex-col justify-center md:px-10'>
            <div className='gap-4 flex items-start flex-col'>
              <p className='text-2xl sm:text-5xl font-bold text-gray-700'>Exclusive <br /> Offers For You</p>
              <p className='text-sm font-medium text-gray-700'>ONLY ON BESTSELLER PRODUCTS</p>
              <button className='bg-orange-500 py-2 px-5 hover:bg-orange-600 text-sm font-medium cursor-pointer transition-all duration-300 rounded-full text-white'>Latest Collection <img className=' inline w-5 mx-3' src={assets.arrow} alt="" /></button>
            </div>
        </div>
        <img className='w-50 sm:w-1/4' src={assets.exclusive_image} alt="" />
      </div>
    </div>
  )
}

export default ExclusiveBanner
