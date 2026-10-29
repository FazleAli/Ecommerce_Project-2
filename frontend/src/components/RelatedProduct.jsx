import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'

const RelatedProduct = ({category}) => {
    const {products,currency} = useContext(ShopContext)
    const [related,setRelated] = useState([])

    useEffect(()=>{
        if (products.length > 0) {
            let productCopy = products.slice()

            productCopy = productCopy.filter((item)=>category === item.category)
            setRelated(productCopy.slice(0, 5))
        }
    },[products])
  return (
    <div className='my-24'>
      <div className='text-center text-3xl py-2'>
      </div>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
            related.map((item,index)=>(
            <div onClick={()=>navigate(`/product/${item.id}`)} className='cursor-pointer' key={index}>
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

export default RelatedProduct
