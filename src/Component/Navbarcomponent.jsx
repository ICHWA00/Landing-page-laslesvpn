import React from 'react'

const Navbarcomponent = () => {
  return (
    <div className='flex flex-item center justify-between p-10'>
      <img src="/public/Logo.png" alt="logo" />

        <ul className='flex flex-row gap-[40px] items-center text-[16px]'>
            <li>About</li>
            <li>Features</li>
            <li>Pricing</li>
            <li>Testimonial</li>
            <li>Help</li>
        </ul>

        <div className='flex flex-row items-center gap-[30px] text-[16px]'>
            <button className='font-bold'>Sign In</button>
            <button className='w-[90px] h-[30px] font-bold border-2 text-black hover:text-red-600 hover:border-red-600 rounded-2xl'>Sign Up</button>
        </div>
    </div>
    
  )
}

export default Navbarcomponent
