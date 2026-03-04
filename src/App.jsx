import { useState } from 'react'  
import './App.css'
import NavBar from './Comps/NavBar.jsx';
import { Route, Routes } from 'react-router-dom';
import HomePage from './Comps/Home.jsx';
import Products from './Comps/Products.jsx';
import Contact from './Comps/Contact.jsx';
import AddEditViewProducts from './Comps/AddEditViewProducts.jsx';  
import EditProducts from './Comps/EditProducts.jsx';


function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/add" element={<AddEditViewProducts />} />
        <Route path="/EditProducts/:id" element={<EditProducts />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<h1 className="text-danger">404 - Page Not Found</h1>} />
      </Routes>
    </>
  );
}
export default App;
