
import { Outlet } from "react-router";
import { Link } from "react-router";
import { useState } from "react";
import BarbedHeart from "./assets/heartBarbedWire.svg"

const NavBar = () => {
  const [cartCount, setCartCount] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  return (
    <>
    <h1 className=" text-purple-800 text-4xl text-center ">DarklyDB</h1>
    <div className = "flex flex-col min-h-[dvh] gap-10 "> 

      <ul className = "flex justify-around items-center  h-[20dvh] bg-black" >

        <li className = "p-8 text-lg">
          <div className="relative flex items-center justify-center size-28"> 
            <img className = "absolute inset-0 w-full h-full invert pointer-events-none" 
            src={BarbedHeart} 
            alt="Barbed heart" 
            />
            <Link className = "relative z-10 text-white" to="/">Home</Link>
          </div>
        </li>

        <li className = "flex p-8 text-lg">
          <div className="relative flex items-center justify-center size-28">
            <img className = "absolute inset-0 w-full h-full invert pointer-events-none" 
            src={BarbedHeart} 
            alt="Barbed heart" />
            <Link className = "relative z-10 text-white" to="shopping">Shopping</Link>
          </div>
        </li>


        <li className = "p-8 text-lg">
          <div className="relative flex items-center justify-center size-28 ">
            <img className = "absolute inset-0 w-full h-full invert pointer-events-none" 
            src={BarbedHeart} 
            alt="Barbed heart" />
            <Link className = "relative z-10 text-white" to="cart">Cart{cartCount}</Link>
          </div>
        </li>
      </ul>

     

      

      <div className = "flex-1 flex flex-col">
        <Outlet context={[cartCount, setCartCount, cartItems, setCartItems]} />
      </div> 

    </div>
    </>
  )
};

export default NavBar;
