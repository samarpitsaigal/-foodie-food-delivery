import React from 'react'
import { menu_list } from '../assets/assets'

const ExploreMenu = ({category,setCategory}) => {
  return (
    <div id='explore-menu' className='flex flex-col mt-8 gap-4'>
      <div className='flex flex-col gap-4'>
        <h2 className='text-3xl font-medium text-gray-800'>Explore Our Menu</h2>
        <p className='text-sm font-medium text-gray-600 max-w-[50%]'>choose from a diverse menu featuring array of dishes. Our mission is to satisfy your cravings and elevate your sining experience, one delicious meat at a time.</p>
      </div>
      <div className='flex items-center  gap-7 mt-5 overflow-x-auto hide-scrollbar '>
        {
          menu_list.map((item,index)=>{
            return(
              <div key={index} className='shrink-0 flex flex-col gap-2' onClick={()=>setCategory(category===item.menu_name? "All" : item.menu_name)}>
                <img className={`w-[7.5vw] min-w-[80px] ${category===item.menu_name? "border-4 border-red-400 p-0.5 rounded-full" : ""}`} src={item.menu_image} alt="" />
                <p className='text-center font-medium text-[14px] text-gray-600'>{item.menu_name}</p>
              </div>
            )
          })
        }
        
      </div>
      <hr className='my-10 h-1 bg-[#e2e2e2] border-none'/>
    </div>
  )
}

export default ExploreMenu
