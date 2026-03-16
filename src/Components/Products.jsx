import axios from "axios";
import React, { useEffect, useState } from "react";
import "../assets/styles/products.css";
import { useLocation, useNavigate } from "react-router-dom";

const Products = () => {


  let location = useLocation()
  let bool = location.pathname.startsWith('/adminportal')

  let [products, setProducts] = useState([]);

  let fetchApi = async () => {
    let apiData = await axios.get(`http://localhost:4000/products`);
    setProducts(apiData.data);
    setFilteredData(apiData.data);
  };

  useEffect(() => {
    fetchApi();
  }, []);

  // console.log(products);

  let [filteredData, setFilteredData] = useState([]);
  let handleClick = (e) => {
    let text = e.target.innerText;
    let res = products.filter((elem) => {
      return elem.category === text;
    });
    setFilteredData(res);
  };

  let showAllProducts = () => {
    setFilteredData(products);
  };

  let handleDelete = (id) => {
    let bool =window.confirm( `Do you want to delete this product`);
    if (bool) {
      axios.delete(`http://localhost:4000/products/${id}`);
      alert(`Product is deleted`);
      window.location.reload();
    } else {
      alert(`Product not deleted`);
    }
  };

  let navigate = useNavigate();
  let handleViewMore = (id) =>{
    if(bool)
      navigate(`/adminportal/viewmore/${id}`)
    else
      navigate(`/usersportal/viewmore/${id}`)
  }

  return (
    <>
      <div className="products">
        <div className="category">
          <ul>
            <li onClick={showAllProducts}>All products</li>
            <li onClick={handleClick}>men's clothing</li>
            <li onClick={handleClick}>women's clothing</li>
            <li onClick={handleClick}>electronics</li>
            <li onClick={handleClick}>jewelery</li>
          </ul>
        </div>

        <div className="cards">
          {filteredData.map((elem, index) => {
            let { id, title, image, price } = elem;

            return (
              <div className="card" key={index}>
                <div className="title">{title}</div>
                <div className="image">
                  <img src={image} alt="" />
                </div>
                <div className="button">
                  <button className="bt1" onClick={()=>{handleViewMore(id)}}>View More</button>
                  {bool && <button className="bt2" onClick={()=>{handleDelete(id)}}>Delete product</button>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Products;
