import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import { toast } from "react-toastify";
import { ShopContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const PlaceOrder = () => {
  const [method, setMethod] = useState("cod");
  const {backendUrl,token,setToken,cartItem,setCartItem,getCartAmount,delivery_fee,products} = useContext(ShopContext)

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setFormData((data) => ({ ...data, [name]: value }));
  };

  const initPay = (order)=>{
    const options = {
      key : import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount : order.amount,
      currency:order.currency,
      name:'Order Payment',
      order_id:order.id,
      receipt:order.receipt,
      handler:async (response)=>{
        console.log(response);
        try {
          const {data} = await axios.post(backendUrl + '/api/order/verifyRazorpay', response,{headers:{token}})
          if (data.success) {
            navigate('/orders')
            setCartItem({})
          }
        } catch (error) {
          console.log(error);
          toast.error(error)
          
        }
      }
    }
    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  const onsubmitHandler = async(event)=>{
    event.preventDefault()
    try {
      const  orderItem = []

      for(const items in cartItem){
        for(const item in cartItem[items]){
          if (cartItem[items][item] > 0) {
            const itemInfo = structuredClone(
              products.find((product)=> product._id === items)
            )
            if (itemInfo) {
              itemInfo.size = item
              itemInfo.quantity = cartItem[items][item]
              orderItem.push(itemInfo)
            }
          }
        }
      }

      let orderData = {
        address: formData,
        items: orderItem,
        amount: getCartAmount() + delivery_fee
      }

      switch(method){
        case "cod":
          const response = await axios.post(backendUrl + "/api/order/place",orderData,{headers:{token}})
          
          if (response.data.success) {
            setCartItem({})
            navigate("/orders")
          }else{
            toast.error(response.data.message)
          }
          
          break
          
          case "stripe":
            const responseStripe = await axios.post(backendUrl + "/api/order/stripe",orderData,{headers:{token}})

            if (responseStripe.data.success) {
              const {session_url} = responseStripe.data
              window.location.replace(session_url)
            }else{
              toast.error(responseStripe.data.message)
            }

            break

            
          case 'razorpay':

          const responseRazorpay = await axios.post(backendUrl + '/api/order/razorpay',orderData,{headers:{token}})
          if (responseRazorpay.data.success) {
            initPay(responseRazorpay.data.order);
          }
            break;

        default:
          break;

      }
    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  }

  return (
    <form onSubmit={onsubmitHandler} className="flex flex-col sm:flex-row justify-between gap-8 pt-5 sm:pt-14 min-h-[80vh] border-t">
      {/* LEFT SIDE - DELIVERY INFORMATION */}
      <div className="flex flex-col gap-4 w-full sm:max-w-lg">
        <h2 className="text-xl sm:text-2xl font-medium mb-2">
          Delivery Information
        </h2>

        <div className="flex gap-3">
          <input
            onChange={onChangeHandler}
            value={formData.firstName}
            required
            name="firstName"
            className="border border-gray-300 rounded py-2 px-3 w-full outline-none focus:border-black"
            placeholder="First name"
            type="text"
          />

          <input
            onChange={onChangeHandler}
            value={formData.lastName}
            required
            name="lastName"
            className="border border-gray-300 rounded py-2 px-3 w-full outline-none focus:border-black"
            placeholder="Last name"
            type="text"
          />
        </div>

        <input
          onChange={onChangeHandler}
          value={formData.email}
          required
          name="email"
          className="border border-gray-300 rounded py-2 px-3 w-full outline-none focus:border-black"
          placeholder="Email address"
          type="email"
        />

        <input
          onChange={onChangeHandler}
          value={formData.street}
          required
          name="street"
          className="border border-gray-300 rounded py-2 px-3 w-full outline-none focus:border-black"
          placeholder="Street"
          type="text"
        />

        <div className="flex gap-3">
          <input
            onChange={onChangeHandler}
            value={formData.city}
            required
            name="city"
            className="border border-gray-300 rounded py-2 px-3 w-full outline-none focus:border-black"
            placeholder="City"
            type="text"
          />

          <input
            onChange={onChangeHandler}
            value={formData.state}
            required
            name="state"
            className="border border-gray-300 rounded py-2 px-3 w-full outline-none focus:border-black"
            placeholder="State"
            type="text"
          />
        </div>

        <div className="flex gap-3">
          <input
            onChange={onChangeHandler}
            value={formData.zipCode}
            required
            name="zipCode"
            className="border border-gray-300 rounded py-2 px-3 w-full outline-none focus:border-black"
            placeholder="Zipcode"
            type="text"
          />

          <input
            onChange={onChangeHandler}
            value={formData.country}
            required
            name="country"
            className="border border-gray-300 rounded py-2 px-3 w-full outline-none focus:border-black"
            placeholder="Country"
            type="text"
          />
        </div>

        <input
          onChange={onChangeHandler}
          value={formData.phone}
          required
          name="phone"
          className="border border-gray-300 rounded py-2 px-3 w-full outline-none focus:border-black"
          placeholder="Phone"
          type="tel"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="mt-8 sm:mt-0 w-full sm:w-96">
        <CartTotal />

        {/* PAYMENT METHOD */}
        <div className="mt-12">
          <h3 className="text-lg font-medium mb-4">Payment Method</h3>

          <div className="flex gap-2 w-full">
            {/* STRIPE */}
            <div
              onClick={() => setMethod("stripe")}
              className="flex items-center justify-center gap-2 border p-2 cursor-pointer rounded flex-1 min-w-0"
            >
              <p
                className={`w-3.5 h-3.5 border rounded-full flex-shrink-0 ${
                  method === "stripe" ? "bg-green-400" : ""
                }`}
              ></p>

              <img
                className="h-5 w-[55px] object-contain"
                src={assets.stripe_logo}
                alt="Stripe"
              />
            </div>

            {/* RAZORPAY */}
            <div
              onClick={() => setMethod("razorpay")}
              className="flex items-center justify-center gap-2 border p-2 cursor-pointer rounded flex-1 min-w-0"
            >
              <p
                className={`w-3.5 h-3.5 border rounded-full flex-shrink-0 ${
                  method === "razorpay" ? "bg-green-400" : ""
                }`}
              ></p>

              <img
                className="h-5 w-[65px] object-contain"
                src={assets.razorpay_logo}
                alt="Razorpay"
              />
            </div>

            {/* COD */}
            <div
              onClick={() => setMethod("cod")}
              className="flex items-center justify-center gap-2 border p-2 cursor-pointer rounded flex-1 min-w-0"
            >
              <p
                className={`w-3.5 h-3.5 border rounded-full flex-shrink-0 ${
                  method === "cod" ? "bg-green-400" : ""
                }`}
              ></p>

              <p className="text-gray-500 text-xs font-medium whitespace-nowrap">
                COD
              </p>
            </div>
          </div>

          {/* PLACE ORDER */}
          <div className="w-full text-end mt-8">
            <button
              type="submit"
              className="bg-black text-white px-10 sm:px-16 py-3 text-sm rounded hover:bg-gray-800 transition-all disabled:opacity-50"
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
