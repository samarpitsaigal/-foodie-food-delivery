import { assets } from '../assets/assets'

const Header = () => {
  return (
    <div
      className="h-[60vh] min-h-[300px] bg-no-repeat bg-cover bg-center relative rounded-2xl"
      style={{ backgroundImage: `url(${assets.header_img})` }}
    >
      <div className='absolute top-25 left-15 flex flex-col gap-5 items-start fade-in'>
        <h2 className='text-5xl font-bold text-white leading-15'>Order your <br /> favourite food here</h2>
        <p className='text-white text-sm max-w-[500px]'>Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to satisfy your craving and elevate your dining experience, one delicious meaet aat a time.</p>
        <button className='text-start bg-white text-black rounded-2xl px-5 py-2 font-medium text-gray-600'>View Menu</button>
      </div>
    </div>
  )
}

export default Header
