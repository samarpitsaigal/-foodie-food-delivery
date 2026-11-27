import React, { useContext } from 'react'
import { storeContext } from '../Context/StoreContext'
import FoodItem from './FoodItem'


const DisplayFood = ({category}) => {

  const {food_list} = useContext(storeContext)
  // console.log("food list is here: ",food_list)
  return (
    <div>
      <h2 className='text-2xl font-bold '>Top dishes near you</h2>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4  gap-4 mt-8'>
        {
          food_list.map((item,index)=>
          {
              if(category==="All" || category === item.category){
                return <FoodItem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image} />
              }
          }
          )
        }
      </div>
    </div>
  )
}

export default DisplayFood
