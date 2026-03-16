import React from 'react'
import '../assets/styles/navbar.css'
import { NavLink, useLocation } from 'react-router-dom'
import img from '../assets/images/logo.png'
import AdminNavbar from './Admin/AdminNavbar'
import UsersNavbar from './User/UsersNavbar'

const Navbar = () => {

  let location = useLocation();
  let path = location.pathname
  let bool = path.includes('/adminportal')
  return (
    <>
      <div className="navbar">
        <div className="logo">
            <img src={img} alt="no image"  />
        </div>
        <div className="links">
          {bool ?  <AdminNavbar/> : <UsersNavbar/>}
        </div>
      </div>
    </>
  )
}

export default Navbar
