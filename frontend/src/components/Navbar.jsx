import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'



const Navbar = () => {
  const [visible, setVisible] = useState(false)
  const {getCartCount,token,setToken} = useContext(ShopContext)
  const navigate = useNavigate()

  const logout = ()=>{
    navigate("/login")
    localStorage.removeItem("token")
    setToken("")
  }

  return (
    <div className='flex justify-between items-center py-3'>
      <Link to="/" className='flex items-center gap-3'>
      <img className='w-12' src={assets.logo} alt="" />
      <p className='text-2xl font-bold'>SHOPPER</p>
      </Link>

      <ul className='hidden sm:flex gap-10 text-sm font-medium text-gray-700'>
        <NavLink className="flex flex-col items-center gap-1" to="/">
        <p>HOME</p>
        <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
        <NavLink className="flex flex-col items-center gap-1" to="/collection">
        <p>COLLECTION</p>
        <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
        <NavLink className="flex flex-col items-center gap-1" to="/about">
        <p>ABOUT</p>
        <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
        <NavLink className="flex flex-col items-center gap-1" to="/contact">
        <p>CONTACT</p>
        <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
      </ul>

      <div className='flex items-center gap-5 '>
        <div className='group relative'>
          <img onClick={()=> (token ? null : navigate("/login"))} className='w-6 cursor-pointer' src={assets.profile_icon} alt="" />
          {token && <div className='absolute group-hover:block hidden dropdowm-menu pt-2 right-0'>
            <div className='bg-slate-200 text-gray-700 w-30 py-2 px-2 text-medium text-sm flex flex-col gap-1'>
              <p className='hover:text-black cursor-pointer'>My Profile</p>
              <p onClick={()=> navigate("/orders")} className='hover:text-black cursor-pointer'>Orders</p>
              <p onClick={logout} className='hover:text-black cursor-pointer'>Logout</p>
            </div>
          </div>}
        </div>
        
        <Link to="/cart" className='relative'>
        <img className='w-6 cursor-pointer' src={assets.cart_icon} alt="" />
        <p className="absolute right-[-5px] bottom-[10px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">{getCartCount()}</p>
        </Link>
        <img onClick={()=>setVisible(true)} className='sm:hidden w-6 cursor pointer' src={assets.menu_icon} alt="" />
      </div>


      {/* for small screen menu icon */}
      <div
        className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? "w-full " : "w-0"}`}
      >
        <div className="flex flex-col text-gray-600">
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-4 p-3 cursor-pointer"
          >
            <img className="h-4 rotate-180" src={assets.dropdown_icon} alt="" />
            <p className="">Back</p>
          </div>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/"
          >
            HOME
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/collection"
          >
            COLLECTION
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/about"
          >
            ABOUT
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/contact"
          >
            CONTACT
          </NavLink>
        </div>
      </div>
    </div>
  )
}

export default Navbar

