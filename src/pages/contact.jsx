import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import SocialCard from "../components/socialcard";
import socials from "../data/socials.jsx";

const contact = () => {
  return (
    <div className="flex flex-col justify-end w-full h-screen bg-background pt-14 z-30">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-col justify-center content-center p-8 mx-4 h-[80%] bg-slate-200 text-text rounded-4xl  mb-2 sm:mb-0">
        <motion.h2
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-5xl font-semibold text-center">
          Get in touch with me.
        </motion.h2>
        <motion.h4 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-2 pb-8 text-xl font-light italic text-center font-inter">New ideas, crazy ideas, small or big—let's bring them to life.</motion.h4>
        <div className="justify-center content-center">
            <SocialCard
              socials={socials}
            />
        </div>
      </motion.div>
      <div className="group transition-all flex flex-col mt-auto justify-center content-center text-center text-sm font-poppins font-light p-8 text-background/80 hover:text-background bg-text">
          <p>Made with <span className="text-red-800 group-hover:text-red-600">❤</span> by Naufal</p>
          <p>© 2025</p>
      </div>
    </div>
  );
};

export default contact;
