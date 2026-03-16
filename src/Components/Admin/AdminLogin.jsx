import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

const AdminLogin = () => {

    let [showPassword, setShowPassword] = useState(false)
    let [formdata, setFormdata] = useState({email:"", password : ""})
    let errMsz = useRef()

    let navigate = useNavigate()

    let handleInput = (e) =>{

        let keyName = e.target.name
        let keyValue = e.target.value
        // console.log(keyName,keyValue)
        setFormdata({...formdata, [keyName] : keyValue})
    }

    let handleSubmit =(e) =>{
        e.preventDefault()
        // console.log(formdata)


        //collecting data from the input field(form data)
        let {email, password} = formdata


        //creating admin credentials
        let credentials = {
            adminMail : 'admin@gmail.com',
            adminPassword : 'Admin@123'
        }

        let {adminMail,adminPassword} = credentials

        //check the admin credentials

        if(email === adminMail && password === adminPassword){
            navigate('/adminportal')
        }
        else{
            let err = `solid 1px red`
            e.target[0].style.border = err
            e.target[1].style.border = err
            errMsz.current.innerText = `email or password is incorrect`
        }

        setFormdata({email:"", password : ""})
    }
  return (
    <>
      <div className="admin_login">
        <div className="formbox">
            <h2>Login Page</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    placeholder="Enter the email"
                    onChange={handleInput}
                    name="email"
                    value={formdata.email}
                />

                <div className="password-field">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter the password"
                        onChange={handleInput}
                        name="password"
                        value={formdata.password}
                    />
                    <span
                        className="icon"
                        onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </span>
                </div>

                <div ref={errMsz} style={{color : 'red',fontSize: "small", textAlign: "end"}} ></div>

                <button> Admin Login</button>
                <Link> Forgot Password?</Link>
            </form>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
