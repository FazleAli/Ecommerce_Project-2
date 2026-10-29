import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import RelatedProduct from '../components/RelatedProduct'

const Product = () => {
  const {productId} = useParams()
  const {products,currency,addToCart} = useContext(ShopContext)
  const [productData,setProductData] = useState(false)
  const [image,setImage] = useState("")
  const [size,setSize] = useState("")

  const fetchProduct = async () => {
  products.map((item) => {
    if (item._id.toString() === productId) {
      setProductData(item)
      setImage(item.image[0])

      return null
    }
  })
}

  useEffect(()=>{
    fetchProduct()
  },[productId,products])
  
  return productData ? (
    <div className="border-t-2 border-gray-200 pt-10 transition-opacity ease-in duration-500 opacity-100">
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[10.7%] w-full">
            {
              productData.image.map((item,index)=>(
                <img onClick={()=>setImage(item)} className="w-[20%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer" src={item} key={index} alt="" />
              ))
            }
          </div>
          <div>
            <img src={image} alt="" />
          </div>
        </div>
                <div className="flex-1">
          <h1 className="font-medium text-2xl mt-2">{productData.name}</h1>
          <div className="flex items-center gap-1 mt-2">
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
            <p className="pl-2">(122)</p>
          </div>
           <div className='flex gap-3'>
              <p><span>{currency}</span>{productData.new_price}</p>
              <p className='line-through text-gray-400'><span>{currency}</span>{productData.old_price}</p>
            </div>
          <p className="mt-5 text-gray-500 md:w-4/5">
            {productData.description}
          </p>
          <div className="flex flex-col gap-4 my-8">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productData.sizes.map((item, index) => (
                <button onClick={()=>setSize(item)} className={`border py-2 px-3 bg-gray-100 ${item === size ? 'border-orange-500' : ''}`} key={index}>
                  {item}
                </button>
              ))}
            </div>
          </div>
          <button onClick={()=>addToCart(productData._id, size)} className="bg-black text-white px-8 py-3 text-sm active:bg-gray-700">ADD TO CART</button>
          <hr className="mt-8 sm:w-4/5" />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Original product.</p>
            <p>Cash on delivery is available on this product.</p>
            <p>Easy return and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>

        {/*------------Description & Feview Section-----------------*/}
      <div className="mt-20">
        <div className="flex">
          <b className="border px-5 py-3 text-sm">Description</b>
          <p className="border px-5 py-3 text-sm">Review (122)</p>
        </div>
        <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500">
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Illo enim voluptates sapiente repellendus numquam? Possimus autem enim perspiciatis amet molestiae.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate, nisi? Facilis quia officia perferendis sint.</p>
        </div>
      </div>
      <RelatedProduct category={productData.category} />
    </div>
  ) : (<div className='opacity-0'></div>)
}

export default Product
