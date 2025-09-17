import { motion, scale, useAnimation } from "motion/react";
import React from "react";

const Button = (props) => {
  const control = useAnimation();
  const handleHover = () => {
    control.start({ y: "-100%",
        backgroundColor:"white",
        color:"black"
     });
  };

  const handleHoverEnd = () => {
    control.start({ y: "-200%" });
  };

  return (
    <motion.div
      
      className=" inline-block my-3 relative cursor-pointer overflow-hidden border-1 rounded-full uppercase border-zinc-100 "
    >
      <motion.div
      onHoverStart={() => handleHover()}
      onHoverEnd={() => handleHoverEnd()}
      className="px-6  py-2 border-1 rounded-full uppercase border-zinc-100">
        {props.label}
      </motion.div>
      <motion.div

      onHoverStart={() => handleHover()}
      onHoverEnd={() => handleHoverEnd()}
        initial={{ y: "0%" }}
        animate={control}
        transition={{
            
            duration:.3
        }}
        

        
        
        className="px-6 py-2  border-1 absolute rounded-full uppercase border-zinc-100   z-[9]"
      >
        {props.label}
      </motion.div>
    </motion.div>
  );
};

export default Button;
