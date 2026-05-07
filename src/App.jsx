import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Category from './pages/Category'
import CategoryDetails from './pages/CategoryDetails'
import Doctors from './pages/Doctors'

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category" element={<Category />} />
          <Route path="/categoryDetails/:id" element={<CategoryDetails />} />
          <Route path="/doctors/:id" element={<Doctors />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
