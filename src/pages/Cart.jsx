import React, { useContext } from "react";
import { storeContext } from "../Context/StoreContext";

const Cart = () => {
  const { cartitems, food_list, removeFromCart } = useContext(storeContext);
  // console.log("food list is: ", food_list);
  return (
    <div>
      <div>
        <div>
          <p>Items</p>
          <p>Titel</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index)=>{
          if (cartitems[item._id] > 0)
          {
            return (
              <div key={index}>{item.name}</div>
            );
          }
        })}
      </div>
    </div>
  );
};

export default Cart;
