import { useState } from 'react'
// import './App.css'
import Home from "./pages/Home/Home.jsx";
import {BrowserRouter,Routes,Route} from "react-router-dom"
import AddProduct from "./pages/Add Products/AddProduct.jsx";

function App() {

  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/addProduct" element={<AddProduct />} />
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
