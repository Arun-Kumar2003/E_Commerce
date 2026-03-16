import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import "../assets/styles/viewmore.css";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';


const ViewMore = () => {

  let location = useLocation()
  let bool = location.pathname.startsWith('/adminportal')
  let navigate = useNavigate();
  let params = useParams();
  let productId = params.id;

  let [card, setCard] = useState({});
  let fetchApi = async () => {
    let productData = await axios.get(`http://localhost:4000/products/${productId}`,);
    setCard(productData.data);
  };

  useEffect(() => {
    fetchApi();
  }, []);

  let { title, image, price, description, category,  rating: { rate, count } = {} , index } = card;


  let closeButton = () =>{
    if(bool)
      navigate(`/adminportal/products`)
    else
      navigate(`/usersportal/products`)
  }

  let cartItems = async() =>{
    let cartData = await axios.get("http://localhost:4000/cart")
  let exists = cartData.data.find((elem) => elem.id === card.id)

  if (exists) {
    alert("Product already in cart")
  }
  else {
    await axios.post("http://localhost:4000/cart", card)
    alert("Product added to cart")
  }

  }
  return (
    <>
      <div className="viewmore" key={index}>
        <div className="backbutton"><button onClick={closeButton} ><ArrowBackIcon/></button></div>
        <div className="image"><img src={image} alt="image is not working" /></div>
        <div className="content">
          <div className="title">{title}</div>
          <div className="price"> Price : {Math.floor(price * 90)}</div>
          <div className="desc">{description}</div>
          <div className="category">{category}</div>
          <div className="rating">Rating : {rate} </div> <br/>
          <div className="count">Count : {count}</div>
          {!bool && <div className="cart"><button onClick={cartItems}>Add to Cart</button></div>}
        </div>
      </div>
    </>
  );
};

export default ViewMore;
