import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { storeContext } from '../Context/StoreContext'

const FoodItem = ({id,name,description,price,image}) => {
  const {currency,cartitems,addToCart,removeFromCart} = useContext(storeContext)
  return (
    <div className='shadow-md rounded-2xl'>
      <div className='relative'>
        <img className='rounded-t-2xl' src={image} alt="" />
        <div className='absolute bottom-3 right-3'>
          {
            !cartitems[id] ? <img className='w-9 cursor-pointer' src={assets. add_icon_white} onClick={()=>addToCart(id)} /> : <div className='flex items-center bg-white px-2 py-1 rounded-full gap-2'>
              <img className='w-6' onClick={()=>removeFromCart(id)} src={assets.remove_icon_red} />
              <p>{cartitems[id]}</p>
              <img className='w-6' onClick={()=>addToCart(id)} src={assets.add_icon_green} alt="" />
            </div>
          }
        </div>
      </div>
      <div className='flex flex-col gap-3 px-4 py-4'>
        <div className='flex justify-between'>
          <p className='font-semibold '>{name}</p>
        <img className='w-20 h-4 object-contain' src={assets.rating_starts} alt="" />
        </div>
        <p className='text-[12px] text-gray-500 font-medium leading-4'>{description}</p>
        <p className='font-bold text-orange-500'>{currency}{price}</p>
      </div>

    </div>
  )
}

export default FoodItem
