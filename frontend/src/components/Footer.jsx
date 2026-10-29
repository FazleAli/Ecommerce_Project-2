import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div>
            <Link to="/" className='flex items-center gap-3'>
             <img className='w-12' src={assets.logo} alt="" />
             <p className='text-2xl font-bold'>SHOPPER</p>
            </Link>
            <p className='w-full md:w-2/3 text-gray-600 py-2'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore optio delectus perspiciatis illo aliquam? Hic expedita, perferendis, suscipit nam necessitatibus tempora consequuntur quia ullam laborum, culpa iusto illo! Corrupti, rem?
            </p>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>Home</li>
                <li>About us</li>
                <li> Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+91 9572149809</li>
                <li>fazleali1458@gmail.com</li>
            </ul>
        </div>
      </div>
      <div className=''>
        <hr />
        <p className='py-5 text-sm text-center'>Copyright 2026@ forever.com - All Right Reserved</p>
      </div>
    </div>
  )
}

export default Footer
