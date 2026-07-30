import { useState, useEffect } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FiDownload } from "react-icons/fi";

const links = [
  
  {
    name: "Home",
    href: "#home",
  },
  {
    name: "About",
    href: "#about",
  },
  {
    name: "Skills",
    href: "#skills",
  },
  {
    name: "Projects",
    href: "#projects",
  },
  {
    name: "Experience",
    href: "#experience",
  },
  {
    name: "Certificates",
    href: "#certificates",
  },
  {
    name: "Contact",
    href: "#contact",
  },

];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scroll
          ? "bg-[#050816]/70 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-6 lg:px-10">

        <a
          href="#home"
          className="text-3xl font-extrabold tracking-wide"
        >
          <span className="text-white">AK</span>

          <span className="text-blue-500">.</span>
        </a>

        <nav className="hidden lg:flex items-center gap-10">

          {links.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative text-gray-300 hover:text-white transition group"
            >
              {item.name}

              <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>

            </a>
          ))}

        </nav>

        <div className="hidden lg:flex items-center gap-4">

          <a
            href="/resume.pdf"
            download="Aditya_Resume.pdf"
            className="flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 hover:bg-blue-700 transition"
          >
            Resume

            <FiDownload size={18} />
          </a>

        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white text-4xl"
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>

      </div>

      <div
        className={`lg:hidden absolute top-20 left-0 w-full bg-[#070B14]/95 backdrop-blur-xl transition-all duration-500 overflow-hidden ${
          menuOpen ? "max-h-screen py-8" : "max-h-0"
        }`}
      >
        <div className="flex flex-col items-center gap-8">

          {links.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-xl text-gray-300 hover:text-blue-500 transition"
            >
              {item.name}
            </a>
          ))}

          <a
            href="/resume.pdf"
            className="bg-blue-600 px-8 py-3 rounded-full"
          >
            Download Resume
          </a>

        </div>

      </div>
    </header>
  );
};

export default Navbar;