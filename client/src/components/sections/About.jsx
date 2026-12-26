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
      className="py-32 transition-colors duration-500 mt-50 lg:mt-0"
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

        <div className="mt-20">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border backdrop-blur-xl p-10"
          >
            <h3 className="text-3xl font-bold mb-8">
              Software Developement Engineer
            </h3>

            <p className="text-gray-400 leading-9">
             
Some people collect credentials. I prefer collecting problems worth solving. I’m Aditya, an Dr. CV Raman University , Vaishali student and technology builder exploring AI, intelligent systems, software engineering, and research.<br></br><br></br> I have more than 0.5 years of experience working with RWS. I started my journey as a Remote Data Annotation Specialist, where I contributed to AI data annotation projects. I love the space between a crazy idea and the moment it finally works. Still learning, still experimenting, still building and convinced that the most interesting things are yet to be created. <br></br><br></br>
Currently, I'm expanding my expertise in Machine Learning while building scalable applications and data-driven solutions. My goal is to become a Software Engineer who creates impactful products through clean code, problem-solving, and continuous learning.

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

          

        </div>

      </div>
    </section>
   
  );
};

export default About; 