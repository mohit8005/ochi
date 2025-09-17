import { motion } from 'motion/react';
import React from 'react'
import { FaArrowUpLong } from "react-icons/fa6";


const LandingPage = () => {
    

  return (
    <div data-scroll data-scroll-scetion data-scroll-speed="-.3" className='w-full h-screen bg-zinc-900 pt-1'>
        <div className="textstructure mt-[15vw] px-20">
            {["We Create","Eye Opening", "Presentations"].map((item,index)=>{
                return (
                <div key={index} className="masker  h-[6vw]">
                    <div className="w-fit flex items-end ">
                        { index === 1 && (
                            <motion.div
                             initial={{
                                width:0
                             }}
                             animate={{
                                width:"10vw"
                             }}
                             transition={{
                                ease:[0.76,0,0.24,1],
                                duration:1,
                               
                             }}
                             className='mr-[1vw]  w-[10vw] rounded-md h-[5vw] top-[1vw] relative bg-cover  bg-[url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoyJFtXDd9J-GDzKyTxCMaPEjusRdDH1zAnw&shttps://4kwallpapers.com/images/walls/thumbs_3t/13668.png")]'></motion.div>
                        )}
                        <h1  className='pt-[.75vw] -mb-[1vw]   uppercase tracking-tight font-bold text-[7vw] leading-[.8] font-["Founders Grotesk X-Cond Lt"]'>{item}</h1>
                    </div>
                </div>
                );
            })}
        </div>
        <div className="border-t-[1px] border-zinc-800 mt-[3vw] flex justify-between items-center py-[3vw] px-20">
            {["For public and private companies","From the first pitch to IPO"].map((item,index)=>(
                <p key={index} className='text-md font-light leading-none tracking-tight'>{item}</p>
            ))}
            <div className="start flex items-center gap-3">
                <motion.div
                whileHover={{
                    backgroundColor:"white",
                    color:"black"
                }}
                

                className='px-5 py-3 rounded-full border-[1px] border-zinc-300 font-light text-md uppercase '>Start the project</motion.div>
                <motion.div 
                 whileHover={{
                    backgroundColor:"white",
                    color:"black"
                }}


                
                className='rounded-full w-10 h-10 border-[1px]  border-zinc-300 flex items-center justify-center '>
                    <span className='rotate-[45deg]'>
                       <FaArrowUpLong />
                    </span>
                </motion.div>
            </div>
        </div>
    </div>
  )
}

export default LandingPage