import React from 'react'

const Herosection = () => {
  return (
    <div className='flex items-center w-full justify-between pt-[50px] gap-5 p-10'>

        <div className='flex flex-col gap-5'>
            <h1 className='text-5xl'>Want anything to be <br />easy with <span className='font-bold'>LaslesVPN.</span></h1>
            <p className='text-1xl'>Provide a network for all your needs with ease and fun using <span className='font-bold'>LaslesVPN</span> <br />discover interesting features from us.</p>

            <button className='w-[250px] h-[71px] rounded-[10px] text-white bg-red-500 shadow-red-400 shadow-2xl mt-6'>Get Started</button>

        </div>

        <img src="/public/Illustration 1.png" alt="illustation1" className='w-[559px] h-[382px]'/>
    </div>
  )
}

export default Herosection
