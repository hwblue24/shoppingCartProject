import {useState} from "react"
import { useOutletContext } from "react-router";


const Shopping = () => {
  const [cartCount, setCartCount, cartItems, setCartItems] = useOutletContext();


  return (
    <>
    <h1>Shopping Page</h1>

      < ProductCards
        title = {"Item 1"}
    
        cartCount = {cartCount}
        setCartCount = {setCartCount}
        cartItems = {cartItems}
        setCartItems = {setCartItems}
      />

      < ProductCards
       title = {"Item 2"}
       cartCount = {cartCount}
       setCartCount = {setCartCount}
       cartItems = {cartItems}
       setCartItems = {setCartItems}
      />

      < ProductCards
       title = {"Item 3"}
       cartCount = {cartCount}
       setCartCount = {setCartCount}
       cartItems = {cartItems}
       setCartItems = {setCartItems}
      />

    </>
  );
};


const ProductCards = ({title, cartData, setCartData, cartCount, setCartCount, cartItems, setCartItems})=> {

  const [itemCount, setItemCount] = useState(1) //handles decrement/increment items
  

  const inputNumber = (e) => {
  if (e.target.value === "" || (e.target.value > 0 && e.target.value < 11)) {
    setItemCount(e.target.value);
  }
};

  const incrementItem = () => {
    if(itemCount<10) {
      setItemCount(Number(itemCount)+1)
    }
    
  }

  const decrementItem = () => {
    if (itemCount>1) {
      setItemCount(Number(itemCount)-1)
    }
   
  }


  const incrementCartData = () => {
    setCartCount(cartCount+itemCount)
  }

  const sendInfo = () => {
    setCartItems((prevItems) => [...prevItems, {title, itemCount}]);
  }
  

  return (
    <>
      
      <div>
        <div>
          <div>
            {title}
          </div>
          <div className = "itemQuantityParent" >
            <button className="decrement" onClick = {decrementItem}>
              -
            </button>
            
            <input 
              type="number" 
              min="1"
              max="10"
              step="1"
              name="itemQuantity" 
              id="itemQuantity" 
              value = {itemCount}
              onChange = {inputNumber}
            />

            <button className="increment" onClick = {incrementItem}>
              +
            </button>

          </div>
      
        <button onClick = {()=> {incrementCartData(); sendInfo ();}}>Add To Cart</button>
        </div>
      </div>
   
    </>
  )

}

export default Shopping;
