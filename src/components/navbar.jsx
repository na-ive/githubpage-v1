export default function Navbar({ sections, scrollToSection }) {
  return (
    <nav className="fixed w-full top-0 z-50 text-text font-poppins backdrop-blur-lg">
      <div className="flex justify-between items-center px-4 py-2">
        {/* Kiri */}
        <button
          onClick={() => scrollToSection("hero")}
          className="transition-colors duration-300 font-bold text-primary text-2xl cursor-pointer"
          style={{ color: "#32b3e4" }}
        >
          NA.
        </button>

        {/* Kanan */}
        <ul className="hidden sm:flex gap-8">
          {sections
            .map(({ id, label }) => {
              return (
                <li key={id}>
                  <button
                    onClick={() => scrollToSection(id)}
                    className={`transition-colors text-text hover:text-primary font-semibold duration-300 cursor-pointer font-inter`}
                  >
                    {id === "hero" ? "Home" : label}
                  </button>
                </li>
              );
            })}
        </ul>

        <ul className="flex sm:hidden gap-8">
          {sections
            .filter(sec => (sec.id !== "hero"))
            .map(({ id, label }) => {
              return (
                <li key={id}>
                  <button
                    onClick={() => scrollToSection(id)}
                    className={`transition-colors text-text hover:text-primary font-semibold duration-300 cursor-pointer`}
                  >
                    {label}
                  </button>
                </li>
              );
            })}
        </ul>
      </div>
    </nav>
  );
}
