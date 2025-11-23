import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Trains from './pages/Trains'
import Booking from './pages/Booking'
import Confirmation from './pages/Confirmation'


const App = () => {
  return (
    <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/trains' element={<Trains/>} />
          <Route path='/booking' element={<Booking/>} />
          <Route path='/confirmation' element={<Confirmation/>} />
        </Routes>
    </BrowserRouter>
  )
}

export default App
