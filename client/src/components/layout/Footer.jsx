import { FaGithub, FaLinkedin, FaInstagram, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative border-t  ">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Logo */}

          <div>

            <h2 className="text-3xl font-black bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Aditya Kumar
            </h2>

            <p className="text-gray-400 mt-5 leading-8">
              Passionate about building modern web applications, analyzing data for meaningful insights, and continuously learning Machine Learning to solve real-world problems.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="font-bold text-xl mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-gray-400">

              <a href="#home" className="hover:text-blue-500 duration-300">
                Home
              </a>

              <a href="#about" className="hover:text-blue-500 duration-300">
                About
              </a>

              <a href="#skills" className="hover:text-blue-500 duration-300">
                Skills
              </a>

              <a href="#projects" className="hover:text-blue-500 duration-300">
                Projects
              </a>

              <a href="#contact" className="hover:text-blue-500 duration-300">
                Contact
              </a>

            </div>

          </div>

          {/* Social */}

          <div>

            <h3 className="font-bold text-xl mb-6">
              Connect
            </h3>

            <div className="flex gap-5">

              <a
                href="https://github.com/adityarajput2045"
                className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 duration-300"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/aditya-kumar-7a01492a3/"
                className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 duration-300"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://www.instagram.com/data_deiver._/?hl=en"
                className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-pink-600 duration-300"
              >
                <FaInstagram />
              </a>

            </div>

          </div>

        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-500">
            © {new Date().getFullYear()} Aditya Singh. All Rights Reserved.
          </p>

          <button
            onClick={scrollTop}
            className="mt-6 md:mt-0 h-12 w-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center hover:scale-110 duration-300"
          >
            <FaArrowUp />
          </button>

        </div>

      </div>

    </footer>
  );
};

export default Footer;