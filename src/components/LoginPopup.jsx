import React, { useState } from 'react'
import { assets } from '../assets/assets'

const LoginPopup = ({setShowLogin}) => {
  const [currentState, setCurrentState] = useState('Sign Up')

  const onSubmitHandler = (event) => {
    event.preventDefault()
  }

  return (
    <div onClick={()=>setShowLogin(false)} className='popup-overlay flex items-center justify-center fixed inset-0 z-50 bg-black/50'>
      <form onClick={(e)=>e.stopPropagation()} onSubmit={onSubmitHandler} autoComplete='off' className='popup-form flex flex-col gap-6 p-6 rounded-2xl bg-white shadow-md w-[max(23vw,330px)]'>
        <div className='flex justify-between items-center'>
          <h2 className='font-bold text-xl'>{currentState}</h2>
          <img className='w-4 h-4 cursor-pointer' src={assets.cross_icon} onClick={()=>setShowLogin(false)} alt="" />
        </div>
        <div className='flex flex-col gap-5'>
          {currentState==="Sign Up"?<input className='border border-gray-300 p-2.5 rounded-[5px] focus:border-pink-300 outline-none' autoComplete='off' type="text" required placeholder='Your name' />:<></>}
          <input className='border border-gray-300 p-2.5 rounded-[5px] focus:border-pink-300 outline-none' autoComplete='off' type="email" required placeholder='Your email' />
          <input className='border border-gray-300 p-2.5 rounded-[5px] focus:border-pink-300 outline-none' autoComplete='new-password' type="password" required placeholder='Your password' />
        </div>
        <button type='submit' className='border p-3 bg-orange-500 rounded-[5px] text-white font-medium'>{currentState === "Sign Up"?"Create account":"Login"}</button>
        <div className='flex items-start gap-2'>
          <input type="checkbox" required className='mt-0.5 shrink-0 accent-orange-500' />
          <p className='text-sm text-left leading-snug text-gray-500'>By continuing, i agree to the terms of use & privacy policy.</p>
        </div>
        {currentState==="Login"
          ? <p className='text-sm text-center text-gray-500'>Create a new account? <span onClick={()=>setCurrentState('Sign Up')} className='cursor-pointer font-medium text-orange-500'>Click here</span></p>
          : <p className='text-sm text-center text-gray-500'>Already have an account? <span onClick={()=>setCurrentState('Login')} className='cursor-pointer font-medium text-orange-500'>Login here</span></p>}
      </form>
    </div>
  )
}

export default LoginPopup
