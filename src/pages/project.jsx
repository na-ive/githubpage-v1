import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import ProjectCard from "../components/projectcard";
import projs from "../data/projs";

const project = () => {
  return (
    <div
      className={`pt-14 p-4 bg-background z-30 w-screen flex flex-col justify-center items-center font-poppins ${
        projs.length >= 4 ? "mb-24" : ""
      }`}
    >
      <div className=" mb-2 sm:mb-0 flex flex-col justify-center items-center">
        <motion.h2 
        initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        className="text-5xl pb-8 font-semibold">Project.</motion.h2>
        <div className="flex flex-wrap justify-center gap-2 mb-36 sm:mb-0">
          {projs.map(({ id, name, image, tags, desc, link }, i) => {
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: (i + 2) * 0.2 }}
              >
                <ProjectCard
                  name={name}
                  image={image}
                  tags={tags}
                  desc={desc}
                  link={link}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default project;
