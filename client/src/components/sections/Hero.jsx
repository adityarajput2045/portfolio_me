import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaArrowRight,
  FaDownload,
} from "react-icons/fa";


const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-screen flex items-center]"
    >
       
      {/* Background Glow */}

      <div className="absolute top-20 -left-24 h-80 w-80 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="absolute bottom-10 right-0 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="px-4 py-2 rounded-full border border-blue-500/40 bg-blue-500/10 text-blue-400 text-sm">
            👋 Welcome To My Portfolio
          </span>

          <h1 className="mt-8 text-5xl md:text-7xl font-black leading-tight">
            Hi, I'm
            <br />

            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Aditya Singh
            </span>
          </h1>

          <h2 className="mt-6 text-2xl md:text-4xl font-semibold ">
            Full Stack Developer (MERN)
          </h2>

          <p className="mt-8 text-gray-400 leading-8 max-w-xl">
            I build premium, scalable and modern web applications
            using React, Node.js, Express and MongoDB.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <button className="flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 hover:bg-blue-700 transition">
              View Projects

              <FaArrowRight />
            </button>

            <button className="flex items-center gap-3 rounded-full border border-gray-700 px-8 py-4 hover:border-blue-500 transition">
              Resume

              <FaDownload />
            </button>

          </div>

          <div className="mt-12 flex gap-5">

            <a
              href="#"
              className="h-12 w-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-blue-600 transition"
            >
              <FaGithub />
            </a>

            <a
              href="#"
              className="h-12 w-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-blue-600 transition"
            >
              <FaLinkedin />
            </a>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, scale: .8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center"
        >
          {/* Glow */}

          <div className="absolute h-[430px] w-[430px] rounded-full bg-gradient-to-r from-blue-500 to-purple-500 blur-3xl opacity-20 animate-pulse" />

          {/* Ring */}

          <div className="absolute h-[430px] w-[430px] rounded-full border border-blue-500/40 animate-spin"
            style={{ animationDuration: "20s" }}
          />

          {/* Image */}

          <img
            src="/profile.png"
            alt=""
            className="relative w-[350px] md:w-[430px] rounded-[40px] object-cover z-20"
          />

          {/* Floating Card */}

          <motion.div
            animate={{ y: [-15, 15, -15] }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute bottom-8 -left-6 bg-[#111827] border border-white/10 rounded-2xl p-5"
          >
            <h3 className="text-blue-400 font-bold">
              Available
            </h3>

            <p className="text-gray-400 text-sm mt-1">
              For Internship & Freelance
            </p>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
};

export default Hero;