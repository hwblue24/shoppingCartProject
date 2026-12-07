
import { useOutletContext } from "react-router";

const Cart = () => {

  const [cartCount, , cartItems, ] = useOutletContext();

  const subTotal = cartItems.reduce((subTotal, item) => {
    return subTotal + (item.price * item.itemCount)
  }, 0)

  const total = subTotal*1.13

  const roundTotal = Math.round(total*10)/10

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
    <div className="flex flex-col items-center">
      <h1>Cart</h1>

      <div>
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
            Sub Total : { subTotal}
          </thead>
          <thead>
            Total : {roundTotal}
          </thead>
        </table>
      </div>
      
    </div>
  )
}

export default Cart
