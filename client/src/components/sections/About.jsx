import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaGithub,
} from "react-icons/fa";


const stats = [
  {
    number: "3+",
    title: "Projects",
  },
  {
    number: "1+",
    title: "Internship",
  },
  {
    number: "2027",
    title: "Graduation",
  },
  {
    number: "100%",
    title: "Passion",
  },
];

const tech = [
  {
    icon: <FaReact />,
    title: "React",
  },
  {
    icon: <FaNodeJs />,
    title: "Node",
  },
  {
    icon: <FaDatabase />,
    title: "MongoDB",
  },
  {
    icon: <FaGithub />,
    title: "GitHub",
  },
];

const About = () => {
  return (
   
    <section
      id="about"
      className="py-32  bg-white text-gray-900 transition-colors duration-500 dark:bg-[#050816] dark:text-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-black"
        >
          About Me
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16 mt-20">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-10"
          >
            <h3 className="text-3xl font-bold mb-8">
              Full Stack Developer
            </h3>

            <p className="text-gray-400 leading-9">
              Passionate MERN Stack Developer who enjoys building
              responsive, scalable and modern web applications.
              I love creating beautiful UI with React and powerful
              backend APIs using Node.js, Express and MongoDB.
            </p>

            <div className="grid grid-cols-2 gap-5 mt-12">

              {stats.map((item) => (

                <div
                  key={item.title}
                  className="rounded-2xl bg-[#0d1324] border border-white/10 p-6"
                >
                  <h2 className="text-4xl font-black text-blue-500">
                    {item.number}
                  </h2>

                  <p className="text-gray-600 dark:text-gray-400 mt-2">
                    {item.title}
                  </p>
                </div>

              ))}

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >

            {tech.map((item) => (

              <div
                key={item.title}
                className="group rounded-3xl bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 h-52 flex flex-col justify-center items-center hover:border-blue-500 transition duration-500 hover:-translate-y-3"
              >

                <div className="text-6xl text-blue-500 group-hover:scale-125 transition">

                  {item.icon}

                </div>

                <h3 className="mt-6 text-2xl font-semibold">

                  {item.title}

                </h3>

              </div>

            ))}

          </motion.div>

        </div>

      </div>
    </section>
   
  );
};

export default About; 