import React from 'react'
import { NavLink } from 'react-router-dom'

const AdminNavbar = () => {
  return (
    <>
         <ul>
                <li><NavLink to = '/adminportal'>Home</NavLink></li>
                <li><NavLink to = '/adminportal/products'>Products</NavLink></li>
                <li><NavLink to = '/adminportal/addproducts'>Add Products</NavLink></li>
                <li><NavLink to = '/adminportal/displayusers'>User</NavLink></li>
                <li><NavLink to ='/adminportal/addusers'>Add user</NavLink></li>
                <li><NavLink to ='/'>Logout</NavLink></li>
            </ul>
    </>
  )
}

export default AdminNavbar
