import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div id='footer' className='flex flex-col items-center text-[#d9d9d9] bg-[#323232] pt-20 gap-5 py-5 px-[8vw] mt-25'>
      <div className='w-[100%] sm:grid grid-cols-[2fr_1fr_1fr] gap-20 gap-14'>
        <div className='flex flex-col items-start gap-5 mb-5'>
          <img src={assets.logo} alt="" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde itaque dolore, nemo voluptatem fugit delectus illo rem magni et nulla.</p>
          <div className='flex gap-2 cursor-pointer '>
            <img className='transition-all duration-300 hover:translate-y-[-5px]' src={assets.facebook_icon} alt="" />
            <img className='transition-all duration-300 hover:translate-y-[-5px]' src={assets.twitter_icon} alt="" />
            <img className='transition-all duration-300 hover:translate-y-[-5px]' src={assets.linkedin_icon} alt="" />
          </div>
        </div>
        <div className='flex flex-col items-start gap-5 mb-5'>
          <h2 className='font-bold text-white text-2xl'>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className='flex flex-col items-start gap-5 mb-5'>
          <h2 className='font-bold text-white text-2xl'>GET IN TOUCH</h2>
          <ul>
            <li>+1-212-546-6789</li>
            <li>contact@tomato.com</li>
          </ul>
        </div>
      </div>
      <hr className='w-[100%] h-0.5 my-5 bg-gray-400 border-none' />
      <p>Copyright 2024 @ Tamato.com - All Right Reserved.</p>
    </div>
  )
}

export default Footer
