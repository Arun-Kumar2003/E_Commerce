import React from "react";

const CartItems = ({ product, onIncrement, onDecrement }) => {
  const { id, quantity } = product;
  return (
    <>
      <div style={{display: "flex",alignItems: "center",justifyContent: "center",}}>
        <button onClick={() => onDecrement(id)}>-</button>
        <span style={{ margin: "0 10px" }}>{quantity}</span>
        <button onClick={() => onIncrement(id)}>+</button>
      </div>
    </>
  );
};

export default CartItems;
