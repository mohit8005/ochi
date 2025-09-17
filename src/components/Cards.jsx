import React from 'react'

const Cards = () => {
  return (
    <div className='w-full flex items-center px-32 gap-5 h-screen bg-zinc-900'>
      <div className='cardcontainer w-1/2 h-[60vh]'>
         <div className="card relative flex items-center justify-center rounded-xl w-full h-full bg-[#004D43]">
            <img className='' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
            <button className='absolute left-10 bottom-10 px-3 py-1 border-2 rounded-full '>&copy;2019 : 2025</button>
         </div>
      </div>

      <div className='cardcontainer flex gap-5 w-1/2 h-[60vh]'>
         <div className="card relative flex items-center justify-center w-1/2 rounded-xl h-full bg-[#212020]">
         <img className='' src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" />
            <button className='absolute left-10 bottom-10 px-3 py-1 border-2 rounded-full uppercase tracking-tight'>rating 5.0 on cluth</button>
         </div>
         <div className="card relative flex items-center justify-center w-1/2 rounded-xl h-full bg-[#212020]">
         <img className='h-32 ' src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" />
            <button className='absolute left-10 bottom-10 px-3 py-1 border-2 rounded-full uppercase tracking-tight'>business bootcamp alumni</button>
         </div>
      </div>

    </div>
  )
}

export default Cards