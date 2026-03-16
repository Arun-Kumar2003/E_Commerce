import axios, { Axios } from 'axios'
import React, { useEffect, useState } from 'react'
import '../../assets/styles/displayuser.css'
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useLocation } from 'react-router-dom';

const DisplayUser = () => {

    let location = useLocation()
    let pathBool = location.pathname.startsWith('/adminportal')


    let [user, setUser] = useState([])


    let fetchApi = async () =>{
        let apiData = await axios.get(`http://localhost:4000/users`)
        setUser(apiData.data);
    }


    useEffect(()=>{
        fetchApi()
    },[])

    let handleDelete =(id) =>{
            let bool = window.confirm("Do you want to delete this user")
            if(bool){
                axios.delete(`http://localhost:4000/users/${id}`)
                window.location.reload()
            }
            else{
                alert(`User not deleted`)
            }
    }
  return (
    <>
    <div className="userlist">
        <h1>Users List</h1>
        <div className="list">
            <table border={1}>
                <thead>
                    <tr>
                        <th>Sl.No</th>
                        <th>User Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                         {pathBool &&  <th>Password</th>}
                        {pathBool && <th>Date of Birth</th>}
                        {pathBool && <th>Delete</th>}
                    </tr>
                </thead>

                <tbody>
                    {
                        user.map((elem,index)=>{
                            let {username,phone,email,password,dateofbirth} =elem
                            return(
                                <tr key={index}>
                                    <td>{index+1}</td>
                                    <td>{username}</td>
                                    <td>{phone}</td>
                                    <td>{email}</td>
                                    {pathBool && <td>{password}</td>}
                                    {pathBool && <td>{dateofbirth}</td>}
                                    {pathBool &&<td><button onClick={handleDelete}><DeleteIcon/></button></td>}
                                </tr>
                            )
                        })
                    }
                </tbody>


            </table>
        </div>
    </div>
    </>
  )
}

export default DisplayUser
