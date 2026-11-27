import React from 'react'
import { assets } from '../assets/assets'

const AppDownload = () => {
  return (
    <div id='appDownload' className='flex flex-col justify-center items-center mt-10'>
      <p className='text-3xl font-semibold text-center leading-10'>For Better Experience Download <br />Tomato app</p>
      <div className='flex gap-5 mt-4'>
        <img className='max-w-[140px] transition-transform duration-300 hover:scale-105' src={assets.play_store} alt="" />
        <img className='max-w-[140px] transition-transform duration-300 hover:scale-105' src={assets.app_store} alt="" />
      </div>
    </div>
  )
}

export default AppDownload
