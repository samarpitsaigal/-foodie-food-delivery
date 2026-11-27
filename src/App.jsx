import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Cart from "./pages/Cart"
import PlaceOrder from "./pages/PlaceOrder"
import Footer from "./components/Footer"
import { useState } from "react"
import LoginPopup from "./components/LoginPopup"

const App = () => {

  const [showLogin,setShowLogin] = useState(false)

  return (
    <>  
      {showLogin?<LoginPopup setShowLogin={setShowLogin} />:<></>}
      <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/cart" element={<Cart/>} />
          <Route path="order" element={<PlaceOrder/>} />
        </Routes>
      </div>
      <Footer/>
    </>
  )
}

export default App