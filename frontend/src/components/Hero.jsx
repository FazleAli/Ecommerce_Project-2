import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
   <div className='border border-gray-400'>
     <div className='flex flex-col sm:flex-row justify-between px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <div className='w-full sm:w-1/2 flex flex-col justify-center  py-10 sm:py-10'>
        <div >
          <p className='font-medium sm:text-xl text-sm text-gray-700'>NEW ARRIVALS ONLY</p>
          <div className=' py-2'>
            <p className='sm:text-6xl md:text-7xl text-5xl text-gray-700 font-bold'>new <br /> collections <br /> for everyone</p>
           
          </div>
        <button className='bg-orange-500 py-3 px-7 hover:bg-orange-600 text-m font-medium cursor-pointer transition-all duration-300 rounded-full text-white my-5'>Latest Collection <img className=' inline w-5 mx-3' src={assets.arrow} alt="" /></button>
        </div>
      </div>
      <img className='w-full sm:w-1/3' src={assets.hero_image} alt="" />
    </div>
   </div>
  )
}

export default Hero
