import React from 'react'
import { useNavigate } from 'react-router'

const home = () => {
    const navigate = useNavigate()
  return (
    <div className='h-screen bg-black p-18 '>
      <div className='h-[40%] w-[60%]  rounded border border-gray-200'>
      <h1 className='text-5xl font-semibold p-7 text-amber-100'>Welcome back,</h1>
      <div className='flex gap-9 p-4'>
        <button onClick={()=> navigate('/shop')} className=' bg-amber-300 rounded font-semibold active:scale-95 p-4'>Shop Now</button>
      <button onClick={()=> navigate('/shop')} className=' bg-amber-300 rounded font-semibold active:scale-95 p-4 gap-5'>View All Products</button>
      </div>
      </div>
    </div>
  )
}

export default home

