
import { useOutletContext } from "react-router";

const Cart = () => {

  const [cartCount, , cartItems, ] = useOutletContext();

  const subTotal = cartItems.reduce((subTotal, item) => {
    return subTotal + (item.price * item.itemCount)
  }, 0)

  const total = subTotal*1.13

  const roundTotal = total.toFixed(2)

  /*const product = cartItems.map(item => 
    //inside - product layout i had used flex and it wasn't a good idea AI suggested grid and fixed it below. 
    <div className="flex justify-between">
        <div className="size-32">
          <img src={item.imageURL} alt="" />
        </div>
        <div className="flex flex-col justify-center">
          <div >
            {item.title}
          </div>
          <div>
            QTY: {item.itemCount}
          </div>
        </div>
        <div className="flex items-end justify-end">
          {item.price}
        </div>
    </div>)*/

    const product = cartItems.map(item => (
      <div key={item.id} className="grid grid-cols-[8rem_1fr_auto] items-center gap-6 border-b py-4">
        
        {/* Column 1: Fixed 8rem (size-32) width */}
        <div className="size-32">
          <img 
            src={item.imageURL} 
            alt={item.title} 
            className="size-full object-contain" 
          />
        </div>
    
        {/* Column 2: Takes up all remaining space (1fr) */}
        <div className="flex flex-col justify-center">
          <div>{item.title}</div>
          <div>QTY: {item.itemCount}</div>
        </div>
    
        {/* Column 3: Shrinks to fit content, aligned right */}
        <div className="self-end text-right font-medium">
          ${item.price.toFixed(2)}
        </div>
    
      </div>
    ));
    

  

  return (
    //think of this as the big picture the cart, the items and the prices 
    <div className="flex justify-center gap-30">

      <div className="flex flex-col">
        <h1>Cart</h1>
        {product}
      </div>

      <div>
        <h1>Order Summary</h1>
        <div>
          Sub Total: { subTotal}
        </div>
        <div>
          Total: {roundTotal}
        </div>
      </div>
      

    </div>
  )
}

export default Cart
