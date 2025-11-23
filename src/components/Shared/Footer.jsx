import React from 'react'

export default function Footer() {
  return (
    
    <>
      <div className='flex w-full'>
        <div className='bg-gray-400 w-[790px] h-[250px] text-center px-15 py-20 space-y-2'>
          <h1 className='text-3xl font-bold'>Contact Us</h1>
          <p className='text-2xl'>Notun Bazar, Bhola-Sadar</p>
          <p className='text-2xl'>Mon-Fri: 08:00-22:00</p>
          <p className='text-2xl'>Sat-Sun: 10:00-23:00</p>
        </div>

        <div className='bg-gray-300 w-[790px] h-[250px] text-center px-15 py-20 space-y-2'>
          <h1 className='text-3xl font-bold'>Follow Us</h1>
          <p className='text-2xl'>Join Us On Social Media</p>
          
          <div className='flex justify-center space-x-3 '>
            <img src="src/assets/facebook.svg" alt="" className='h-16 w-16 hover:bg-yellow-400 transition transform hover:scale-115 rounded-full'/>
            <img src="src/assets/instragram.svg" alt="" className='h-16 w-16 hover:bg-yellow-400 transition transform hover:scale-115 rounded-full'/>
            <img src="src/assets/youtube.svg" alt="" className='h-16 w-16 hover:bg-yellow-400 transition transform hover:scale-115 rounded-full' />
          </div>
        </div>
      </div>

      <div className='bg-black text-center text-white py-4'>
        <h1 className='text-2xl'>Copyright © Anik Hossain. All rights reserved.</h1>
      </div>
    </>
    
  )
}
