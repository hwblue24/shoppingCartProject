import { Link } from "react-router";
import { useOutletContext } from "react-router";

const Cart = () => {

  const [cartCount, , cartItems, ] = useOutletContext();
  //const subTotal = cartItems.

  const table = cartItems.map(item => 
    <tr> 
      <td>
        {item.title}
      </td>
      <td>
        {item.price}
      </td>
      <td>
        {item.itemCount}
      </td>
    </tr>)

  return (
    <>
      <h1>Cart</h1>
      <table>
        <thead>
          Check Out Items
          <td>{cartCount}</td>
        </thead>
        <tbody>
          {table}
        </tbody>
        <tr>
          <td></td>
        </tr>
        <thead>
          Sub Total  
        </thead>
        <thead>
          Total 
        </thead>
      </table>
      
    </>
  )
}

export default Cart
