import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { toast } from 'react-toastify'
import axios from 'axios'
import { backendUrl } from '../App'

const Add = ({token}) => {
    const [image1,setimage1] = useState(false)
    const [image2,setimage2] = useState(false)
    const [image3,setimage3] = useState(false)
    const [image4,setimage4] = useState(false)

    const [name, setName] = useState("")
    const [category,setCategory] = useState("men")
    const [new_price, setNew_price] = useState("")
    const [old_price, setOld_price] = useState("")
    const [bestseller,setBestseller] = useState(false)
    const [sizes, setSizes] = useState([])

    const onSubmitHandler = async(e)=>{
        e.preventDefault()

        try {
            const formData = new FormData()

            formData.append("name",name)
            formData.append("category",category)
            formData.append("new_price",new_price)
            formData.append("old_price",old_price)
            formData.append("bestseller",bestseller)
            formData.append("sizes", JSON.stringify(sizes))

            image1 && formData.append("image1",image1)
            image2 && formData.append("image2",image2)
            image3 && formData.append("image3",image3)
            image4 && formData.append("image4",image4)

            const response = await axios.post(backendUrl + "/api/product/add",formData,{headers:{token}})
            if (response.data.success) {
                toast.success(response.data.message)
                setName("")
                setCategory("")
                setNew_price("")
                setOld_price("")
                setBestseller(false)
                setSizes([])
                setimage1(false)
                setimage2(false)
                setimage3(false)
                setimage4(false)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col gap-3 mt-4'>
        <div>
            <p className='mb-2'>Upload Image</p>
            <div className='flex gap-2'>
                <label htmlFor="image1">
                    <img className='w-20 cursor-pointer' src={!image1 ? assets.upload_area : URL.createObjectURL(image1)} alt="" />
                    <input onChange={(e)=> setimage1(e.target.files[0])} type="file" id='image1' hidden />
                </label>
                <label htmlFor="image2">
                    <img className='w-20 cursor-pointer' src={!image2 ? assets.upload_area : URL.createObjectURL(image2)} alt="" />
                    <input onChange={(e)=> setimage2(e.target.files[0])} type="file" id='image2' hidden />
                </label>
                <label htmlFor="image3">
                    <img className='w-20 cursor-pointer' src={!image3 ? assets.upload_area : URL.createObjectURL(image3)} alt="" />
                    <input onChange={(e)=> setimage3(e.target.files[0])} type="file" id='image3' hidden />
                </label>
                <label htmlFor="image4">
                    <img className='w-20 cursor-pointer' src={!image4 ? assets.upload_area : URL.createObjectURL(image4)} alt="" />
                    <input onChange={(e)=> setimage4(e.target.files[0])} type="file" id='image4' hidden />
                </label>
            </div>
        </div>

        <div>
            <p className="mb-2" >Product name</p>
            <input onChange={(e)=>setName(e.target.value)} value={name} className='border border-gray-300 rounded-md w-full max-w-[500px] px-3 py-2' type="text" placeholder='name' required />
        </div>

        <div>
            <p className="mb-2" >Category</p>
            <select className='border border-gray-300 rounded-md px-2 py-1' onChange={(e)=>setCategory(e.target.value)} value={category} >
                <option value="men">men</option>
                <option value="women">women</option>
                <option value="kids">kids</option>
            </select>
        </div>

        <div>
            <p className="mb-2" >Product new_price</p>
            <input onChange={(e)=>setNew_price(e.target.value)} value={new_price} className='border border-gray-300 rounded-md px-2 py-1' type="text" placeholder='price' />
        </div>

        <div>
            <p className="mb-2" >Product old_price</p>
            <input onChange={(e)=>setOld_price(e.target.value)} value={old_price} className='border border-gray-300 rounded-md px-2 py-1' type="text" placeholder='price' />
        </div>

        <div>
            <label className='flex gap-2' htmlFor="bestseller">
                <p>Bestseller</p>
                <input onChange={(e)=> setBestseller(e.target.checked)} checked={bestseller} className='border border-gray-300 rounded-md' type="checkbox" id="bestseller" />
            </label>
        </div>

        <div>
            <p className="mb-2" >Product size</p>
            <div className='flex gap-3'>
                <div onClick={()=>setSizes(prev => prev.includes("S") ? prev.filter(item => item !== "S") : [...prev,"S"] )}>
                    <p className={`${sizes.includes("S") ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer`}>S</p>
                </div>
                <div onClick={()=>setSizes(prev => prev.includes("M") ? prev.filter(item => item !== "M") : [...prev,"M"] )}>
                    <p className={`${sizes.includes("M") ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer`}>M</p>
                </div>
                <div onClick={()=>setSizes(prev => prev.includes("L") ? prev.filter(item => item !== "L") : [...prev,"L"] )}>
                    <p className={`${sizes.includes("L") ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer`}>L</p>
                </div>
                <div onClick={()=>setSizes(prev => prev.includes("XL") ? prev.filter(item => item !== "XL") : [...prev,"XL"] )}>
                    <p className={`${sizes.includes("XL") ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer`}>XL</p>
                </div>
            </div>
        </div>
        <div>
            <button type="submit" className="mt-4 px-7 py-2.5 bg-black text-white text-sm rounded-md hover:bg-gray-800 transition cursor-pointer">Add Product
            </button>
        </div>

    </form>
  )
}

export default Add
