import React from "react";
import { motion } from "framer-motion";

const FloatingElement = ({
  children,
  duration = 6,
  delay = 0,
  distance = 10,
  className = "",
}) => {
  return (
    <motion.div
      animate={{
        y: [-distance, distance, -distance],
        rotate: [-2, 2, -2],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default FloatingElement;
