import React from 'react'
import Appbar from './components/Appbar'
import Header from './pages/Header'
import Dessert from './pages/Dessert'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import { CartProvider } from "./context/CartContext";
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import About from './pages/About'

const App = () => {
  return (
    <BrowserRouter>
    <CartProvider>
    <Appbar/>
      <Routes>
        <Route path='/' element={<Header/>}/>
        <Route path='/dessert' element={<Dessert/>}/>
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </CartProvider>
    </BrowserRouter>
  )
}

export default App