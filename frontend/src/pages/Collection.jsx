import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Collection = () => {
  const {products,currency} = useContext(ShopContext)
  const [showFilter, setShowFilter] = useState(false)
  const [filterProducts, setFilterProducts] = useState([])
  const [category, setCategory] = useState([])
  const [sortType, setSortType] = useState("relevent")

  const navigate = useNavigate()

  const toggleCategory = (e)=>{
    if (category.includes(e.target.value)) {
      setCategory((prev)=> prev.filter((item)=> item !== e.target.value))
    }else{
      setCategory((prev)=> [...prev, e.target.value])
    }
  }


  const applyFilter = ()=>{
    let productCopy = products.slice()

    if(category.length > 0) {
      productCopy = productCopy.filter((item)=> category.includes(item.category))
    }
    setFilterProducts(productCopy)
  }

  const sortProduct = ()=>{
    let fp = filterProducts.slice()

    switch(sortType){
      case "low-high":
        setFilterProducts(fp.sort((a,b)=> a.new_price - b.new_price))
        break

        case "high-low":
        setFilterProducts(fp.sort((a, b) => b.new_price - a.new_price));
        break;

      default:
        applyFilter();
        break;
    }
  }

  useEffect(()=>{
    applyFilter()
  },[products,category])

  useEffect(()=>{
    sortProduct()
  },[sortType])



  return (
    <div className='border-t border-gray-200 '>
      <div className='flex flex-col sm:flex-row gap-10 pt-10'>
      <div className='min-w-60'>
        <p onClick={()=>setShowFilter(!showFilter)} className='flex gap-2 items-center text-gray-700'>FILTERS <img className={`h-2 cursor-pointer ${showFilter ? "rotate-180" : ""} sm:hidden`} src={assets.dropdown_icon} alt="" /></p>

        <div className={`flex flex-col border py-4 px-5 border-gray-500 mt-5 gap-2 ${showFilter ? "" : "hidden"} sm:block`}>
          <p className='font-medium text-gray-700'>CATEGORIES</p>
          <div className='flex flex-col gap-1 text-sm text-gray-700'>
            <p className='flex gap-1 items-center '><input type="checkbox" value={"men"} onChange={toggleCategory} />men</p>
            <p className='flex gap-1 items-center '><input type="checkbox" value={"women"} onChange={toggleCategory} />women</p>
            <p className='flex gap-1 items-center '><input type="checkbox" value={"kid"} onChange={toggleCategory} />kid</p>
          </div>
        </div>
        <div className={`flex  border border-gray-500 mt-3 py-4 px-5 gap-1 ${showFilter ? "" : "hidden"} sm:block`}>
         <div className='flex flex-row gap-1'>
           <p className='font-medium text-gray-700'>SORT BY:</p>
          <div>
            <select onChange={(e)=>setSortType(e.target.value)} name="" id="">
              <option value="relevent">Relevent</option>
              <option value="low-high">Low-High</option>
              <option value="high-low">High-Low</option>
            </select>
          </div>
         </div>
        </div>
      </div>
      <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-4 gap-y-6'>
        {
        filterProducts.map((item,index)=>(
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
    </div>
  )
}

export default Collection
