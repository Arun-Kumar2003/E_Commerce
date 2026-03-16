import React from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './Components/LandingPage'
import AdminPortal from './Components/Admin/AdminPortal'
import { ToastContainer } from 'react-toastify'
import UsersPortal from './Components/User/UsersPortal'

const App = () => {
  return (
    <>
    <ToastContainer autoClose={1000}/>
    <Routes>
      <Route element = {<LandingPage/>} path = '/'></Route>
      <Route element ={<AdminPortal/>} path = '/adminportal/*'></Route>
      <Route element={<UsersPortal/>} path = '/usersportal/*'/>
    </Routes>
    </>
  )
}

export default App

