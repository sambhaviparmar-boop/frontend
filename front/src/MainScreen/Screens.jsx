import React from 'react'
import Navbar from '../components/Navbar'
import Home from '../Pages/Home'
import { Outlet } from 'react-router'

const Screens = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <Navbar />
      <Outlet />
    </div>
  )
}

export default Screens
