import React, { useState } from "react";
import "../../assets/styles/addproducts.css";
import axios from "axios";
import { Navigate } from "react-router-dom";

const AddProducts = () => {

  // let navigate = Navigate();
  let [newProducts, setNewProducts] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
    rating: {
      rate: "",
      count: "",
    },
  });

  let handleInput = (e) => {
    let keyName = e.target.name;
    let keyValue = e.target.value;
    setNewProducts({ ...newProducts, [keyName]: keyValue });
    if (keyName === "rate" || keyName === "count") {
      setNewProducts({...newProducts,rating: { ...newProducts.rating, [keyName]: keyValue }});
    } else {
      setNewProducts({ ...newProducts, [keyName]: keyValue });
    }
  };

  let handleSubmit = (e) => {
    e.preventDefault();

    let bool = window.confirm("Do you want to add this product")
    if(bool){
      axios.post(`http://localhost:4000/products`,newProducts)
      alert("Product added successfully")
      // Navigate("/adminportal/products")
    }
    else{
      alert("Product not added")
    }
  };
  return (
    <>
    <div className="add-products">
        <div className="formbox">
          <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Enter title"
                onChange={handleInput}
                name="title"
                value={newProducts.title}
            />
            <input
                type="number"
                placeholder="Enter price"
                onChange={handleInput}
                name="price"
                value={newProducts.price}
            />
            <input
                type="text"
                placeholder="Enter description"
                onChange={handleInput}
                name="description"
                value={newProducts.description}
            />
            <select name="category" onChange={handleInput} value={newProducts.category}>
              <option value="">Select Category</option>
                <option value="men's clothing">Men's Clothing</option>
                <option value="women's clothing">Women's Clothing</option>
                <option value="jewelery">Jewelery</option>
                <option value="electronics">Electronics</option>
            </select>

            <input
                type="text"
                placeholder="Enter image url"
                onChange={handleInput}
                name="image"
                value={newProducts.image}
            />
            <input
                type="number"
                placeholder="Enter rating"
                onChange={handleInput}
                min="0"
                max="5"
                name="rate"
                value={newProducts.rate}
            />
            <input
                type="number"
                placeholder="Enter count"
                onChange={handleInput}
                name="count"
                value={newProducts.count}
            />
            <button>ADD PRODUCTS</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddProducts;
