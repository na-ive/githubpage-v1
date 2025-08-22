import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";

const SocialCard = ({ socials }) => {
  return (
    <div className="flex justify-center items-center">
      <ul className="flex gap-4">
        {socials.map(({ id, url, icon, color }, i) => (
          <motion.li
            initial={{ opacity: 1, scale: 0 }}
            animate={{ opacity: 1, scale: [0, 1.2, 1] }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.5,
              delay: (i + 5) * 0.2,
            }}
            key={id}
            className={`group flex items-center justify-center h-15 w-15 bg-background rounded-2xl overflow-hidden`}
          >
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center transition-all duration-700 ${color} h-full w-full`}
            >
              {icon}
            </a>
          </motion.li>
        ))}
      </ul>
    </div>
  );
};

export default SocialCard;
