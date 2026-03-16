import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../assets/styles/home.css";

const Home = () => {
  let location = useLocation();

  let bool = location.pathname.startsWith("/adminportal");

  const navigate = useNavigate();

  return (
    <div className="admin-home">
      <div className="welcome-section">
        {bool ? (
          <>
            <h1>Welcome Admin</h1>
            <p>Manage your products and users efficiently from here.</p>
          </>
        ) : (
          <h1> Welcome user.....!</h1>
        )}
      </div>

      <div className="dashboard-cards">
        {bool ? (
          <>
            <div
              className="cardss"
              onClick={() => navigate("/adminportal/products")}
            >
              <h2>Products</h2>
              <p>View and manage all products</p>
            </div>
          </>
        ) : (
          <>
            <div
              className="cardss"
              onClick={() => navigate("/usersportal/products")}
            >
              <h2>Products</h2>
              <p>View all products</p>
            </div>
          </>
        )}

        {bool ? (
          <>
            <div
              className="cardss"
              onClick={() => navigate("/adminportal/addproducts")}
            >
              <h2>Add Product</h2>
              <p>Create new product listings</p>
            </div>
          </>
        ) : null}

        {bool ? (
          <>
            <div
              className="cardss"
              onClick={() => navigate("/adminportal/displayusers")}
            >
              <h2>Users</h2>
              <p>View registered users</p>
            </div>
          </>
        ) : (
          <>
            <div
              className="cardss"
              onClick={() => navigate("/usersportal/displayusers")}
            >
              <h2>Users</h2>
              <p>View users</p>
            </div>
          </>
        )}

        {bool ? (
          <>
            <div
              className="cardss"
              onClick={() => navigate("/adminportal/addusers")}
            >
              <h2>Add Users</h2>
              <p>Manage Users</p>
            </div>
          </>
        ) : (
          <>
            <div
              className="cardss"
              onClick={() => navigate("/usersportal/cart")}
            >
              <h2>Cart Items</h2>
              <p>Manage Cart Items Here</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
