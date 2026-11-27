import { assets } from '../assets/assets'

const Header = () => {
  return (
    <div
      className="relative flex min-h-[360px] items-end overflow-hidden rounded-2xl bg-cover bg-center bg-no-repeat p-5 sm:min-h-[420px] sm:items-center sm:p-10 lg:min-h-[60vh] lg:p-15"
      style={{ backgroundImage: `url(${assets.header_img})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent sm:bg-gradient-to-r" />
      <div className="relative flex w-full flex-col items-start gap-3 sm:gap-5 fade-in">
        <h2 className="text-2xl font-bold leading-tight text-white sm:text-4xl sm:leading-tight lg:text-5xl">
          Order your <br /> favourite food here
        </h2>
        <p className="max-w-[560px] text-[13px] leading-4 text-white/90 sm:text-sm sm:leading-6 lg:text-base">
          Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time.
        </p>
        <button className="mt-1 w-fit rounded-2xl bg-white px-4 py-2 font-medium text-gray-700 transition-transform duration-300 hover:scale-105 sm:px-5">
          View Menu
        </button>
      </div>
    </div>
  )
}

export default Header
