import { createContext, useEffect, useState } from "react";
import axios from "axios"
import { toast } from "react-toastify";


export const ShopContext = createContext()

const ShopContextProvider = (props)=>{

    const currency = "$"
    const delivery_fee = 10;
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [cartItem,setCartItem] = useState({})
    const [products, setProducts] = useState([])
    const [token, setToken] = useState("")

    const addToCart = async(itemId,size)=>{
        if (!size) {
            toast.error("Select Product Size")
            return
        }

        if (!itemId) {
        toast.error("Product ID missing")
        return
        }

        let cartData = structuredClone(cartItem)
        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1
            }else{
                cartData[itemId][size] = 1
            }
        }else{
            cartData[itemId] = {}
            cartData[itemId][size] = 1
        }

        setCartItem(cartData)

        if (token) {
            try {
                await axios.post(backendUrl + "/api/cart/add",{itemId,size},{headers:{token}})
            } catch (error) {
                console.log(error);
                toast.error(error.message)
            }
        }
    }


    useEffect(()=>{
        console.log(cartItem);
    },[cartItem])


    const getCartCount = ()=>{
        let totalCount = 0
        for(const items in cartItem){
            for(const item in cartItem[items]){
                if (cartItem[items][item] > 0) {
                    totalCount += cartItem[items][item]
                }
            }
        }
        return totalCount
    }

    const updateQuantity = async(itemId,size,quantity)=>{
    let cartData = structuredClone(cartItem)
    cartData[itemId][size] = quantity
    setCartItem(cartData)

    if (token) {
        try {
            await axios.post(backendUrl + "/api/cart/update",{itemId,size,quantity},{headers:{token}})
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }
    }

    

    const getCartAmount = () => {
        let totalAmount = 0
    
        for (const item in cartItem) {
            const itemInfo = products.find(
                (product) => product?._id?.toString() === item
            )
    
            if (!itemInfo) continue
    
            for (const size in cartItem[item]) {
                if (cartItem[item][size] > 0) {
                    totalAmount += itemInfo.new_price * cartItem[item][size]
                }
            }
        }
    
        return totalAmount
    }

    


    const getProductData = async()=>{
        try {
            const response = await axios.get(backendUrl + "/api/product/list")

            if (response.data.success) {
                setProducts(response.data.products)
            }else{
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    const getUserCart = async(token)=>{
        try {
            const response = await axios.post(backendUrl + "/api/cart/get",{},{headers:{token}})
            if (response.data.success) {
                setCartItem(response.data.cartData)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    useEffect(()=>{
        getProductData()
    },[])

    useEffect(()=>{
        if (!token && localStorage.getItem("token")) {
            setToken(localStorage.getItem("token"))
            getUserCart(localStorage.getItem("token"))
        }
    })

    const value = {
        products,
        currency,
        delivery_fee,
        cartItem,
        setCartItem,
        addToCart,
        getCartCount,
        updateQuantity,
        getCartAmount,
        backendUrl,
        token,setToken
    }

    return(
        <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
    )
}
export default ShopContextProvider