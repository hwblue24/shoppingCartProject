import { Link } from "react-router";
import { useOutletContext } from "react-router";

const Cart = () => {

  const [cartCount, , cartItems, ] = useOutletContext();

  const table = cartItems.map(item => 
    <tr> 
      <td>
        {item.title}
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
      </table>
      
    </>
  )
}

export default Cart
