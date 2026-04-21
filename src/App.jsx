import React from 'react'
import Parent from './parent.jsx'
import Cart from './cart.jsx'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <Routes >
      <Route path='/' element={<Parent />} />
      <Route path='/cart' element={<Cart />} />
    </Routes>
  )
}

export default App
