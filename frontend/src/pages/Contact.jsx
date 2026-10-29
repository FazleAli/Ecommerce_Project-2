import React from 'react'
import { assets } from '../assets/assets'
import NewslatterBox from '../components/NewslatterBox'

function Contact() {
  return (
    <div>
      <div className='text-center text-2xl pt-10 border-t border-gray-200'>
      </div>
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-500'>93029 Fazle Ali <br /> Suite 350, Gopalganj, Bihar</p>
          <p className='text-gray-500'>Tel: (+91) 9572149809 <br /> Email: fazleali1458@gmail.com</p>
          <p className='font-semibold text-xl text-gray-600'>Career at Forever</p>
          <p className='text-gray-500'>Learn more about our teams and job opening.</p>
          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white translate-all duration-500'>Explore Jobs</button>
        </div>
      </div>
      <NewslatterBox/>
    </div>
  )
}

export default Contact
