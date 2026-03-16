import React from "react";
import Navbar from "../Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "../Home";
import Products from "../Products";
import ViewMore from "../ViewMore";
import AddProducts from "./AddProducts";
import AddUsers from "./AddUsers";
import DisplayUser from "./DisplayUser";

const AdminPortal = () => {
  return (
    <>

      <Navbar/>

      <Routes>
        <Route element={<Home/>} path="/"/>
        <Route element={<Products/>} path = "/products"/>
        <Route element={<ViewMore/>} path = '/viewmore/:id'/>
        <Route element={<AddProducts/>} path = '/addproducts'/>
        <Route element={<AddUsers/>} path = '/addusers'/>
        <Route element={<DisplayUser/>} path = '/displayusers'/>
      </Routes>

    </>
  );
};

export default AdminPortal;
