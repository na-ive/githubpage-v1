import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import NaufalPic from "../assets/naufal.jpg";

function getUTC7Time() {
  return new Date().toLocaleTimeString("en-US", {
    timeZone: "Asia/Jakarta",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
  });
}

const about = () => {
  return (
    <div className="max-w-6xl">
      <div className="w-full min-h-screen justify-center items-center flex flex-col rounded-t-4xl pt-14 p-4 font-poppins">
        <motion.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col md:grid md:grid-cols-8 w-full p-4 overflow-hidden"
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
              className="flex justify-center items-center bg-transparent ring-2 ring-slate-200 h-48 sm:h-56 w-[368px] sm:w-48 overflow-hidden"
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
            <div className="flex flex-col text-text font-inter items-start justify-center w-sm sm:w-48 px-2 sm:px-0 mt-4">
              <motion.h2 className="text-xl font-semibold">
                Naufal Ammar
              </motion.h2>
              <motion.h3 className="text-gray-400 text-lg">
                na-ive · he/him
              </motion.h3>
              <motion.p className="text-base text-start mt-2">
                Aspiring dev crafting Web, Games & Software projects while
                learning every day
              </motion.p>
              <motion.div className="flex items-center text-sm gap-2 mt-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  width="16"
                  height="16"
                  fill="currentColor"
                >
                  <path d="M128 252.6C128 148.4 214 64 320 64C426 64 512 148.4 512 252.6C512 371.9 391.8 514.9 341.6 569.4C329.8 582.2 310.1 582.2 298.3 569.4C248.1 514.9 127.9 371.9 127.9 252.6zM320 320C355.3 320 384 291.3 384 256C384 220.7 355.3 192 320 192C284.7 192 256 220.7 256 256C256 291.3 284.7 320 320 320z" />
                </svg>
                Indonesia
              </motion.div>
              <motion.div className="flex items-center text-sm gap-2 mt-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  width="16"
                  height="16"
                  fill="currentColor"
                >
                  <path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z" />
                </svg>
                <p>
                  {getUTC7Time()}{" "}
                  <span className="text-gray-400">(UTC +07:00)</span>
                </p>
              </motion.div>
              <motion.div className="flex items-center text-sm gap-2 mt-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  width="16"
                  height="16"
                  fill="currentColor"
                >
                  <path d="M80 259.8L289.2 345.9C299 349.9 309.4 352 320 352C330.6 352 341 349.9 350.8 345.9L593.2 246.1C602.2 242.4 608 233.7 608 224C608 214.3 602.2 205.6 593.2 201.9L350.8 102.1C341 98.1 330.6 96 320 96C309.4 96 299 98.1 289.2 102.1L46.8 201.9C37.8 205.6 32 214.3 32 224L32 520C32 533.3 42.7 544 56 544C69.3 544 80 533.3 80 520L80 259.8zM128 331.5L128 448C128 501 214 544 320 544C426 544 512 501 512 448L512 331.4L369.1 390.3C353.5 396.7 336.9 400 320 400C303.1 400 286.5 396.7 270.9 390.3L128 331.4z" />
                </svg>
                EdTech Graduate
              </motion.div>
            </div>
          </div>
          <div className="md:col-span-6 lg:col-span-6 p-4 text-lg lg:text-xl text-text sm:border-2 sm:border-slate-200 font-inter sm:rounded-lg">
            <p className="font-inter text-xs mb-4 hidden sm:block">Naufal_Ammar<span className="text-gray-400">/</span>README<span className="text-gray-400">.md</span></p>
            <h2 className="font-semibold px-2 sm:px-0">About me.</h2>
            <hr className="mt-1 mb-4 text-gray-400 hidden sm:block" />
            <motion.p
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mb-4 text-justify font-inter px-2 sm:px-0 text-base"
            >
              I love turning ideas into games, apps, and web experiences people
              can enjoy or learn from. With a mix of logic, creativity, and
              curiosity, I enjoy crafting projects that spark joy or make a
              difference. When I'm not coding, you'll find me exploring new places, gaming, or watching anime.
            </motion.p>
            <div className="flex flex-col md:grid md:grid-cols-6 gap-4 sm:gap-2 mt-2 mb-36 sm:mb-0 w-full">
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="p-8 border-2 border-slate-200 col-span-3 rounded-lg mx-2 sm:mx-0"
              >
                <motion.div
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="text-xl font-semibold text-text flex items-center gap-4"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="bg-slate-100 w-10 h-10 rounded-lg flex justify-center items-center"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="currentColor"
                      viewBox="0 0 640 640"
                    >
                      <path d="M392.8 65.2C375.8 60.3 358.1 70.2 353.2 87.2L225.2 535.2C220.3 552.2 230.2 569.9 247.2 574.8C264.2 579.7 281.9 569.8 286.8 552.8L414.8 104.8C419.7 87.8 409.8 70.1 392.8 65.2zM457.4 201.3C444.9 213.8 444.9 234.1 457.4 246.6L530.8 320L457.4 393.4C444.9 405.9 444.9 426.2 457.4 438.7C469.9 451.2 490.2 451.2 502.7 438.7L598.7 342.7C611.2 330.2 611.2 309.9 598.7 297.4L502.7 201.4C490.2 188.9 469.9 188.9 457.4 201.4zM182.7 201.3C170.2 188.8 149.9 188.8 137.4 201.3L41.4 297.3C28.9 309.8 28.9 330.1 41.4 342.6L137.4 438.6C149.9 451.1 170.2 451.1 182.7 438.6C195.2 426.1 195.2 405.8 182.7 393.3L109.3 320L182.6 246.6C195.1 234.1 195.1 213.8 182.6 201.3z" />
                    </svg>
                  </motion.div>
                  Tech Arsenal.
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                  className="space-y-4 mt-4 font-inter text-sm"
                >
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">
                      Languages
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <img
                        src="https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E"
                        alt="JavaScript"
                        className="h-6"
                      />
                      <img
                        src="https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54"
                        alt="Python"
                        className="h-6"
                      />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">
                      Frameworks &amp; Tools
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <img
                        src="https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB"
                        alt="React"
                        className="h-6"
                      />
                      <img
                        src="https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white"
                        alt="Next.js"
                        className="h-6"
                      />
                      <img
                        src="https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white"
                        alt="TailwindCSS"
                        className="h-6"
                      />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">
                      Development Tools
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <img
                        src="https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white"
                        alt="GIT"
                        className="h-6"
                      />
                      <img
                        src="https://img.shields.io/badge/figma-%23F24E1E.svg?style=for-the-badge&logo=figma&logoColor=white"
                        alt="Figma"
                        className="h-6"
                      />
                      <img
                        src="https://img.shields.io/badge/VS%20Code-0078d7.svg?style=for-the-badge&logo=codecrafters&logoColor=white"
                        alt="VSCode"
                        className="h-6"
                      />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">
                      Focus Areas
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <img
                        src="https://img.shields.io/badge/game%20dev-7bf1a8?style=for-the-badge"
                        alt="GameDev"
                        className="h-6"
                      />
                      <img
                        src="https://img.shields.io/badge/web%20dev-372aac?style=for-the-badge"
                        alt="WebDev"
                        className="h-6"
                      />
                      <img
                        src="https://img.shields.io/badge/ai%20/%20ml-a3004c?style=for-the-badge"
                        alt="AI/ML"
                        className="h-6"
                      />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 1.4 }}
                className="p-8 border-2 border-slate-200 col-span-3 rounded-lg mx-2 sm:mx-0"
              >
                <div>
                  <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, delay: 1.8 }}
                    className="text-xl font-semibold text-text flex items-center gap-4"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 100 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, delay: 0.8 }}
                      className="bg-slate-100 w-10 h-10 rounded-lg flex justify-center items-center"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </motion.div>
                    Mission.
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, delay: 2 }}
                    className="space-y-6 mt-4 font-inter text-sm"
                  >
                    <div className="flex items-start">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">
                          Level up as a developer
                        </h4>
                        <p className="text-gray-600 text-sm">
                          Mastering game, web, and software development through
                          hands-on projects
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">
                          Make learning engaging
                        </h4>
                        <p className="text-gray-600 text-sm">
                          Creating educational apps and games that make complex
                          topics accessible
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">
                          Build meaningful products
                        </h4>
                        <p className="text-gray-600 text-sm">
                          Crafting solutions that create positive impact in
                          people's lives
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">
                          Achieve creative freedom
                        </h4>
                        <p className="text-gray-600 text-sm">
                          Building sustainable income to travel and keep
                          creating awesome projects
                        </p>
                      </div>
                    </div>
                  </motion.div>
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
