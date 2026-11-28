import { Link } from "react-router";
import { useOutletContext } from "react-router";

const Cart = () => {

  const [cartCount, setCartCount] = useOutletContext();

  return (
    <>
      <h1>Cart</h1>
      <table>
        <thead>
          Check Out Items
          <td>{cartCount}</td>
        </thead>
        <tbody>

          <tr>
            <td></td>
            <td></td>
            <td></td>
          </tr>
            

          <tr>
            <td></td>
            <td></td>
            <td></td>
          </tr>
            
          <tr>
            <td></td>
            <td></td>
            <td></td>
          </tr>

        </tbody>

      </table>
      
    </>
  )
}

export default Cart
