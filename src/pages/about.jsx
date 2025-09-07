import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import NaufalPic from "../assets/naufal.jpg";

const about = () => {
  return (
    <div className="max-w-6xl">
      <div className="w-full min-h-screen justify-center items-center flex flex-col rounded-t-4xl pt-14 p-4 font-poppins">
        <motion.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col md:grid md:grid-cols-8 w-full p-4 overflow-hidden "
        >
          <div className="p-4 md:col-span-2 lg:col-span-2 text-center flex flex-col items-center pb-0 sm:pb-4">
            <motion.div
              initial={{ borderRadius: 8, opacity: 0 }}
              animate={{ opacity: 1 }}
              whileHover={{ borderRadius: 100 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
                opacity: { delay: 0.4 },
              }}
              className="flex justify-center items-center bg-transparent ring-2 ring-slate-200 h-48 sm:h-56 w-56 sm:w-48 overflow-hidden"
            >
              <motion.img
                initial={{ scale: 1, rotate: 0 }}
                whileHover={{ scale: 1.5, rotate: 15 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                src={NaufalPic}
                alt="Naufal Ammar"
                className="h-full w-full object-cover"
              />
            </motion.div>
            <motion.span
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-3xl mt-4 font-light text-text"
            >
              About{" "}
              <motion.span
                initial={{ color: "#041820" }}
                animate={{ color: "#32b3e4" }}
                transition={{ duration: 0.5, delay: 2.2 }}
                className="font-semibold text-primary"
              >
                me.
              </motion.span>
            </motion.span>
          </div>
          <div className="md:col-span-6 lg:col-span-6 p-4 text-lg lg:text-xl text-text">
            <motion.p
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mb-4 text-justify font-inter"
            >
              I'm passionate about turning ideas into games, apps, and web
              experiences that people can enjoy or learn from. With a mix of
              logic, problem-solving instincts, and curiosity, I thrive on
              crafting projects that spark joy or make a difference. When I'm
              not coding, you'll find me exploring, gaming, or watching anime.
            </motion.p>
            <div className="flex flex-col md:grid md:grid-cols-6 gap-2 mt-2 mb-36 sm:mb-0 w-full overflow-hidden">
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="p-8 border-2 border-slate-200 col-span-3 rounded-lg"
              >
                <motion.div
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="bg-slate-100 w-14 h-14 rounded-lg flex justify-center items-center mb-4"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    fill="currentColor"
                    class="bi bi-bar-chart-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M10 2a2 2 0 0 1-1.5 1.937v5.087c.863.083 1.5.377 1.5.726 0 .414-.895.75-2 .75s-2-.336-2-.75c0-.35.637-.643 1.5-.726V3.937A2 2 0 1 1 10 2" />
                    <path d="M0 9.665v1.717a1 1 0 0 0 .553.894l6.553 3.277a2 2 0 0 0 1.788 0l6.553-3.277a1 1 0 0 0 .553-.894V9.665c0-.1-.06-.19-.152-.23L9.5 6.715v.993l5.227 2.178a.125.125 0 0 1 .001.23l-5.94 2.546a2 2 0 0 1-1.576 0l-5.94-2.546a.125.125 0 0 1 .001-.23L6.5 7.708l-.013-.988L.152 9.435a.25.25 0 0 0-.152.23" />
                  </svg>
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="text-xl font-semibold text-text"
                >
                  Player Stats.
                </motion.h3>
                <motion.ul
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                  className="list-disc pl-4 mt-4 text-sm font-inter"
                >
                  <li>Language: JavaScript, Python</li>
                  <li>Framework: React, Next.js, TailwindCSS</li>
                  <li>Tools: Git, Figma, VSCode</li>
                  <li>Interests: Game Dev, Web Dev, AI/ML</li>
                </motion.ul>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 1.4 }}
                className="p-8 border-2 border-slate-200 col-span-3 rounded-lg"
              >
                <div>
                  <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, delay: 1.6 }}
                    className="bg-slate-100 w-14 h-14 rounded-lg flex justify-center items-center mb-4"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="28"
                      height="28"
                      fill="currentColor"
                      class="bi bi-bar-chart-fill"
                      viewBox="0 0 16 16"
                    >
                      <path d="M9.752 6.193c.599.6 1.73.437 2.528-.362s.96-1.932.362-2.531c-.599-.6-1.73-.438-2.528.361-.798.8-.96 1.933-.362 2.532" />
                      <path d="M15.811 3.312c-.363 1.534-1.334 3.626-3.64 6.218l-.24 2.408a2.56 2.56 0 0 1-.732 1.526L8.817 15.85a.51.51 0 0 1-.867-.434l.27-1.899c.04-.28-.013-.593-.131-.956a9 9 0 0 0-.249-.657l-.082-.202c-.815-.197-1.578-.662-2.191-1.277-.614-.615-1.079-1.379-1.275-2.195l-.203-.083a10 10 0 0 0-.655-.248c-.363-.119-.675-.172-.955-.132l-1.896.27A.51.51 0 0 1 .15 7.17l2.382-2.386c.41-.41.947-.67 1.524-.734h.006l2.4-.238C9.005 1.55 11.087.582 12.623.208c.89-.217 1.59-.232 2.08-.188.244.023.435.06.57.093q.1.026.16.045c.184.06.279.13.351.295l.029.073a3.5 3.5 0 0 1 .157.721c.055.485.051 1.178-.159 2.065m-4.828 7.475.04-.04-.107 1.081a1.54 1.54 0 0 1-.44.913l-1.298 1.3.054-.38c.072-.506-.034-.993-.172-1.418a9 9 0 0 0-.164-.45c.738-.065 1.462-.38 2.087-1.006M5.205 5c-.625.626-.94 1.351-1.004 2.09a9 9 0 0 0-.45-.164c-.424-.138-.91-.244-1.416-.172l-.38.054 1.3-1.3c.245-.246.566-.401.91-.44l1.08-.107zm9.406-3.961c-.38-.034-.967-.027-1.746.163-1.558.38-3.917 1.496-6.937 4.521-.62.62-.799 1.34-.687 2.051.107.676.483 1.362 1.048 1.928.564.565 1.25.941 1.924 1.049.71.112 1.429-.067 2.048-.688 3.079-3.083 4.192-5.444 4.556-6.987.183-.771.18-1.345.138-1.713a3 3 0 0 0-.045-.283 3 3 0 0 0-.3-.041Z" />
                      <path d="M7.009 12.139a7.6 7.6 0 0 1-1.804-1.352A7.6 7.6 0 0 1 3.794 8.86c-1.102.992-1.965 5.054-1.839 5.18.125.126 3.936-.896 5.054-1.902Z" />
                    </svg>
                  </motion.div>
                  <motion.h3
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, delay: 1.8 }}
                    className="text-xl font-semibold text-text"
                  >
                    Quest for the Future.
                  </motion.h3>
                  <motion.ul
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, delay: 2 }}
                    className="list-disc pl-4 mt-4 text-sm font-inter"
                  >
                    <li>Level up as a game/web/software dev</li>
                    <li>Make learning fun with educational apps/games</li>
                    <li>Create positive-impact products</li>
                    <li>
                      Achieve financial freedom to travel & keep building cool
                      things
                    </li>
                  </motion.ul>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="h-1 bg-transparant"></div>
    </div>
  );
};

export default about;
