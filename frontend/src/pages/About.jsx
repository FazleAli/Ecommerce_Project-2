import React from 'react'
import { assets } from '../assets/assets'
import NewslatterBox from '../components/NewslatterBox'


function About() {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t border-gray-200'>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque laboriosam adipisci eligendi. Unde soluta ea earum deleniti, itaque sunt illo tempore corporis iure. Dolores ad voluptatibus culpa rerum quisquam modi? Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iusto, unde.</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. A officia ipsum at, repellat temporibus libero distinctio deserunt laudantium repudiandae illo sint quasi accusamus neque, modi earum blanditiis tempora quia quisquam. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Asperiores, sequi.</p>
        <b className='text-gray-800'>Our Mission</b>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt fugit aliquam, tenetur sed numquam commodi accusantium mollitia odit sequi repellendus. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Unde, quasi.</p>
        </div>
      </div>
      <div className='text-xl py-4'>
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurence:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit blanditiis laboriosam libero amet qui cum saepe aperiam doloribus provident error!</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit blanditiis laboriosam libero amet qui cum saepe aperiam doloribus provident error!</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit blanditiis laboriosam libero amet qui cum saepe aperiam doloribus provident error!</p>
        </div>
      </div>
    
      <NewslatterBox/>
    </div>
  )
}

export default About
