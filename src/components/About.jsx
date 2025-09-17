import { motion, useAnimation } from "framer-motion";
import React from "react";
import { FaArrowUpLong } from "react-icons/fa6";

const About = () => {
  const controls = [useAnimation(), useAnimation(),useAnimation(),useAnimation()];

  const hoverStart = () => {
    controls[0].start({
      backgroundColor: "black",
      transition: { duration: 0.6, ease:[0.45, 0, 0.55, 1] },
    });

    controls[1].start({
      scale: 3,
      color:"black",
      transition: { duration: 0.5, ease: "easeInOut" },
    });

    controls[2].start({
      scale: .95,
      transition: { duration: 0.5, ease: "easeInOut" },
    });

    controls[3].start({
      scale: 1.1,
      transition: { duration: 0.5, ease: "easeInOut" },
    });
  };

  const hoverEnd = () => {
    controls[0].start({
      backgroundColor: "grey",
      transition: { duration: 0.5, ease: "easeInOut" },
    });

    controls[1].start({
      scale: 1,
      color:"white",
      transition: { duration: 0.5, ease: "easeInOut" },
    });

    controls[2].start({
      scale: 1,
      transition: { duration: 0.5, ease: "easeInOut" },
    });

    controls[3].start({
      scale: 1,
      transition: { duration: 0.5, ease: "easeInOut" },
    });
  };

  return (
    <div
      data-scroll
      data-scroll-section
      data-scroll-speed="-.0001"
      className="w-full bg-[rgb(205,234,104)] p-20 rounded-t-3xl text-black"
    >
      <h1 className='font-["Neue Montreal"] text-[4vw] leading-[4.5vw] tracking-tight'>
        We craft category-defining presentations, brand identities, and digital
        experiences that drive funding, sales, and market leadership
      </h1>

      <div className="w-full flex gap-5 border-t-[1px] pt-10 mt-20 border-[#a1b562]">
        <div className="w-1/2">
          <h1 className="text-7xl">How we can help</h1>
          <motion.button
            onHoverStart={hoverStart}
            onHoverEnd={hoverEnd}
            initial={{ backgroundColor: "grey" }}
            animate={controls[0]}
            className="px-8 py-4 uppercase flex items-center gap-5 mt-10 rounded-full text-white"
          >
            Read More
            <motion.div
              animate={controls[1]}
              initial={{ scale: 1 }}
              className="w-2 h-2 bg-zinc-100 rounded-full"
            >
              <span className="rotate-[45deg]  text-[5px] flex items-center justify-center py-[1px] ">
                <FaArrowUpLong />
              </span>
            </motion.div>
          </motion.button>
        </div>

        <motion.div
        animate={controls[2]}
              initial={{ scale: 1 }} className="w-1/2 h-[70vh] rounded-xl overflow-hidden ">
          <motion.img
             animate={controls[3]}
              initial={{ scale: 1 }}
            src="https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-1326x939.jpg"
            className="rounded-xl w-full h-full"
            alt=""
          />
        </motion.div>
      </div>
    </div>
  );
};

export default About;
