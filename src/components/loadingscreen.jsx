// eslint-disable-next-line no-unused-vars
import { motion } from 'motion/react';
import React from 'react';

const LoadingScreen = ({ text }) => {
  return (
    <motion.div
      className="fixed inset-0 bg-background z-50 flex flex-col items-center justify-center text-text"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.p
        className="text-6xl sm:text-8xl font-bold capitalize"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {text === "hero" ? "home" : text}
      </motion.p>
    </motion.div>
  );
};

export default LoadingScreen;