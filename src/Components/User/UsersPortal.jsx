import React from 'react'
import Navbar from '../Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from '../Home'
import Products from '../Products'
import ViewMore from '../ViewMore'
import DisplayUser from '../Admin/DisplayUser'
import UserCart from './UserCart'

const UsersPortal = () => {
  return (
    <>
      <Navbar/>

      <Routes>
        <Route element={<Home/>} path="/"/>
        <Route element={<Products/>} path = "/products"/>
        <Route element={<ViewMore/>} path = '/viewmore/:id'/>
        <Route element={<DisplayUser/>} path = '/displayusers'/>
        <Route element={<UserCart/>} path ='/cart'/>
      </Routes>
    </>
  )
}

export default UsersPortal
