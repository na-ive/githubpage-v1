import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import NaufalPic from "../assets/naufal.jpg";

const about = () => {
  return (
    <div className="">
      <div className="w-full min-h-screen justify-center items-center flex flex-col  rounded-t-4xl pt-14 p-4 font-poppins">
        <motion.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col md:grid md:grid-cols-5 w-full p-4 bg-secondary/25 rounded-4xl overflow-hidden "
        >
          <div className="p-4 md:col-span-2 lg:col-span-1 text-center flex flex-col justify-center items-center">
            <motion.div
              initial={{ borderRadius: 32, opacity: 0 }}
              animate={{ opacity: 1 }}
              whileHover={{ borderRadius: 100 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
                opacity: { delay: 0.4 },
              }}
              className="flex justify-center items-center bg-transparent h-48 w-48 overflow-hidden"
            >
              <motion.img
                initial={{ scale: 1, rotate: 0 }}
                whileHover={{ scale: 1.5, rotate: 15 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                src={NaufalPic}
                alt="Naufal Ammar"
              />
            </motion.div>
            <span className="text-4xl mt-4 font-light text-text">
              About me.
            </span>
          </div>
          <div className="md:col-span-3 lg:col-span-4 p-4 text-justify text-lg lg:text-xl text-text">
            <motion.p
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mb-2"
            >
              Having forged my way through the realm of Informatics and Computer
              Education, I've learned to see the world not just as it is, but as
              it could be—rewired, reimagined, and rebuilt through code. Fueled
              by an eagerness to craft, learn, and push boundaries, I thrive
              when turning ideas into something people can use, enjoy, or
              remember.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="my-2"
            >
              With the mind of a logician, the instincts of a problem solver,
              and the curiosity of someone who never quite grew out of asking
              “what if?”, I find joy in building games, applications, and web
              experiences that can either spark a smile or make a difference.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="mt-2"
            >
              Someday, I envision a life where my code runs even while I'm off
              exploring—traveling the world, helping others, watching anime, and
              gaming to my heart's content. Until then, I'm here, creating one
              meaningful line of code at a time.
            </motion.p>
          </div>
        </motion.div>

        <div className="flex flex-col md:grid md:grid-cols-5 gap-2 mt-2 mb-36 sm:mb-0 w-full overflow-hidden">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 bg-primary/25 col-span-2 rounded-4xl"
          >
            <motion.h3
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-5xl font-light text-text"
            >
              Player Stats.
            </motion.h3>
            <motion.ul
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="list-disc pl-4 mt-4 text-lg md:text-xl"
            >
              <li>
                Code in Python, JavaScript, C# (Unity), Java OOP, HTML, CSS
              </li>
              <li>
                Hands-on experience with game dev & educational AR projects
              </li>
              <li>
                Mix logic + creativity to solve problems and spark fresh ideas
              </li>
            </motion.ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 bg-accent/25 col-span-3 rounded-4xl"
          >
            <div>
              <motion.h3
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-5xl font-light text-text"
              >
                Quest for the Future.
              </motion.h3>
              <motion.ul
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="list-disc pl-4 mt-4 text-lg md:text-xl"
              >
                <li>Level up as a game, web, or software developer</li>
                <li>
                  Build educational games/apps that make learning addictive (in
                  a good way)
                </li>
                <li>
                  Create products that help millions and leave a positive impact
                </li>
                <li>
                  Hit financial freedom — so I can travel, help others, and keep
                  building cool stuff
                </li>
              </motion.ul>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="h-1 bg-transparant"></div>
    </div>
  );
};

export default about;
