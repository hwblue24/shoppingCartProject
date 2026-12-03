
import { Outlet } from "react-router";
import { Link } from "react-router";
import { useState } from "react";

const NavBar = () => {
  const [cartCount, setCartCount] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  return (
    <div className = "flex flex-col min-h-100dvh"> 

      <ul className = "flex justify-around items-center  h-[10dvh]" >
        <li>
          <Link to="">Home</Link>
        </li>
        <li>
          <Link to="shopping">Shopping</Link>
        </li>
        <li>
          <Link to="cart">Cart{cartCount}</Link>
        </li>
      </ul>

      <hr />

      <div className = "flex-1">
        <Outlet context={[cartCount, setCartCount, cartItems, setCartItems]} />
      </div> 

    </div>
  )
};

export default NavBar;
