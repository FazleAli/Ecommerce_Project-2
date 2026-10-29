import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'

const LatestCollection = () => {
    const {products,currency} = useContext(ShopContext)
    const [women, setWomen] = useState([])

    const navigate = useNavigate()
    useEffect(()=>{
      const womenProd = products.filter((item) => item.category === "women")
      setWomen(womenProd.slice(0,10))
    },[products])
  return (
    <div className='flex flex-col items-center mt-25'>
      <div className=' flex flex-col items-center gap-3 text-3xl font-medium text-gray-700'>
        <p>POPULAR IN WOMEN</p>
        <hr className='w-1/2 h-0.5 bg-gray-700' />
      </div>

     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 mt-10">
       {
        women.map((item,index)=>(
          <div onClick={()=>navigate(`/product/${item._id}`)} className='cursor-pointer' key={index}>
            <img src={item.image[0]} alt="" />
            <p className='text-sm text-gray-700'>{item.name}</p>
            <div className='flex gap-3'>
              <p><span>{currency}</span>{item.new_price}</p>
              <p className='line-through text-gray-400'><span>{currency}</span>{item.old_price}</p>
            </div>
          </div>
        ))
      }
     </div>
    </div>
  )
}

export default LatestCollection
