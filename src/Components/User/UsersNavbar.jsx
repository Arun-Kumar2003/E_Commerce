import React from 'react'
import { NavLink } from 'react-router-dom'

const UsersNavbar = () => {
  return (
    <>
      <ul>
                <li><NavLink to = '/usersportal'>Home</NavLink></li>
                <li><NavLink to = '/usersportal/products'>Products</NavLink></li>
                <li><NavLink to = '/usersportal/displayusers'>User</NavLink></li>
                <li><NavLink to = '/usersportal/cart'>Cart</NavLink></li>
                <li><NavLink to ='/'>Logout</NavLink></li>
            </ul>
    </>
  )
}

export default UsersNavbar
