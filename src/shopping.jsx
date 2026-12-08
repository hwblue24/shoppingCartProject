
import { useEffect, useState } from "react"
import { useOutletContext } from "react-router";

const Shopping = () => {
  const [cartCount, setCartCount, cartItems, setCartItems] = useOutletContext();


  return (
    <>
      <div className="flex-1 flex flex-col items-center gap-10">

        <h1 className="text-4xl" >Shop</h1>

        <div className="flex-1 flex gap-3 flex-wrap justify-evenly">

          <ProductCards
            productNum={182}
            cartCount={cartCount}
            setCartCount={setCartCount}
            cartItems={cartItems}
            setCartItems={setCartItems}
          />

          <ProductCards
            productNum={183}
            cartCount={cartCount}
            setCartCount={setCartCount}
            cartItems={cartItems}
            setCartItems={setCartItems}
          />

          <ProductCards
            productNum={184}
            cartCount={cartCount}
            setCartCount={setCartCount}
            cartItems={cartItems}
            setCartItems={setCartItems}
          />

          <ProductCards
            productNum={190}
            cartCount={cartCount}
            setCartCount={setCartCount}
            cartItems={cartItems}
            setCartItems={setCartItems}
          />

          <ProductCards
            productNum={191}
            cartCount={cartCount}
            setCartCount={setCartCount}
            cartItems={cartItems}
            setCartItems={setCartItems}
          />

          <ProductCards
            productNum={192}
            cartCount={cartCount}
            setCartCount={setCartCount}
            cartItems={cartItems}
            setCartItems={setCartItems}
          />
        </div>

        <div className="bg-black text-lg text-white w-full flex justify-center">
          Established 2026 H+D
        </div>

      </div>
    </>
  );
};

const ProductCards = ({ cartCount, setCartCount, cartItems, setCartItems, productNum }) => {

  const [itemCount, setItemCount] = useState(1);
  const [imageURL, setImageURL] = useState(null);
  const [title, setTitle] = useState(null)
  const [price, setPrice] = useState(null)

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${productNum}`)
      .then((response) => response.json())
      .then((response) => {

        setImageURL(response.thumbnail)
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

        return [...prevItems, { title, price, itemCount, imageURL }];

      }
    })

  };

  return (
    <>
      {/* --- MAIN LAYOUT CONTAINER --- */}
      <div className=" flex flex-col h-full w-100 gap-5 border-3">

        {/* ---Child containing title, image, price  --- */}
        <div className="flex-1 flex flex-col items-center gap-5">

          <div className="text-white bg-black h-14 w-full">{title}</div>

          <div className="flex items-center justify-center  h-32 w-32">
            <img className="h-full w-full object-contain" src={imageURL} />
          </div>

          <div className="text-3xl">${price}</div>
        </div>

        {/* --- child div containing add cart with plus/minus --- */}
        <div className="flex justify-center ">
          <button className="size-10 text-lg border-t border-b border-l justify-center item-center"
            onClick={decrementItem}>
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
            value={itemCount}
            onChange={inputNumber}
          />

          <button className=" size-10 text-lg border-t border-b border-r"
            onClick={incrementItem}>
            +
          </button>
        </div>

        {/* --- child containing add button --- */}
        <button
          className="text-white bg-black"
          onClick={() => { incrementCartData(); sendInfo(); console.log(cartItems) }}>
          Add To Cart
        </button>

      </div>

    </>
  );
};

export default Shopping;
