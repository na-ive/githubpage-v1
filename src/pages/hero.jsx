import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";

const hero = () => {
  return (
    <div className="w-full overflow-hidden">
      <div className="w-full min-h-screen flex flex-col items-center justify-center p-4 pt-14 text-text">
        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl md:text-7xl font-poppins font-semibold z-30 text-center"
        >
          <motion.span
            initial={{ color: "#041820" }}
            animate={{ color: "#32b3e4" }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            Naufal
          </motion.span>{" "}
          Ammar
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-xl md:text-2xl font-thin italic z-30 text-center font-inter"
        >
          Every creation is a journey
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="font-normal font-inter text-lg md:text-xl text-center mt-2 md:w-[750px] z-30"
        >
          If I could choose my fate, I would dive into the infinite ocean of
          ideas—To chase visions that defy limits, and craft worlds that never
          existed before—Even if it means getting lost, I would gladly lose
          myself in the art of making.
        </motion.p>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="absolute flex gap-1 items-center justify-center bottom-4 text-center font-poppins text-sm font-light"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path d="M8 3a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 3m4 8a4 4 0 0 1-8 0V5a4 4 0 1 1 8 0zM8 0a5 5 0 0 0-5 5v6a5 5 0 0 0 10 0V5a5 5 0 0 0-5-5" />
          </svg>
          scroll down
        </motion.div>
      </div>
    </div>
  );
};

export default hero;
