import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import axios from "axios";
import { toast } from "react-toastify";

const UsersLogin = () => {

  let [showPassword, setShowPassword] = useState(false);

  let [data, setData] = useState([])

  let userApi = async () => {
    let userApiData = await axios.get(`http://localhost:4000/users`)
    setData(userApiData.data)
  }

  useEffect (() =>{
    userApi()
  },[])

  let navigate = useNavigate()

  let allEmail = data.map(elem=>elem.email)
  // console.log(allEmail)

  let allPassword = data.map(elem => elem.password)
  // console.log(allPassword)

  let [formData, setFormData] = useState ({email : "", password : ""})
  let handleInput = (e) =>{
    let keyName = e.target.name
    let keyValue = e.target.value
    setFormData({...formData, [keyName] : keyValue})
  }


  let handleSubmit = (e) =>{
    e.preventDefault()

    let err = "1px solid red"

    let {email,password} = formData
    let emailIndexPosition = allEmail.indexOf(email)
    if( emailIndexPosition !== -1)
    {
     if(allPassword[emailIndexPosition] === password){
      //  console.log("welcome")
      navigate("/usersportal")
      toast.success("welcome")
     }
     else{
      // console.log("password invalid")
      e.target[1].style.border = err
      toast.error("invalid password")
     }
    }else{
      // console.log("email invalid")
      e.target[0].style.border = err
      toast.error("invalid email")
    }
  }



  return (
    <>
      <div className="users_login">
        <div className="formbox">
            <h2>Login Page</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter the username"
              onChange={handleInput}
              value={formData.email}
              name = "email"
            />

            {/* <input
              type= "password"
              placeholder="Enter the password"
              onChange={handleInput}
              value={formData.password}
              name = "password"
              /> */}


            <div className="password-field">
              <input
                type= "password"
                placeholder="Enter the password"
                onChange={handleInput}
                value={formData.password}
                name = "password"
              />
                    <span
                        className="icon"
                        onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </span>
                </div>

            <button> User Login</button>
            <Link> Forgot Password?</Link>
          </form>
        </div>
      </div>
    </>
  );
};

export default UsersLogin;
