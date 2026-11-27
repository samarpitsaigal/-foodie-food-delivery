import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const navLinkClass = 'relative inline-block after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-pink-500 after:transition-all after:duration-300 hover:after:w-full'

const Navbar = ({ setShowLogin }) => {
  return (
    <div className='flex justify-between items-center py-5 font-medium'>
      <Link to='/'>
        <img src={assets.logo} alt='logo' />
      </Link>
      <ul className='hidden sm:flex gap-5 text-base text-gray-700'>
        <li>
          <Link to='/' className={navLinkClass}>home</Link>
        </li>
        <li>
          <Link to='/#explore-menu' className={navLinkClass}>menu</Link>
        </li>
        <li>
          <Link to='/#appDownload' className={navLinkClass}>mobile-app</Link>
        </li>
        <li>
          <Link to='/#footer' className={navLinkClass}>contact us</Link>
        </li>
      </ul>
      <div className='flex items-center gap-5'>
        <img className='w-5 h-5 cursor-pointer' src={assets.search_icon} alt='search' />
        <Link to='/cart' className='relative'>
          <img className='w-5 cursor-pointer' src={assets.basket_icon} alt='cart' />
          <div className='absolute w-2 h-2 bg-red-600 -top-[7px] -right-[6px] rounded-full'></div>
        </Link>
        <button onClick={() =>setShowLogin(true)} className='border border-gray-400 py-1 px-3 rounded-full hover:border-gray-300 hover:bg-pink-200 transition-colors duration-300' >
          sign in
        </button>
      </div>
    </div>
  )
}

export default Navbar
