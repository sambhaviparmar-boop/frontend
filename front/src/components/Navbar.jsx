import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()

  const handleLogout = ()=>{
    localStorage.removeItem("user");
    navigate("/")
  }
  return (
    <div className='h-[10%] p-5 border-b flex justify-between '>
      <h3 className='text-2xl font-semibold ml-30'>Sky <span className='text-yellow-200'>Mart</span></h3>
      <div className='text-xl font-semibold ml-40 flex gap-10'>
        <Link to='/home' className='hover:underline text-yellow-200'>Home</Link>
        <Link to='/shop' className='hover:underline'>Shop</Link>
        <Link to='/cart' className='hover:underline'>Cart</Link>
       <div>
         <button  className='flex bg-yellow-200 p-2 items-center rounded cursor-pointer ' onClick={handleLogout}>Logout</button>
       </div>
      </div>
     
    </div>
  )
}

export default Navbar
