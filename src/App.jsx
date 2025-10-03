import React from 'react'
import Appbar from './components/Appbar'
import Header from './pages/Header'
import Dessert from './pages/Dessert'
import ProductDetail from './pages/ProductDetail'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <BrowserRouter>
    <Appbar/>
      <Routes>
        <Route path='/' element={<Header/>}/>
        <Route path='/dessert' element={<Dessert/>}/>
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App