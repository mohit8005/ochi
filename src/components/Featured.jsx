import { motion, useAnimate, useAnimation } from "motion/react";
import { span } from "motion/react-client";
import React from "react";
import Button from "./Button";

const Featured = () => {
  const cards = [
    useAnimation(),
    useAnimation(),
    useAnimation(),
    useAnimation(),
  ];

  const handleHover = (index) => {
    cards[index].start({ y: "0" });
  };

  const handleHoverEnd = (index) => {
    cards[index].start({ y: "100%" });
  };

  return (
    <div className="w-full py-20">
      <div className="w-full px-20 border-b-[1px] border-zinc-700 pb-18">
        <h1 className='text-6xl font-["Neue Montreal"] tracking-tight'>
          Featured Projects
        </h1>
      </div>
      <div className="px-20">
        <div className="cards w-full flex gap-10 mt-10">
          <motion.div
            onHoverStart={() => handleHover(0)}
            onHoverEnd={() => handleHoverEnd(0)}
            className="cardcontainer relative w-1/2 h-[75vh]  "
          >
            <h1 className="absolute flex overflow-hidden text-[#b0c859]  tracking-tighter leading-none z-[9] text-8xl left-full -translate-x-1/2 -translate-y-1/2 top-1/2 uppercase  ">
              {"FYDE".split("").map((item, index) => (
                <motion.span
                  initial={{ y: "100%" }}
                  animate={cards[0]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="card w-full h-full rounded-2xl  overflow-hidden ">
              <img
                className="w-full h-full"
                src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png"
                alt=""
              />
            </div>
            <div className="flex gap-3 items-center">
              <Button label="Brand Identity" />
              <Button label="pitch deck" />
            </div>
          </motion.div>
          <motion.div
            onHoverStart={() => handleHover(1)}
            onHoverEnd={() => handleHoverEnd(1)}
            className="cardcontainer relative  w-1/2 h-[75vh] "
          >
            <h1 className="absolute flex overflow-hidden text-[#b0c859]  tracking-tighter leading-none z-[9] text-8xl right-full translate-x-1/2 -translate-y-1/2 top-1/2 uppercase  ">
              {"MEDALLIA".split("").map((item, index) => (
                <motion.span
                  initial={{ y: "100%" }}
                  animate={cards[1]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>

            <div className="card w-full h-full rounded-2xl  overflow-hidden ">
              <img
                className="w-full h-full"
                src="https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png"
                alt=""
              />
            </div>
            <div className="flex gap-3 items-center">
              <Button label="conference" />
              <Button label="executive keynote" />
              <Button label="product launch" />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="px-20">
        <div className="cards w-full flex gap-10 mt-20">
          <motion.div
          onHoverStart={() => handleHover(2)}
          onHoverEnd={()=>handleHoverEnd(2)}
          className="cardcontainer relative w-1/2 h-[75vh]  ">
            <h1 className="absolute flex overflow-hidden text-[#b0c859]  tracking-tighter leading-none z-[9] text-8xl left-full -translate-x-1/2 -translate-y-1/2 top-1/2 uppercase  ">
              {"AH2".split("").map((item, index) => (
                <motion.span
                  initial={{ y: "100%" }}
                  animate={cards[2]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="card w-full h-full rounded-2xl  overflow-hidden ">
              <img
                className="w-full h-full"
                src="https://ochi.design/wp-content/uploads/2024/08/Frame-481692-1-1326x1101.png"
                alt=""
              />
            </div>
            <div className="flex gap-3 items-center">
              <Button label="pitch deck" />
            </div>
          </motion.div>
          <motion.div
           onHoverStart={() => handleHover(3)}
          onHoverEnd={()=>handleHoverEnd(3)}
          className="cardcontainer relative  w-1/2 h-[75vh] ">
            <h1 className="absolute flex overflow-hidden text-[#b0c859]  tracking-tighter leading-none z-[9] text-8xl right-full translate-x-1/2 -translate-y-1/2 top-1/2 uppercase  ">
              {"VISE".split("").map((item, index) => (
                <motion.span
                  initial={{ y: "100%" }}
                  animate={cards[3]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>

            <div className="card w-full h-full rounded-2xl  overflow-hidden ">
              <img
                className="w-full h-full"
                src="https://ochi.design/wp-content/uploads/2025/02/Vise_Front-1-1326x1101.png"
                alt=""
              />
            </div>
            <div className="flex gap-3 items-center">
              <Button label="agency" />
              <Button label="company presentations" />
             
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Featured;
