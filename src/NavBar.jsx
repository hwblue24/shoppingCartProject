import { Outlet } from "react-router";
import { Link } from "react-router";
import {useState} from "react";


import './App.css'

const NavBar = () => {
  const [cartCount, setCartCount] = useState(null)

  const [cartItems, setCartItems] = useState([]);

  return (
    
    <div>
      <ul>
        <li>
          <Link to ="">Home</Link>
        </li>
        <li>
          <Link to = "shopping">Shopping</Link>
        </li>
        <li>
          <Link to ="cart">Cart{cartCount}</Link>
        </li>
      </ul>
      <hr />
      <Outlet context={[cartCount, setCartCount, cartItems, setCartItems ]} />;
      
    </div>
  )
};

export default NavBar;


