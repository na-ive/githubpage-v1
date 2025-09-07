import aureryImage from "../assets/aurery.png";
import portImage from "../assets/port.png";
import todoImage from "../assets/todo.png";

const projs = [
  {
    id: "aurery",
    name: "Aurery",
    link: "https://github.com/na-ive/Aurery",
    image: aureryImage,
    tags: ["Unity", "Vuforia", "C#"],
    desc: "Interactive augmented reality experience designed to teach 3D geometric concepts through visualization and hands-on exploration.",
  },
  {
    id: "portfolio",
    name: "Portfolio Page",
    link: "https://github.com/na-ive/na-ive.github.io",
    image: portImage,
    tags: ["JavaScript", "React", "TailwindCSS", "Motion"],
    desc: "Responsive web app showcasing interactive UI components built with React and Tailwind.",
  },
  {
    id: "todo-next",
    name: "Simple Todo App",
    link: "https://github.com/na-ive/todo-nextjs",
    image: todoImage,
    tags: ["Next.js", "Supabase", "TailwindCSS", "daisyUI"],
    desc: "Simple Todo App built with Next.js as the frontend and Supabase as the backend database.",
  },
];

export default projs;