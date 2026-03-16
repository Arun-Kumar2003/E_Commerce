import React, { useState } from "react";
import "../assets/styles/landingpage.css";
import AdminLogin from "./Admin/AdminLogin";
import UsersLogin from "./User/UsersLogin";

const LandingPage = () => {
    let [bool,setBool] = useState(true)
    let handleBool = () =>{
        setBool(!bool)
    }
  return (
    <>
      <div className="landingpage">
        <div className="container">
          <div className="head">
            <h2>{bool ? 'Admin login' : 'User Login'}</h2>
            <div className="btn">
              <button onClick={handleBool} className= {bool ? 'left' : 'right'} >{bool ? 'Admin': 'User'} </button>
            </div>
          </div>

          <>
          {bool ? <AdminLogin/> :  <UsersLogin/>}
          </>

        </div>
      </div>
    </>
  );
};

export default LandingPage;
