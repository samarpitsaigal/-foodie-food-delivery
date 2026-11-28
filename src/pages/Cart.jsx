
import React, { useContext } from "react";
import { storeContext } from "../Context/StoreContext";

const Cart = () => {
  const { cartitems, food_list, removeFromCart, currency } = useContext(storeContext);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-10">

      <div className="grid grid-cols-[1fr_2fr_1fr_1fr_1fr_0.5fr] gap-4 text-gray-500 font-semibold text-sm md:text-base border-b border-gray-300 pb-4">
        <p>Items</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>

      {
      food_list.map((item, index) => {
        if (cartitems[item._id] > 0) {
          return (
            <div
              className="grid grid-cols-[1fr_2fr_1fr_1fr_1fr_0.5fr] gap-4 items-center py-5 border-b border-gray-200 text-gray-700"
              key={index}
            >
              <img
                className="w-16 h-16 rounded-lg object-cover"
                src={item.image}
                alt=""
              />

              <p className="font-medium">{item.name}</p>

              <p>{currency}{item.price}</p>

              <p className="border border-gray-300 rounded-md w-fit px-3 py-1">
                {cartitems[item._id]}
              </p>

              <p className="font-semibold">
                {currency}{item.price * cartitems[item._id]}
              </p>

              <p
                onClick={() => removeFromCart(item._id)}
                className="text-red-500 hover:text-red-700 cursor-pointer text-xl font-bold"
              >
                ×
              </p>
            </div>
          );
        }
        return null;
      })}

    </div>
  );
};

export default Cart;
