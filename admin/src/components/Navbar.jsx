import React from 'react'
import { assets } from '../assets/assets'

const Navbar = ({setToken}) => {
  return (
    <div className='border-b border-b-gray-200 py-4'>
      <div className='flex justify-between px-14 '>
        <img className='w-50' src={assets.logo} alt="" />
        <button onClick={()=>setToken("")} className='font-medium border px-10 rounded-full cursor-pointer'>Logout</button>
      </div>
    </div>
  )
}

export default Navbar
