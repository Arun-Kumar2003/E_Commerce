import React, { useState } from 'react'
import '../../assets/styles/addusers.css'
import axios from 'axios'

const AddUsers = () => {

    let [users,setUser] = useState({
        username : "",
        phone : "",
        email :"",
        password :"",
        dateofbirth : ""
    })


    let handleInput = (e) => {
        let keyName = e.target.name
        let keyValue = e.target.value
        setUser({...users,[keyName] : keyValue})
    }

    let handleSubmit = (e) =>{
        e.preventDefault()

        let bool = window.confirm("Do you want to add this user")
        if(bool){
            axios.post(`http://localhost:4000/users`,users)
            alert("User added successfully")
            // Navigate("/adminportal/products")
            }
            else{
                alert("User not added")
            }

    }
  return (
    <>

    <div className="addusers">
        <form action="" className='adduserform' onSubmit={handleSubmit}>
            <h3>Add Users</h3>
            <input
                type="text"
                placeholder='Enter UserName'
                name='username'
                value={users.username}
                onChange={handleInput}
            />
            <input
                type="number"
                placeholder='Enter Phone Number'
                name='phone'
                value={users.phone}
                onChange={handleInput}
            />
            <input
                type="email"
                placeholder='Enter User Email'
                name='email'
                value={users.email}
                onChange={handleInput}
            />
            <input
                type="password"
                placeholder='Enter/Create Password'
                name='password'
                value={users.password}
                onChange={handleInput}
            />
            <input
                type="date"
                placeholder='Enter Date of Birth'
                name = 'dateofbirth'
                value={users.dateofbirth}
                onChange={handleInput}
            />
            <button type='submit'>ADD USER</button>
        </form>
    </div>
    </>
  )
}

export default AddUsers
