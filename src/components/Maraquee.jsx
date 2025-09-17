import { motion } from 'motion/react'
import React from 'react'

const Maraquee = () => {
    
  return (
    <div data-scroll  data-scroll-section data-scroll-speed="-.2" className='w-full py-[5vw] rounded-t-3xl bg-[#004D43]'>
        <div className='text border-t-2 border-b-2 border-zinc-300 flex whitespace-nowrap overflow-hidden'>
            <motion.h1
            initial={{
                x:0
            }}
            animate={{
                x:"-100%"
            }}
            transition={{
                ease: "linear",
                repeat: Infinity,
                duration:10
            }}
             className='text-[24vw] tracking-tighter leading-none font-["Founders Grotesk X-Cond Lt"] uppercase py-1 -mt-[1vw] mb-[3vw] font-semibold pr-20'>We are ochi</motion.h1>
            <motion.h1
            initial={{
                x:0
            }}
            animate={{
                x:"-100%"
            }}
            transition={{
                ease: "linear",
                repeat: Infinity,
                duration:10
            }}
             className='text-[24vw] tracking-tighter leading-none font-["Founders Grotesk X-Cond Lt"] uppercase py-1 -mt-[1vw] mb-[3vw] font-semibold pr-20'>We are ochi</motion.h1>
            
        </div>
    </div>
  )
}

export default Maraquee