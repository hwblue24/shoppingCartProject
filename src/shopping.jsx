
import {useEffect, useState} from "react"
import { useOutletContext } from "react-router";

const Shopping = () => {
  const [cartCount, setCartCount, cartItems, setCartItems] = useOutletContext();
  

  return (
    <>
      <div className="flex-1 flex flex-col items-center">

        <h1 >Shopping Page</h1>

        <div className="flex-1 flex gap-3">

          <ProductCards
            productNum={5}
            cartCount={cartCount}
            setCartCount={setCartCount}
            cartItems={cartItems}
            setCartItems={setCartItems}
          />

          <ProductCards
            productNum={6}
            cartCount={cartCount}
            setCartCount={setCartCount}
            cartItems={cartItems}
            setCartItems={setCartItems}
          />

          <ProductCards
            productNum={7}
            cartCount={cartCount}
            setCartCount={setCartCount}
            cartItems={cartItems}
            setCartItems={setCartItems}
          />
        </div>

      </div>
    </>
  );
};

const ProductCards = ({cartCount, setCartCount, cartItems, setCartItems, productNum}) => {

  const [itemCount, setItemCount] = useState(1);
  const [imageURL, setImageURL] = useState(null);
  const [title, setTitle] = useState(null)
  const [price, setPrice] = useState(null)

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${productNum}`)
      .then((response) => response.json())
      .then((response) => {

        setImageURL(response.image)
        setTitle(response.title)
        setPrice(response.price)

      })
      .catch((error) => console.log(error));
  }, []);

  const inputNumber = (e) => {
    if (e.target.value === "" || (e.target.value > 0 && e.target.value < 11)) {
      setItemCount(e.target.value);
    }
  };

  const incrementItem = () => {
    if (itemCount < 10) {
      setItemCount(Number(itemCount) + 1);
    }
  };

  const decrementItem = () => {
    if (itemCount > 1) {
      setItemCount(Number(itemCount) - 1);
    }
  };

  const incrementCartData = () => {
    setCartCount(cartCount + itemCount);
  };

  const sendInfo = () => {

    

    setCartItems((prevItems) => {

      // if the cartItems is not empty and has
      // at least 1 object check to see if that object is already included
      
      const hasCartItem = prevItems.some(prevItem => prevItem.title === title) 
      
if (hasCartItem) {

    return prevItems.map(prevItem =>
      prevItem.title === title
        ? { ...prevItem, itemCount: Number(prevItem.itemCount) + Number(itemCount) }
        : prevItem
    );

  } else {

    return [...prevItems, { title, price, itemCount }];

  }


      
    })

  };

  return (
    <>
      {/* --- MAIN LAYOUT CONTAINER --- */}
      <div className=" flex flex-col h-full w-full">

        {/* ---Child containing title, image, price  --- */}      
        <div className="flex-1 flex flex-col items-center">

          <div className="">{title}</div>

          <div className="flex items-center justify-center  h-32 w-32">
            <img className = "h-full w-full object-contain"src={imageURL} />
          </div>

          <div className="">${price}</div>
        </div>
        
        {/* --- child div containing addcart with plus/minus --- */}
        <div>
          <button className="decrement" onClick={decrementItem}>
            -
          </button>

          <input
            type="number"
            min="1"
            max="10"
            step="1"
            name="itemQuantity"
            id="itemQuantity"
            value={itemCount}
            onChange={inputNumber}
          />

          <button className="increment" onClick={incrementItem}>
            +
          </button>
        </div>
        {/* --- child containing add button --- */}
        <button onClick={() => { incrementCartData(); sendInfo(); console.log(cartItems) }}>
          Add To Cart
        </button>

      </div>

    </>
  );
};

export default Shopping;
