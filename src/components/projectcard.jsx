import React from "react";

const projectCard = ({ name, link, image, tags, desc }) => {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer">
      <div className="group max-w-sm min-h-[490px] font-poppins rounded-4xl cursor-pointer overflow-hidden transition-all bg-slate-200">
        <div className="group flex justify-center items-center max-w-sm max-h-60 rounded-3xl overflow-hidden m-2">
          <img
            className="w-full h-full group-hover:scale-105 transition-all"
            src={image !== "N/A" ? image : "https://placehold.co/400"}
            alt={name}
          />
        </div>
        <div className="px-8 py-4">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <div
                key={tag}
                className="bg-text text-background hover:bg-text/90 py-2 px-4 text-xs font-light font-inter rounded-2xl"
              >
                {tag}
              </div>
            ))}
          </div>
          <h3 className="font-semibold text-xl md:text-2xl pt-2">{name}</h3>
          <p className="font-normal text-base font-inter">{desc}</p>
        </div>
      </div>
    </a>
  );
};

export default projectCard;
