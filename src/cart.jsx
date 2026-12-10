
import { useOutletContext } from "react-router";


const Cart = () => {
  
  const [cartCount, setCartCount, cartItems, setCartItems] = useOutletContext();
  
  const subTotal = cartItems.reduce((subTotal, item) => {
    return subTotal + (item.price * item.itemCount)
  }, 0)

  const total = (subTotal*1.13)

  const roundTotal = total.toFixed(2)


  const inputNumber = (e, targetItem) => {
    if (e.target.value === "" || (e.target.value > 0 && e.target.value < 11)) {
      setCartItems((prevCartItems) => {
        return prevCartItems.map(cartItem =>
            cartItem.title === targetItem.title
              ? { ...cartItem, itemCount: (e.target.value) }
              : cartItem
          );
      })
      
    }
  };

  const incrementItem = (clickedItem) => {
    if (Number(clickedItem.itemCount < 10)) {
      setCartCount(cartCount+1);
      setCartItems((prevCartItems) => {
        return prevCartItems.map(cartItem =>
            cartItem.title === clickedItem.title
              ? { ...cartItem, itemCount: Number(cartItem.itemCount) + 1 }
              
              : cartItem
          );
      })
    }
  };

  

  const decrementItem = (clickedItem) => {
    if(clickedItem.itemCount === 1) {
      setCartCount(null);
      setCartItems((prevCartItems)=> {
        return prevCartItems.filter(cartItem => 
          cartItem.title !== clickedItem.title
        )
      })
    }
    if (clickedItem.itemCount > 1) {
      setCartCount(cartCount-1);
      setCartItems((prevCartItems) => {
        return prevCartItems.map(cartItem =>
            cartItem.title === clickedItem.title
              ? { ...cartItem, itemCount: Number(cartItem.itemCount) - 1 }
              : cartItem
          );
      })
    }
  };

 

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

          <div>
            <button className="size-10 text-lg border-t border-b border-l justify-center item-center"
              onClick={()=>decrementItem(item)}>
              &minus;
            </button>

            <input
              className="text-center text-lg size-10 border-t border-b
              appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              type="number"
              min="1"
              max="10"
              step="1"
              name="itemQuantity"
              id="itemQuantity"
              value={item.itemCount}
              onChange={(e)=> inputNumber(e, item)}
            />

            <button className=" size-10 text-lg border-t border-b border-r"
            onClick={()=>incrementItem(item)}>
              +
            </button>

          </div>
        </div>
    
        {/* Column 3: Shrinks to fit content, aligned right */}
        <div className="self-end text-right font-medium">
          ${item.price.toFixed(2)}
        </div>
    
      </div>
    ));
    

  

  return (
    //think of this as the big picture the cart, the items and the prices 
    <div className="flex justify-center gap-5">
      <div className="flex flex-col  bg-purple-500 rounded-md">
        <h1>Cart</h1>
        {product}
      </div>

      <div className="flex flex-col bg-amber-400 rounded-md self-start">
        <h1>Order Summary </h1>
        <h2>Items:{cartCount}</h2>
        <div>
          Sub-Total: { subTotal.toFixed(2)}
        </div>
        <div>
          Total: {roundTotal}
        </div>
        <button className=" bg-purple-500 rounded-md">Check-Out</button>
      </div>
      

    </div>
  )
}

export default Cart
