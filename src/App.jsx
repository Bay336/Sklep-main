import "bootstrap/dist/css/bootstrap.min.css";
import axios from 'axios';
import Header from "./components/Header";
import Footer from "./components/Footer";
import Form from "./components/Form";
import "./App.css";
import { useState,useEffect} from 'react';
import React from 'react';
import Home from "./components/Home";
import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import { Present } from "./components/Present";
import { Catalog } from "./components/Catalog";


export const AppContext = React.createContext({})

function App() {
//хранения данных туров
const [product, setProduct] = useState([])
const [thigs, setThigs] = useState([])
//для хранения избранных
//const [favorites, setFavorites] = useState([])
//для хранения объектов корзины
//const [cartItems, setCartItems] = useState([])

useEffect (()=>{
  async function axiosData(){
    const productData = await axios.get('https://68ee6d91df2025af7803a7e6.mockapi.io/product')
    setProduct(productData.data)
  }
  axiosData();
},[])

useEffect (()=>{
  async function axiosData(){
    const thigsData = await axios.get('https://68ee6d91df2025af7803a7e6.mockapi.io/thigs')
    setThigs(thigsData.data)
  }
  axiosData();
},[])

  return (
    <div>
      <Router>
        <Header />
        <Routes>
          <Route path="/form" element={<Form />} />
          <Route path="/" element={<Home />} />
          <Route path="/present" element=
            {<Present
            item={product} />}
             />
          <Route path="/product" element=
           {<Catalog
           item={thigs}
           />} />

        </Routes>
        
        <Footer />
      </Router>
    </div>
  );
}

export default App;
