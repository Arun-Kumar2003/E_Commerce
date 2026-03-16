import React, { useEffect, useState } from "react";
import "../../assets/styles/usercart.css";
import axios from "axios";
import DeleteIcon from "@mui/icons-material/Delete";
import CartItems from "./CartItems";
import { toast } from "react-toastify";

const UserCart = () => {
  let [product, setProduct] = useState([]);

  let cartApi = async () => {
    let cartApiData = await axios.get("http://localhost:4000/cart");
    let dataWithQty = cartApiData.data.map((item) => ({
      ...item,
      quantity: item.quantity || 1,
    }));
    setProduct(dataWithQty);
  };

  useEffect(() => {
    cartApi();
  }, []);

  let handleDelete = (id) => {
    let bool = window.confirm(`Do you want to delete this item from cart`);
    if (bool) {
      setProduct(product.filter((p) => p.id !== id));
      axios.delete(`http://localhost:4000/cart/${id}`);
      toast.dark(`Item deleted from cart`);
      // setTimeout(() => {
      //   window.location.reload();
      // }, 2500);
    } else {
      toast.warn(`Item not deleted from cart`);
    }
  };

  let handleIncrement = (id) => {
    let updatedProduct = product.map((p) =>
      p.id === id ? { ...p, quantity: p.quantity + 1 } : p,
    );
    setProduct(updatedProduct);
  };

  let handleDecrement = (id) => {
    let updatedProduct = product.map((p) =>
      p.id === id && p.quantity > 1 ? { ...p, quantity: p.quantity - 1 } : p,
    );
    setProduct(updatedProduct);
  };

  return (
    <>
      <div className="cart-items">
        {product.length === 0 ?


        (<h1> Cart is Empty...! Add some products</h1>) :

          ( <div className="cart-table">
            <table>
              <thead>
                <tr>
                  <th>Sl.No</th>
                  <th>Image</th>
                  <th>Product Name</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Buy Now</th>
                  <th>Total</th>
                  <th>Delete</th>
                </tr>
              </thead>

              <tbody>
                {product.map((elem, index) => {
                  let { image, title, price, quantity, id } = elem;
                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>
                        <img src={image} alt={title} width="60" />
                      </td>

                      <td>{title}</td>

                      <td>₹ {Math.floor(price * 90)}</td>

                      <td>
                        <CartItems
                          product={elem}
                          onIncrement={handleIncrement}
                          onDecrement={handleDecrement}
                        />
                      </td>

                      <td><button className="buy-btn">Buy Now</button></td>

                      <td>₹ {Math.floor(price * 90 * quantity)}</td>

                      <td>
                        <button
                          className="dlt-btn"
                          onClick={() => {
                            handleDelete(id);
                          }}
                        >
                          <DeleteIcon />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <p className="grand-total">Grand Total : ₹{" "}{product.reduce((total, item) =>total + Math.floor(item.price * 90 * item.quantity),0,)}</p>
          </div>
        )}
      </div>
    </>
  );
};

export default UserCart;
